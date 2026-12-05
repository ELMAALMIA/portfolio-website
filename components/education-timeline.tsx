"use client";

import { useContent } from "@/lib/i18n";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function EducationTimeline() {
  const { education, languages, interests, ui } = useContent();

  return (
    <section id="education" className="mx-auto mt-24 w-full max-w-5xl px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="rounded-xl border border-slate-800/50 bg-slate-900/30 p-6 md:p-8"
      >
        <header className="flex items-center gap-3 mb-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <GraduationCap className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="code-text text-[0.65rem] uppercase tracking-[0.2em] text-primary/70">{ui.education.eyebrow}</p>
            <h2 className="font-heading text-xl text-white">{ui.education.title}</h2>
          </div>
        </header>

        <div className="space-y-3">
          {education.map((item) => (
            <div key={item.degree} className="flex flex-col gap-1 rounded-lg border border-slate-800/40 bg-slate-950/30 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-medium text-white">{item.degree}</p>
                <p className="text-xs text-slate-400">{item.school}</p>
              </div>
              <div className="flex items-center gap-3 mt-1 md:mt-0">
                <span className="code-text text-[0.6rem] text-primary/60">{item.mention}</span>
                <span className="code-text text-[0.6rem] text-slate-500">{item.period}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div>
            <h3 className="code-text mb-2 text-[0.65rem] uppercase tracking-[0.15em] text-slate-400">{ui.education.languages}</h3>
            <div className="flex flex-wrap gap-1.5">
              {languages.map((language) => (
                <span key={language} className="code-text rounded-md border border-slate-700/40 bg-slate-800/40 px-2.5 py-1 text-xs text-slate-300">
                  {language}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="code-text mb-2 text-[0.65rem] uppercase tracking-[0.15em] text-slate-400">{ui.education.interests}</h3>
            <p className="text-sm text-slate-300">{interests}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
