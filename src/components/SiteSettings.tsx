"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type Theme = "dark" | "light";

interface SiteSettingsValue {
  theme: Theme;
  toggleTheme: () => void;
  catEnabled: boolean;
  toggleCat: () => void;
}

const SiteSettingsContext = createContext<SiteSettingsValue | null>(null);

function readTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem("theme");
    return stored === "light" || stored === "dark" ? stored : "dark";
  } catch {
    return "dark";
  }
}

function readCatEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const stored = window.localStorage.getItem("catEnabled");
    return stored === null ? true : stored === "true";
  } catch {
    return true;
  }
}

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  // Lazy initializers read localStorage synchronously on first client render,
  // so we don't need a mount-time effect just to sync state from storage.
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [catEnabled, setCatEnabled] = useState<boolean>(readCatEnabled);

  // These effects only synchronize an already-known React state value with
  // external systems (the DOM class list, localStorage) — the recommended use.
  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    try {
      window.localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem("catEnabled", String(catEnabled));
    } catch {}
  }, [catEnabled]);

  const value: SiteSettingsValue = {
    theme,
    toggleTheme: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    catEnabled,
    toggleCat: () => setCatEnabled((c) => !c),
  };

  return (
    <SiteSettingsContext.Provider value={value}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  const ctx = useContext(SiteSettingsContext);
  if (!ctx) {
    throw new Error("useSiteSettings must be used within SiteSettingsProvider");
  }
  return ctx;
}
