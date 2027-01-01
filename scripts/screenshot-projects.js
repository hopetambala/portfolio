#!/usr/bin/env node
// Captures animated GIFs of project live URLs → static/images/projects/<slug>.gif
// Usage: npm run screenshot:projects [--only=slug1,slug2]

const { chromium } = require("playwright");
const GIFEncoder = require("gif-encoder-2");
const { PNG } = require("pngjs");
const matter = require("gray-matter");
const fs = require("fs");
const path = require("path");

// ─── Config ────────────────────────────────────────────────────────────────

const PROJECTS_DIR = path.join(__dirname, "../src/data/projects");
const OUTPUT_DIR = path.join(__dirname, "../static/images/projects");
const VIEWPORT = { width: 960, height: 600 };

const FPS = 6;
const DURATION_SECONDS = 6;
const TOTAL_FRAMES = FPS * DURATION_SECONDS; // 36
const FRAME_DELAY_MS = Math.round(1000 / FPS); // ~167 ms

/**
 * Auth frame schedule for protected projects.
 * Auth happens silently before recording so the GIF shows only the
 * authenticated app content.
 */
const AUTH_CONFIGS = {
  "listings-tracker": "0812",
  "survivor-app": "1611",
};

// ─── Auth (runs before recording) ───────────────────────────────────────────

async function handleAuth(page, slug) {
  const code = AUTH_CONFIGS[slug];
  if (!code) return;

  const selectors = [
    'input[maxlength="4"]',
    'input[placeholder*="code" i]',
    'input[placeholder*="access" i]',
    'input[placeholder*="pin" i]',
    'input[type="password"]',
    'input[type="number"]',
    'input[type="text"]',
  ];

  for (const sel of selectors) {
    const el = await page.$(sel);
    if (el && (await el.isVisible())) {
      await el.click();
      await el.fill(code);
      const submitBtn = await page.$('button[type="submit"], button');
      if (submitBtn) {
        await submitBtn.click();
      } else {
        await page.keyboard.press("Enter");
      }
      await page.waitForTimeout(2500);
      return;
    }
  }

  // Fall back: 4 separate single-character inputs
  const digitInputs = await page.$$('input[maxlength="1"]');
  if (digitInputs.length >= 4) {
    for (let i = 0; i < 4; i++) {
      await digitInputs[i].click();
      await digitInputs[i].fill(code[i]);
    }
    await page.keyboard.press("Enter");
    await page.waitForTimeout(2500);
  }
}

// ─── GIF capture ────────────────────────────────────────────────────────────

async function captureGif(page, slug) {
  const outFile = path.join(OUTPUT_DIR, `${slug}.gif`);

  const encoder = new GIFEncoder(
    VIEWPORT.width,
    VIEWPORT.height,
    "neuquant",
    true,   // inter-frame optimiser → smaller files
    256
  );
  encoder.setRepeat(0);           // loop forever
  encoder.setDelay(FRAME_DELAY_MS);
  encoder.setQuality(25);         // 1 = best, 30 = fastest/smallest
  encoder.start();

  const scrollHeight = await page.evaluate(
    () => Math.max(document.body.scrollHeight - window.innerHeight, 0)
  );
  const scrollStartFrame = 3;
  const scrollEndFrame = TOTAL_FRAMES - 2;
  const scrollFrames = Math.max(scrollEndFrame - scrollStartFrame, 1);

  await page.evaluate(() => window.scrollTo(0, 0));

  for (let i = 0; i < TOTAL_FRAMES; i++) {
    if (scrollHeight > 200 && i >= scrollStartFrame && i < scrollEndFrame) {
      const progress = (i - scrollStartFrame) / scrollFrames;
      const targetY = Math.round(scrollHeight * progress);
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: "instant" }),
        targetY
      );
    }

    const buffer = await page.screenshot({ type: "png" });
    const png = PNG.sync.read(buffer);
    encoder.addFrame(png.data);
  }

  encoder.finish();
  fs.writeFileSync(outFile, encoder.out.getData());
  return outFile;
}

// ─── Custom captures ────────────────────────────────────────────────────────
// Key = markdown slug. Add a new entry to override default scroll capture.

function makeEncoder(width, height, fps) {
  const encoder = new GIFEncoder(width, height, "neuquant", true, 256);
  encoder.setRepeat(0);
  encoder.setDelay(Math.round(1000 / fps));
  encoder.setQuality(25);
  encoder.start();
  return encoder;
}

