import "../css/_main.css";
import React from "react";
import { Link } from "gatsby";
import Layout from "../components/layout/layout";
import ProjectList from "../components/project-list/project-list";
import HeroAccent from "../components/hero-accent";
import CountUp from "../components/count-up";
import { useScrollReveal } from "../motion";
import { useTheme } from "../theme/theme-provider";

const SELECTED = [
  // { slug: "collage-etsy", title: "Collage @ Etsy", role: "Sr. SWE · Design Systems", tags: "React/TS · Storybook", image: "/images/projects/collage-etsy.gif" },
  { slug: "dlite-tokens", title: "dLite Tokens", role: "Open source", tags: "Style Dictionary · DTCG", image: "/images/projects/dlite-tokens.gif", imageStill: "/images/projects/dlite-tokens.png" },
  { slug: "dlite-mcp-cli", title: "dLite MCP/CLI", role: "Open source", tags: "MCP · Design tokens · AI agents", image: "/images/projects/dlite-mcp-cli.gif", imageStill: "/images/projects/dlite-mcp-cli.png" },
  { slug: "puente-collect", title: "Puente Collect & Manage", role: "Nonprofit", tags: "React Native · Next.js · Flask · Django · AWS", image: "/images/projects/puente-manage-hero.gif" },
  { slug: "construct", title: "Construct", role: "Design and Software Engineer", tags: "Python · Next.js · dLite · Sanity", image: "/images/projects/construct-still.png" },
  { slug: "try", title: "Try", role: "App Store", tags: "Swift · watchOS · HealthKit", image: "/images/projects/try-still.webp" },
  { slug: "sneaks", title: "SNEAKS", role: "App Store", tags: "React Native · Next.js · Supabase", image: "/images/projects/sneaks-still.webp" },
  { slug: "hablalora", title: "HablaLora", role: "App Store", tags: "React Native · Expo", image: "/images/projects/hablalora-still.webp" },
];

const STATS = [
  { n: "10+", l: "Years of experience" },
  { n: "3", l: "Design systems" },
  { n: "1", l: "Nonprofit co-founded" },
];

function Showcase() {
  const { brand, brands, setBrand, resolvedMode } = useTheme();
  return (
    <div className="showcaseC">
      <span className="kicker" style={{ justifyContent: "center" }}>
        Powered by my design system
      </span>
      <h2 className="h-lg" style={{ marginTop: "1rem", maxWidth: "20ch", marginInline: "auto" }}>
        I built a design system for my personal projects.
      </h2>
      <div className="body" style={{ maxWidth: "52ch", margin: "1rem auto 0" }}>
        <p>
          And seeing as though this website is one of my personal projects, I
          figured it'd be a pretty good place to show you how it works.
        </p>
        <p>
          Go ahead and pick one of the brands below. Pay attention to the
          typography, colors and some of the more subtle differences between them.
        </p>
        <p>Personally, I'm curious as to what you think of Kooky.</p>
      </div>
      <div className="brand-tiles">
        {brands.map((b) => (
          <button
            type="button"
            key={b.path}
            className="brand-tile"
            data-brand={b.path}
            data-mode={resolvedMode}
            aria-pressed={b.path === brand}
            onClick={(event) => setBrand(b.path, event.currentTarget)}
          >
            <span>{b.label}</span>
            <span className="type-sample" aria-hidden="true">Aa</span>
            <span className="tile-palette" aria-hidden="true"><i /><i /></span>
            <span className="tile-check" aria-hidden="true">✓</span>
          </button>
        ))}
      </div>
      <Link to="/dlite-tokens/" className="wcard-go" style={{ marginTop: "1.5rem" }}>
        Read more about dLite <span className="arr">→</span>
      </Link>
    </div>
  );
}

const Home = () => {
  const listRef = useScrollReveal();
  const aboutRef = useScrollReveal();
  const showcaseRef = useScrollReveal();

  return (
    <Layout>
      {/* 1. Hero */}
      <section className="wrap heroC ed">
        <span className="kicker">Software engineer · AI engineer</span>
        <h1 className="display" style={{ marginTop: "1.2rem" }}>
          I build design systems and{" "}
          <HeroAccent>beautifully simple</HeroAccent> products.
        </h1>
        <div className="heroC-sub">
          <p className="lede">
            Hey, I'm Hope! I'm a senior software engineer at Etsy, co-founder of
            a tech nonprofit and an avid photographer. I've spent over a decade
            building software for mobile and web, both professionally and for fun &lt;3
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/work">
              Check out my work <span className="arr">→</span>
            </Link>
            <a className="btn btn-ghost" href="mailto:hopetambala@gmail.com">
              Hit me up!
            </a>
          </div>
        </div>
        <span className="scrollcue">
          <span className="ln" /> Scroll to explore
        </span>
      </section>

      {/* 2. Selected work */}
      <section className="wrap ed-section ed-section--border ed">
        <span className="kicker">Selected work</span>
        <h2 className="h-lg" style={{ marginTop: "1rem" }}>
          A few things I'm proud of.
        </h2>
        <p className="body" style={{ maxWidth: "60ch", margin: "1rem 0 clamp(1.5rem, 4vw, 2.5rem)" }}>
          A combination of things I've gotten paid to build, things I've
          volunteered to build and things I've built because I was curious as to
          whether or not I could.
        </p>
        <div ref={listRef} className="scroll-reveal">
          <ProjectList projects={SELECTED} />
        </div>
      </section>

      {/* 3. About teaser + stats */}
      <section className="wrap ed-section ed-section--border ed">
        <div ref={aboutRef} className="scroll-reveal splitC">
          <div>
            <span className="kicker">About</span>
            <h2 className="h-lg" style={{ marginTop: "1rem" }}>
              How I got into all of this.
            </h2>
            <div className="statline">
              {STATS.map((s) => (
                <div className="stat" key={s.l}>
                  <CountUp value={s.n} />
                  <span className="l">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="body">
            <p>
              I attribute a pretty significant portion of my career as a software
              engineer to my time as a Peace Corps volunteer in the Dominican Republic.
            </p>
            <p>
              While I was there, I co-founded{" "}
              <a href="https://www.puente-dr.org/" target="_blank" rel="noreferrer">Puente</a>,
              a tech nonprofit that builds software to help identify and respond
              to the health needs of underserved communities.
            </p>
            <p>
              Fast-forward a few years and I'm building design systems at Etsy,
              still working on Puente and finding increasingly creative ways to
              turn my hobbies into software engineering projects.
            </p>
            <p>
              <Link to="/about" className="wcard-go" style={{ marginTop: "0.5rem" }}>
                A little more about me <span className="arr">→</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 4. Showcase */}
      <section className="wrap ed-section ed-section--border ed">
        <div ref={showcaseRef} className="scroll-reveal">
          <Showcase />
        </div>
      </section>
    </Layout>
  );
};

export default Home;
