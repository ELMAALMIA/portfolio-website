"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowUpRight, Download, Code2, FileText, BadgeCheck } from "lucide-react";
import { HeroVisual } from "@/components/hero-visual";
import { useContent } from "@/lib/i18n";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const outlineButton =
  "group inline-flex items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-900/40 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-primary/40 hover:text-white";

export function Hero() {
  const { hero, ui, certifications, locale } = useContent();
  const featured = certifications.find((cert) => cert.featured && cert.url);

  return (
    <section className="relative flex min-h-[92vh] flex-col justify-center overflow-hidden">
      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 pt-24 md:px-10 lg:pt-28"
      >
        {/* Top badge */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
            <Code2 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="code-text text-xs uppercase tracking-[0.3em] text-primary">{hero.name}</p>
            <p className="text-xs text-slate-400">{ui.hero.badge}</p>
          </div>
          {featured && (
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3.5 py-2 text-xs text-slate-200 transition hover:border-primary/60 hover:shadow-glow sm:ml-auto"
            >
              <BadgeCheck className="h-4 w-4 flex-shrink-0 text-primary" />
              <span className="font-medium">{featured.title}</span>
              <span className="inline-flex items-center gap-0.5 font-semibold text-primary">
                {ui.hero.verifyCert}
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </a>
          )}
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left content */}
          <div className="flex flex-col gap-6">
            <motion.h1 variants={item} className="font-heading text-4xl leading-[1.1] text-white md:text-5xl lg:text-[3.4rem]">
              {ui.hero.title}
              <br />
              <span className="bg-gradient-to-r from-primary via-primary-light to-accent bg-clip-text text-transparent">
                {ui.hero.titleAccent}
              </span>
            </motion.h1>

            <motion.p variants={item} className="text-lg leading-relaxed text-slate-300 md:text-xl">
              <span className="code-text text-primary/80">Spring Boot</span>
              {ui.hero.taglineFirst}
              <span className="code-text text-java-kotlin">Angular</span>
              {ui.hero.taglineMiddle}
              {ui.hero.taglineEnd}
            </motion.p>

            <motion.p variants={item} className="max-w-xl text-sm leading-relaxed text-slate-400">
              {hero.summary}
            </motion.p>

            {/* Contact pills */}
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <ContactPill icon={<Mail className="h-3.5 w-3.5" />} label={hero.contact.email} href={`mailto:${hero.contact.email}`} />
              <ContactPill icon={<Phone className="h-3.5 w-3.5" />} label={hero.contact.phone} href={`tel:${hero.contact.phone.replace(/\s/g, "")}`} />
              <ContactPill icon={<MapPin className="h-3.5 w-3.5" />} label={hero.contact.location} />
            </motion.div>

            {/* Action buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-3">
              <a
                href={hero.cvUrl}
                download
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary-light hover:shadow-glow"
              >
                <Download className="h-4 w-4" />
                {ui.hero.downloadCv}
              </a>
              <a href={`/cv?lang=${locale}`} className={outlineButton}>
                <FileText className="h-4 w-4" />
                {ui.hero.viewCv}
              </a>
              {hero.socials.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                  {social.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div variants={item} className="hidden lg:block">
            <HeroVisual />
          </motion.div>

          {/* Mobile fallback pills */}
          <motion.div variants={item} className="flex flex-wrap gap-2 lg:hidden">
            {["Java", "Spring Boot", "Angular", "PostgreSQL", "Docker", "REST APIs"].map((skill) => (
              <span key={skill} className="code-text rounded-md border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-primary">
                {skill}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Stat cards */}
        <motion.div variants={item} className="grid w-full gap-4 md:grid-cols-3">
          {ui.hero.stats.map((stat, index) => (
            <StatCard key={index} label={stat.label} value={stat.value} description={stat.description} />
          ))}
        </motion.div>
      </motion.div>

      {/* Background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[200px]" />
        <div className="absolute right-0 top-[15%] h-[300px] w-[300px] rounded-full bg-accent/[0.04] blur-[180px]" />
      </div>
    </section>
  );
}

function ContactPill({ icon, label, href }: { icon: React.ReactNode; label: string; href?: string }) {
  const content = (
    <span className="inline-flex items-center gap-2 rounded-md bg-slate-800/50 px-3 py-1.5 text-xs text-slate-300 transition hover:text-white">
      {icon}
      {label}
    </span>
  );
  if (!href) return content;
  return <a href={href}>{content}</a>;
}

function StatCard({ label, value, description }: { label: string; value: string; description: string }) {
  return (
    <div className="rounded-xl border border-slate-800/60 bg-slate-900/40 p-5 transition hover:border-primary/20 hover:shadow-glow">
      <p className="code-text text-[0.65rem] uppercase tracking-[0.2em] text-primary/70">{label}</p>
      <p className="mt-2 font-heading text-lg text-white">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{description}</p>
    </div>
  );
}
