"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/language-switcher";
import { homePaths } from "@/lib/site-metadata";

const sectionIds = ["experience", "projects", "skills", "certifications", "articles", "education", "contact"] as const;

export function FloatingNav() {
  const pathname = usePathname();
  const { ui, locale } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // the CV page has its own toolbar
  if (pathname.startsWith("/cv")) return null;

  // on other pages the sections are on the home page of the same language
  const sectionHref = (id: string) => (Object.values(homePaths).includes(pathname) ? `#${id}` : `${homePaths[locale]}#${id}`);

  const labels: Record<(typeof sectionIds)[number], string> = {
    experience: ui.nav.experience,
    projects: ui.nav.projects,
    skills: ui.nav.skills,
    certifications: ui.nav.certifications,
    articles: ui.nav.writing,
    education: ui.nav.education,
    contact: ui.nav.contact
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-6 focus:py-3 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:outline-none"
      >
        {ui.skip}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-3 z-50 mx-auto flex max-w-5xl items-center justify-between gap-2 rounded-xl px-5 py-2.5 transition-all",
          scrolled ? "border border-slate-800/50 bg-slate-950/80 backdrop-blur-xl shadow-lg" : "bg-transparent"
        )}
      >
        <Link href={homePaths[locale]} className="code-text text-sm tracking-wider text-primary hover:text-primary-light transition-colors">
          AEM
        </Link>

        <nav className="ml-auto hidden items-center gap-1 md:flex">
          {sectionIds.map((id) => (
            <a key={id} href={sectionHref(id)} className="rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-slate-800/40 hover:text-white">
              {labels[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            className="md:hidden rounded-md p-1.5 hover:bg-slate-800/40 transition"
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={ui.nav.toggle}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5 text-slate-300" /> : <Menu className="h-5 w-5 text-slate-300" />}
          </button>
        </div>

        {open && (
          <nav className="absolute right-3 top-14 flex w-44 flex-col gap-0.5 rounded-xl border border-slate-800/50 bg-slate-950/95 backdrop-blur-xl p-2 shadow-xl md:hidden">
            {sectionIds.map((id) => (
              <a key={id} href={sectionHref(id)} className="rounded-md px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800/40 hover:text-white" onClick={() => setOpen(false)}>
                {labels[id]}
              </a>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
