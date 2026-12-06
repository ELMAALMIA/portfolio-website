"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { en } from "@/lib/content/en";
import { fr } from "@/lib/content/fr";
import { homePaths, siblingsOf } from "@/lib/site-metadata";
import type { Content, Locale } from "@/lib/types";

const contents: Record<Locale, Content> = { en, fr };
const STORAGE_KEY = "locale";

type LanguageValue = Content & { locale: Locale; setLocale: (locale: Locale) => void };

const LanguageContext = React.createContext<LanguageValue | null>(null);

const isLocale = (value: string | null): value is Locale => value === "en" || value === "fr";

function remember(locale: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // private mode: the choice just is not remembered
  }
}

function remembered(): Locale | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

/*
 * The home page and the case studies have one address per language (/ and /fr, ...),
 * so that search engines see both. Other pages (the CV) switch language in place.
 */
export function LanguageProvider({ initialLocale, children }: { initialLocale: Locale; children: React.ReactNode }) {
  const pathname = usePathname();
  const [locale, setState] = React.useState<Locale>(initialLocale);

  const setLocale = React.useCallback(
    (next: Locale) => {
      remember(next);
      const siblings = siblingsOf(pathname);
      if (siblings) {
        if (pathname !== siblings[next]) window.location.assign(siblings[next] + window.location.hash);
        return;
      }
      setState(next);
      // keep a ?lang= in the address from undoing the choice on reload
      const url = new URL(window.location.href);
      if (url.searchParams.has("lang")) {
        url.searchParams.set("lang", next);
        window.history.replaceState(window.history.state, "", url);
      }
    },
    [pathname]
  );

  React.useEffect(() => {
    // ?lang=fr in a shared link wins over the remembered choice
    const asked = new URLSearchParams(window.location.search).get("lang");
    const wanted = isLocale(asked) ? asked : remembered();
    if (isLocale(asked)) remember(asked);

    // /fr is an explicit choice of French: only the other pages follow the preference
    if (pathname === homePaths.fr) return;
    if (pathname === homePaths.en) {
      if (wanted === "fr") window.location.replace(homePaths.fr + window.location.hash);
      return;
    }
    // a page with an address per language already is in the right language
    if (siblingsOf(pathname)) return;
    if (wanted) setState(wanted);
  }, [pathname]);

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
