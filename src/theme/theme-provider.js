import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { flushSync } from "react-dom";
import {
  BRANDS,
  STORAGE_KEY,
  DEFAULT_BRAND,
  DEFAULT_MODE,
  resolveMode,
} from "./brands";

const ThemeContext = createContext(null);
const defaultTheme = { brand: DEFAULT_BRAND, mode: DEFAULT_MODE };

function load() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      const brand =
        p &&
        typeof p.brand === "string" &&
        BRANDS.some((b) => b.path === p.brand)
          ? p.brand
          : DEFAULT_BRAND;
      const mode =
        p &&
        typeof p.mode === "string" &&
        ["light", "dark", "system"].includes(p.mode)
          ? p.mode
          : DEFAULT_MODE;
      return { brand, mode };
    }
  } catch (e) {}
  return defaultTheme;
}

function subscribeToAppearance(onChange) {
  const mql = window.matchMedia("(prefers-color-scheme: dark)");
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

/** Write the resolved attributes the scoped CSS keys off of. */
function applyToDocument(brand, mode, resolvedMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-brand", brand);
  root.setAttribute("data-mode", resolvedMode);
  root.setAttribute("data-mode-pref", mode);
}

export function ThemeProvider({ children }) {
  // Match Gatsby's HTML during hydration. The pre-body script already applies
  // the saved colors, so leave the document and storage alone until we load it.
  const [state, setState] = useState(null);
  const { brand, mode } = state ?? defaultTheme;
  const resolvedMode = useSyncExternalStore(
    subscribeToAppearance,
    () => resolveMode(mode),
    () => "light"
  );

  useEffect(() => {
    setState(load());
  }, []);

  useEffect(() => {
    if (!state) return;
    applyToDocument(brand, mode, resolvedMode);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }, [state, brand, mode, resolvedMode]);

  function setBrand(next, button) {
    if (next === brand) return;
    const update = () => setState({ brand: next, mode });
    if (
      !button ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      update();
      return;
    }

    const root = document.documentElement;
    const rect = button.getBoundingClientRect();
    root.style.setProperty("--origin-x", `${rect.left + rect.width / 2}px`);
    root.style.setProperty("--origin-y", `${rect.top + rect.height / 2}px`);
    root.classList.add("switching-brand");
    const transition = document.startViewTransition(() => {
      flushSync(update);
      // Changing typefaces can rewrap earlier headings. Keep the tile in place.
      if (button.isConnected) {
        window.scrollBy({
          top: button.getBoundingClientRect().top - rect.top,
          behavior: "instant",
        });
      }
    });
    transition.finished.finally(() => {
      root.classList.remove("switching-brand");
      root.style.removeProperty("--origin-x");
      root.style.removeProperty("--origin-y");
    });
  }

  const value = {
    brand,
    mode,
    resolvedMode,
    brands: BRANDS,
    setBrand,
    setMode: (m) => setState((s) => ({ ...s, mode: m })),
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
