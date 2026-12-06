"use client";

import { ExternalLink, Quote } from "lucide-react";
import { useContent } from "@/lib/i18n";

/** Quotes from real people. Nothing is drawn, not even the title, until the list in lib/content has an entry. */
export function Recommendations() {
  const { recommendations, ui } = useContent();
  if (recommendations.length === 0) return null;

  return (
    <section id="recommendations" className="mx-auto mt-24 w-full max-w-5xl px-6 md:px-8">
      <header className="mb-10 flex flex-col gap-2">
        <span className="code-text flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
          <Quote className="h-4 w-4" /> {ui.recommendations.eyebrow}
        </span>
        <h2 className="font-heading text-3xl text-white md:text-4xl">{ui.recommendations.title}</h2>
        <p className="max-w-2xl text-sm text-slate-400">{ui.recommendations.subtitle}</p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {recommendations.map((item) => (
          <figure key={item.author} className="flex flex-col rounded-xl border border-slate-800/50 bg-slate-900/30 p-6">
            <blockquote className="flex-1 text-sm leading-relaxed text-slate-300">“{item.quote}”</blockquote>
            <figcaption className="mt-4 border-t border-slate-800/40 pt-4">
              <span className="block text-sm font-semibold text-white">{item.author}</span>
              <span className="block text-xs text-slate-400">{item.role}</span>
              {item.url && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary transition hover:text-primary-light"
                >
                  {ui.recommendations.source}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
