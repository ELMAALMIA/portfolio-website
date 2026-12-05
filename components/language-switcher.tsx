"use client";

import { cn } from "@/lib/utils";
import { useContent } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

const locales: Locale[] = ["fr", "en"];

export function LanguageSwitcher() {
  const { locale, setLocale, ui } = useContent();

  return (
    <div className="flex items-center rounded-lg border border-slate-800/60 bg-slate-900/50 p-0.5" role="group" aria-label={ui.nav.language}>
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={cn(
            "code-text rounded-md px-2 py-1 text-[0.65rem] font-semibold uppercase transition",
            locale === code ? "bg-primary/15 text-primary" : "text-slate-500 hover:text-slate-200"
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
