import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail } from "lucide-react";
import { javaForEveryone, liveSite } from "@/lib/case-studies";
import { homePaths, siteUrl, localizedPages } from "@/lib/site-metadata";
import type { Locale } from "@/lib/types";

/** The Java for Everyone write-up. Plain server-rendered HTML: no script is needed to read it. */
export function JavaForEveryoneCaseStudy({ locale }: { locale: Locale }) {
  const study = javaForEveryone[locale];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: study.title,
    description: study.description,
    inLanguage: locale,
    url: `${siteUrl}${localizedPages.javaForEveryone[locale]}`,
    author: { "@type": "Person", name: "Ayoub El Maalmi", url: siteUrl },
    about: { "@type": "WebSite", name: "Java for Everyone", url: liveSite }
  };

  return (
    <main id="main-content" className="mx-auto w-full max-w-3xl px-6 pb-16 pt-28 md:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href={`${homePaths[locale]}#projects`} className="code-text inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> {study.back}
      </Link>

      <header className="mt-8 flex flex-col gap-4">
        <span className="code-text text-xs uppercase tracking-[0.3em] text-primary">{study.eyebrow}</span>
        <h1 className="font-heading text-3xl leading-tight text-white md:text-4xl">{study.title}</h1>
        <p className="text-base leading-relaxed text-slate-300">{study.intro}</p>
        <a
          href={liveSite}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition hover:bg-primary/20"
        >
          {study.liveLabel} <ExternalLink className="h-4 w-4" />
        </a>
      </header>

      <dl className="mt-10 grid gap-3 sm:grid-cols-3">
        {study.facts.map((fact) => (
          <div key={fact.label} className="rounded-xl border border-slate-800/50 bg-slate-900/30 px-4 py-3">
            <dt className="code-text text-[0.65rem] uppercase tracking-wider text-slate-500">{fact.label}</dt>
            <dd className="mt-1 text-sm text-slate-200">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {study.numbers.map((number) => (
          <li key={number.label} className="rounded-xl border border-slate-800/50 bg-slate-900/30 px-4 py-4">
            <span className="font-heading text-3xl text-primary">{number.value}</span>
            <span className="mt-1 block text-xs leading-snug text-slate-400">{number.label}</span>
          </li>
        ))}
      </ul>

      {study.sections.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="font-heading text-2xl text-white">{section.title}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-sm leading-relaxed text-slate-300">
              {paragraph}
            </p>
          ))}
          {section.points && (
            <ul className="mt-4 space-y-3">
              {section.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary/60" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="mt-12">
        <h2 className="font-heading text-2xl text-white">{study.flow.title}</h2>
        <ol className="mt-5 space-y-3">
          {study.flow.steps.map((step, index) => (
            <li key={step} className="flex items-start gap-4 rounded-xl border border-slate-800/50 bg-slate-900/30 px-4 py-3">
              <span className="code-text mt-0.5 text-sm text-primary">{index + 1}</span>
              <span className="text-sm leading-relaxed text-slate-300">{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-10 flex flex-wrap gap-1.5">
        {study.stack.map((tech) => (
          <span key={tech} className="code-text rounded border border-slate-700/30 bg-slate-800/30 px-2 py-0.5 text-[0.65rem] text-slate-400">
            {tech}
          </span>
        ))}
      </div>

      <aside className="mt-14 flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/5 px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-200">{study.contactLine}</p>
        <Link
          href={`${homePaths[locale]}#contact`}
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
        >
          <Mail className="h-4 w-4" /> {study.contactLabel}
        </Link>
      </aside>
    </main>
  );
}