async function addFrames(page, encoder, count, intervalMs) {
  for (let i = 0; i < count; i++) {
    const buf = await page.screenshot({ type: "png" });
    encoder.addFrame(PNG.sync.read(buf).data);
    if (i < count - 1) await page.waitForTimeout(intervalMs);
  }
}

const CUSTOM_CAPTURES = {
  // Re-run: npm run screenshot:projects -- --only=dlite-tokens
  "dlite-tokens": async (page, outFile, browser) => {
    // The demo opens the catalog, but the brand carousel lives on the homepage.
    await page.goto(new URL("./", page.url()).href);
    const width = 1056;
    const height = 660;
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    const hero = makeEncoder(width, height, 1);
    hero.setDelay(2200);
    const cards = page.locator("#indicators button");
    await cards.first().waitFor();
    for (const [index, card] of (await cards.all()).entries()) {
      // Keep the site's original landing page as the opening frame.
      if (index) await card.click();
      await page.mouse.move(0, 0);
      await page.locator("#illustration").evaluate((img) => img.decode());
      await page.evaluate(() => document.fonts.ready);
      const frame = await page.screenshot({ animations: "disabled" });
      if (!index) fs.writeFileSync(outFile.replace(".gif", ".png"), frame);
      hero.addFrame(PNG.sync.read(frame).data);
    }
    hero.finish();

    // Start with the docs' default Puente sample, independent of the carousel.
    const docs = await browser.newPage({ deviceScaleFactor: 2, reducedMotion: "reduce" });
    try {
      await docs.goto(new URL("design-system.html", page.url()).href);
      // Keep the crop steady as the fonts and button shapes change.
      await docs.addStyleTag({ content: `
        #preview .demo {
          position: fixed; left: 400px; top: 200px; z-index: 1; margin: 0;
          width: 500px; height: 172px; display: flex; flex-direction: column;
        }
        #preview .sample { flex: 1; }
      ` });
      const sample = makeEncoder(1000, 344, 1);
      sample.setThreshold(100);
      sample.setDelay(2000);
      const file = outFile.replace(".gif", "-brands");
      for (const [brand, mode] of [
        ["puente", "Light"], ["sneaks", "Light"], ["sneaks", "Dark"],
        ["kooky", "Dark"], ["kooky", "Light"], ["puente", "Dark"],
      ]) {
        const current = await docs.locator("#theme").inputValue();
        if ((current || "puente") !== brand) {
          await docs.locator("#theme").selectOption(brand);
          await docs.locator("#sample-copy:enabled").waitFor();
        }
        const toggle = docs.getByRole("button", { name: mode, exact: true });
        if (await toggle.getAttribute("aria-pressed") === "false") await toggle.click();
        await docs.mouse.move(0, 0);
        await docs.locator("#sample-copy:enabled").waitFor();
        await docs.evaluate(() => document.fonts.ready);
        const frame = await docs.locator("#preview .demo").screenshot({ animations: "disabled" });
        if (brand === "sneaks" && mode === "Light") fs.writeFileSync(file + ".png", frame);
        const png = PNG.sync.read(frame);
        if (png.width !== 1000 || png.height !== 344) throw new Error("Unexpected token sample size");
        sample.addFrame(png.data);
      }
      sample.finish();
      fs.writeFileSync(file + ".gif", sample.out.getData());
    } finally {
      await docs.close();
    }
    fs.writeFileSync(outFile, hero.out.getData());
    return outFile;
  },

  // Re-run: npm run screenshot:projects -- --only=dlite-mcp-cli
  "dlite-mcp-cli": async (page, outFile) => {
    const width = 1280;
    const height = 800;
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    // Frame the docs introduction and the working playground side by side.
    await page.addStyleTag({ content: `
      main { position: fixed; inset: 0; z-index: 1; background: var(--paper);
        display: grid; grid-template-columns: 1fr 748px; gap: 52px; padding: 60px;
        align-items: center; }
      main > :not(.intro, #playground), #playground > :not(.workbench) { display: none; }
      .intro { display: flex; flex-direction: column; padding: 0; }
      .intro img { position: static; order: -1; width: 96px; height: auto; margin-bottom: 38px; }
      .intro h1 { max-width: none; font-size: 76px; }
      .intro .lede { font-size: 23px; line-height: 1.45; }
      main #playground { align-self: start; margin-top: 30px; padding: 0; border: 0; }
      #playground .workbench { margin: 0; }
    ` });
    const encoder = makeEncoder(width, height, 1);
    encoder.setDelay(2800);
    for (const [brand, mode, query] of [
      ["puente", "light", "action-primary"],
      ["puente", "light", "text-on-primary"],
      ["puente", "light", null],
      ["puente", "dark", null],
      ["kooky", "light", null],
      ["survivor", "light", null],
    ]) {
      await page.selectOption("#tool", query ? "dlite_find_tokens" : "dlite_contrast");
      await page.selectOption("#catalog-theme", brand + "/default");
      await page.selectOption("#mode", mode);
      if (query) await page.fill("#query", query);
      else await page.selectOption("#pair", "text-on-primary/action-primary");
      await page.click("#tool-form button[type=submit]");
      await page.locator(query ? ".token-row" : ".pair-row").first().waitFor();
      await page.mouse.move(0, 0);
      await page.evaluate(() => document.fonts.ready);
      const frame = await page.screenshot({ animations: "disabled" });
      if (brand === "survivor") {
        fs.writeFileSync(outFile.replace(".gif", ".png"), frame);
      }
      encoder.addFrame(PNG.sync.read(frame).data);
    }
    encoder.finish();
    fs.writeFileSync(outFile, encoder.out.getData());
    return outFile;
  },

  // Re-run: npm run screenshot:projects -- --only=operation-santa
  "operation-santa": async (page, outFile) => {
    // Use the site's fictional season, including the letter editor from the
    // volunteer guide. Frame each task in the original 1280px app coordinates.
    const steps = [
      ["families", "Review family sign-ups", 236, 0, 1044],
      ["address", "Verify addresses", 236, 68, 1044],
      ["letter-cleanup", "Review letters to Santa", 236, 0, 1044],
      ["routes", "Plan team routes", 249, 236, 1025],
      ["sorting", "Pack gifts by wish list", 222, 305, 710],
      ["letters", "Prepare team packets", 506, 323, 763],
    ];
    const width = 1120;
    const height = 700;
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.addStyleTag({ content: `
      #demo { position: fixed; inset: 0; z-index: 2; width: 100%; padding: 48px 0; }
      #demo::before { height: 100%; border-radius: 0; }
      #preview { width: 930px; }
      .titlebar { height: 64px; padding: 0 22px; font-size: 26px; }
      .titlebar strong { font-size: 18px; }
      .transport { font-size: 18px; color: var(--green); }
      .stage { height: 536px; }
      .screen { transform: none !important; }
    ` });
    await page.locator(".titlebar strong").evaluate((label) => {
      label.lastChild.textContent = "Operation Santa";
    });
    const encoder = makeEncoder(width, height, 1);
    encoder.setDelay(2600);
    for (const [index, [id, title, x, y, cropWidth]] of steps.entries()) {
      await page.evaluate(async ({ id, title, x, y, cropWidth, index, count }) => {
        const screen = document.querySelector("#preview .screen");
        screen.src = id === "letter-cleanup"
          ? new URL("assets/images/letter-cleanup.png", document.baseURI).href
          : document.querySelector(`link[data-frame="${id}"]`).href;
        await screen.decode();
        const scale = screen.parentElement.clientWidth / cropWidth;
        screen.style.width = `${1280 * scale}px`;
        screen.style.left = `${-x * scale}px`;
        screen.style.top = `${-y * scale}px`;
        document.querySelector("#caption").textContent = title;
        document.querySelector(".transport").textContent = `${index + 1} / ${count}`;
        document.querySelectorAll("#chapters button").forEach((bar, i) => {
          bar.style.setProperty("--fill", i <= index ? 1 : 0);
        });
      }, { id, title, x, y, cropWidth, index, count: steps.length });
      const frame = await page.screenshot();
      encoder.addFrame(PNG.sync.read(frame).data);
    }
    encoder.finish();
    fs.writeFileSync(outFile, encoder.out.getData());
    return outFile;
  },

  // Re-run: npm run screenshot:projects -- --only=collage-etsy
  // Uses a stealth browser context — etsy.com blocks stock headless Chromium.
  "collage-etsy": async (_defaultPage, outFile, browser) => {
    const ctx = await browser.newContext({
      viewport: VIEWPORT,
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) " +
        "AppleWebKit/537.36 (KHTML, like Gecko) " +
        "Chrome/124.0.0.0 Safari/537.36",
      locale: "en-US",
      timezoneId: "America/New_York",
      extraHTTPHeaders: {
        "Accept-Language": "en-US,en;q=0.9",
      },
    });
    // Hide the `navigator.webdriver` flag that headless browsers expose.
    await ctx.addInitScript(
      "Object.defineProperty(navigator,'webdriver',{get:()=>undefined})"
    );
    const p = await ctx.newPage();

    const encoder = makeEncoder(VIEWPORT.width, VIEWPORT.height, FPS);

    const scroll = async (target, steps) => {
      for (let i = 1; i <= steps; i++) {
        await target.evaluate(
          (y) => window.scrollTo({ top: y, behavior: "instant" }),
          Math.round((800 * i) / steps)
        );
        await addFrames(p, encoder, 1, 0);
        await p.waitForTimeout(95);
      }
    };

    // ── 1. Homepage ──────────────────────────────────────────────────────────
    try {
      await p.goto("https://www.etsy.com", { waitUntil: "load", timeout: 35000 });
    } catch {
      await p.goto("https://www.etsy.com", { waitUntil: "domcontentloaded", timeout: 20000 });
    }
    await p.waitForTimeout(2000);

    // Dismiss any cookie / location banner so it doesn't block the UI.
    for (const sel of [
      'button[data-gdpr-single-choice-accept]',
      'button:has-text("Accept")',
      'button:has-text("Decline")',
      '[aria-label="Close"]',
    ]) {
      const btn = p.locator(sel).first();
      if (await btn.isVisible({ timeout: 1500 }).catch(() => false)) {
        await btn.click().catch(() => {});
        await p.waitForTimeout(500);
        break;
      }
    }

    await addFrames(p, encoder, 5, 160);
    await scroll(p, 9);
    await addFrames(p, encoder, 5, 160);

    // ── 2. Search results — product card grid ────────────────────────────────
    try {
      await p.goto(
        "https://www.etsy.com/search?q=handmade+ceramic+mug",
        { waitUntil: "load", timeout: 30000 }
      );
    } catch {
      await p.goto(
        "https://www.etsy.com/search?q=handmade+ceramic+mug",
        { waitUntil: "domcontentloaded", timeout: 20000 }
      );
    }
    await p.waitForTimeout(2000);
    await addFrames(p, encoder, 5, 160);
    await scroll(p, 9);
    await addFrames(p, encoder, 5, 160);

    encoder.finish();
    fs.writeFileSync(outFile, encoder.out.getData());
    await ctx.close();
    return outFile;
  },

  // Re-run: npm run screenshot:projects -- --only=commonplace-cityblock
  "commonplace-cityblock": async (page, outFile) => {
    const encoder = makeEncoder(VIEWPORT.width, VIEWPORT.height, FPS);

    const stops = [
      "https://commonplace.design/?path=/docs/tables-table-v2--overview",
      "https://commonplace.design/?path=/docs/inputs-checkboxgroup--overview",
      "https://commonplace.design/?path=/docs/foundations-accessibility-email--overview",
    ];

    for (const url of stops) {
      await navigate(page, url);
      await page.waitForTimeout(3000);

      // Storybook docs render inside the preview iframe — scroll that, not the manager.
      const frame =
        page.frames().find((f) => /iframe\.html/.test(f.url())) || null;
      const target = frame || page;

      await addFrames(page, encoder, 5, 160);

      const maxScroll = await target
        .evaluate(() =>
          Math.max(document.body.scrollHeight - window.innerHeight, 0)
        )
        .catch(() => 0);
      const distance = Math.min(maxScroll, 650);
      const steps = 7;
      for (let s = 1; s <= steps; s++) {
        const y = Math.round((distance * s) / steps);
        await target
          .evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y)
          .catch(() => {});
        await addFrames(page, encoder, 1, 0);
        await page.waitForTimeout(110);
      }

      await addFrames(page, encoder, 3, 160);
    }

    encoder.finish();
    fs.writeFileSync(outFile, encoder.out.getData());
    return outFile;
  },

  // Re-run: npm run screenshot:projects -- --only=stakeout
  stakeout: async (page, outFile) => {
    const W = VIEWPORT.width;
    const H = VIEWPORT.height;
    const encoder = makeEncoder(W, H, FPS);

    await addFrames(page, encoder, 6, 160);

    // Navigate to editor
    const ctaSelectors = [
      'a[href*="editor"]',
      'button:has-text("Start designing")',
      'button:has-text("Try it")',
      'button:has-text("Open")',
      'a:has-text("Start designing")',
    ];
    let navigated = false;
    for (const sel of ctaSelectors) {
      const el = page.locator(sel).first();
      if (await el.isVisible().catch(() => false)) {
        await el.click();
        navigated = true;
        break;
      }
    }
    if (!navigated) {
      await page.goto(page.url().replace(/\/?$/, "") + "?p=editor", {
        waitUntil: "networkidle",
        timeout: 20000,
      });
    }
    await page.waitForTimeout(1800);
    await addFrames(page, encoder, 4, 160);

    // Load sample property
    const sampleBtn = page.locator(
      'button.btn--sample, button:has-text("sample"), button:has-text("Sample")'
    );
    if (await sampleBtn.first().isVisible().catch(() => false)) {
      await sampleBtn.first().click();
      await page.waitForTimeout(2200);
    }
    await addFrames(page, encoder, 6, 160);

    // Drag a fence element onto the canvas
    const fenceEl = page
      .locator('[data-def-id*="fence"], .element-tile:has-text("Fence")')
      .first();
    const canvas = page.locator("canvas").first();
    if (
      (await fenceEl.isVisible().catch(() => false)) &&
      (await canvas.isVisible().catch(() => false))
    ) {
      const fb = await fenceEl.boundingBox();
      const cb = await canvas.boundingBox();
      if (fb && cb) {
        await page.mouse.move(fb.x + fb.width / 2, fb.y + fb.height / 2);
        await page.mouse.down();
        await page.waitForTimeout(250);
        const tx = cb.x + cb.width * 0.55;
        const ty = cb.y + cb.height * 0.45;
        await page.mouse.move(tx, ty, { steps: 18 });
        await page.mouse.up();
        await page.waitForTimeout(1000);
      }
    }
    await addFrames(page, encoder, 6, 160);

    // Toggle 3D view
    const threeDBtn = page
      .locator('button:has-text("3D"), button:has-text("Live 3D"), [title*="3D"]')
      .first();
    if (await threeDBtn.isVisible().catch(() => false)) {
      await threeDBtn.click();
      await page.waitForTimeout(2200);
    }
    await addFrames(page, encoder, 10, 160);

    encoder.finish();
    fs.writeFileSync(outFile, encoder.out.getData());
    return outFile;
  },
};

