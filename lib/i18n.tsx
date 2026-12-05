"use client";

import * as React from "react";
import { en } from "@/lib/content/en";
import { fr } from "@/lib/content/fr";
import type { Content, Locale } from "@/lib/types";

const contents: Record<Locale, Content> = { en, fr };
const STORAGE_KEY = "locale";

type LanguageValue = Content & { locale: Locale; setLocale: (locale: Locale) => void };

const LanguageContext = React.createContext<LanguageValue | null>(null);

const isLocale = (value: string | null): value is Locale => value === "en" || value === "fr";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // The server always renders English; the visitor's choice is applied after mounting
  const [locale, setState] = React.useState<Locale>("en");

  const setLocale = React.useCallback((next: Locale) => {
    setState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // private mode: the choice just is not remembered
    }
  }, []);

  React.useEffect(() => {
    // ?lang=fr in a shared link wins over the remembered choice
    const asked = new URLSearchParams(window.location.search).get("lang");
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    if (isLocale(asked)) setLocale(asked);
    else if (isLocale(stored)) setState(stored);
  }, [setLocale]);

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = React.useMemo(() => ({ ...contents[locale], locale, setLocale }), [locale, setLocale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useContent() {
  const value = React.useContext(LanguageContext);
  if (!value) throw new Error("useContent must be used inside LanguageProvider");
  return value;
}
