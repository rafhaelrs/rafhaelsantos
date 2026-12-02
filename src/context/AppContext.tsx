"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { PORTFOLIO_DATA, type Locale } from "@/data/portfolio";

type Theme = "light" | "dark";

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  mounted: boolean;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [locale, setLocaleState] = useState<Locale>("pt");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("rs-theme") as Theme | null;
    const initialTheme: Theme = savedTheme === "dark" ? "dark" : "light";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    const savedLocale = window.localStorage.getItem("rs-locale") as Locale | null;
    if (savedLocale === "pt" || savedLocale === "en" || savedLocale === "es") {
      setLocaleState(savedLocale);
      document.documentElement.lang = savedLocale === "pt" ? "pt-BR" : savedLocale;
      document.title = PORTFOLIO_DATA[savedLocale].meta.title;
    }

    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "light" ? "dark" : "light";
      document.documentElement.classList.toggle("dark", next === "dark");
      window.localStorage.setItem("rs-theme", next);
      return next;
    });
  };

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    window.localStorage.setItem("rs-locale", nextLocale);
    document.documentElement.lang = nextLocale === "pt" ? "pt-BR" : nextLocale;
    document.title = PORTFOLIO_DATA[nextLocale].meta.title;
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, locale, setLocale, mounted }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