// ─── Frontmatter updater ────────────────────────────────────────────────────

function updateImageField(filePath, slug) {
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = matter(raw);
  parsed.data.image = `/images/projects/${slug}.gif`;
  fs.writeFileSync(filePath, matter.stringify(parsed.content, parsed.data));
}

// ─── Main ───────────────────────────────────────────────────────────────────

const onlyFilter = (() => {
  const flag = process.argv.find((a) => a.startsWith("--only="));
  return flag ? flag.replace("--only=", "").split(",").map((s) => s.trim()) : null;
})();

async function navigate(page, url) {
  try {
    await page.goto(url, { waitUntil: "load", timeout: 30000 });
  } catch {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
    await page.waitForTimeout(2000);
  }
}

async function run() {
  const mdFiles = fs
    .readdirSync(PROJECTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => path.join(PROJECTS_DIR, f));

  let targets = [];
  for (const filePath of mdFiles) {
    const { data } = matter(fs.readFileSync(filePath, "utf8"));
    // Preserve custom previews unless the project was explicitly requested.
    if (!onlyFilter && /\.(webp|mp4)$/.test(data.image)) continue;
    if (data.links?.live) {
      targets.push({ filePath, slug: data.slug, url: data.links.live });
    }
  }

  if (onlyFilter) {
    targets = targets.filter(({ slug }) => onlyFilter.includes(slug));
    console.log(`Running only: ${onlyFilter.join(", ")}`);
  }

  if (!targets.length) {
    console.log("No projects with live URLs found.");
    return;
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  for (const { filePath, slug, url } of targets) {
    console.log(`🎬  ${slug}  →  ${url}`);
    const page = await browser.newPage({ viewport: VIEWPORT });
    try {
      await navigate(page, url);

      await handleAuth(page, slug);
      await page.evaluate(() => document.fonts.ready);

      const customCapture = CUSTOM_CAPTURES[slug];
      const outFile = customCapture
        ? await customCapture(page, path.join(OUTPUT_DIR, `${slug}.gif`), browser)
        : await captureGif(page, slug);

      updateImageField(filePath, slug);

      const sizeKB = Math.round(fs.statSync(outFile).size / 1024);
      console.log(`   ✓  ${path.relative(process.cwd(), outFile)}  (${sizeKB} KB)`);
    } catch (err) {
      console.error(`   ✗  ${slug}: ${err.message}`);
    } finally {
      await page.close();
    }
  }

  await browser.close();
  console.log("\nDone! Re-run `gatsby develop` to pick up the new GIFs.");
}

run();
