import React, { createContext, useContext, useEffect, useState } from "react";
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
        p && typeof p.brand === "string" && BRANDS.some((b) => b.path === p.brand)
          ? p.brand
          : DEFAULT_BRAND;
      const mode =
        p && typeof p.mode === "string" && ["light", "dark", "system"].includes(p.mode)
          ? p.mode
          : DEFAULT_MODE;
      return { brand, mode };
    }
  } catch (e) {}
  return defaultTheme;
}

/** Write the resolved attributes the scoped CSS keys off of. */
function applyToDocument(brand, mode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-brand", brand);
  root.setAttribute("data-mode", resolveMode(mode));
  root.setAttribute("data-mode-pref", mode);
}

export function ThemeProvider({ children }) {
  // Match Gatsby's HTML during hydration. The pre-body script already applies
  // the saved colors, so leave the document and storage alone until we load it.
  const [state, setState] = useState(null);
  const { brand, mode } = state ?? defaultTheme;

  useEffect(() => {
    setState(load());
  }, []);

  useEffect(() => {
    if (!state) return;
    const { brand, mode } = state;
    applyToDocument(brand, mode);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}

    if (mode !== "system") return;
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyToDocument(brand, "system");
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [state]);

  const value = {
    brand,
    mode,
    resolvedMode: resolveMode(mode),
    brands: BRANDS,
    setBrand: (b) => setState((s) => ({ ...s, brand: b })),
    setMode: (m) => setState((s) => ({ ...s, mode: m })),
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within a ThemeProvider");
  return ctx;
}
