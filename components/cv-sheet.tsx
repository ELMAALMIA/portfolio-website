"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import { useContent } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/language-switcher";
import { homePaths } from "@/lib/site-metadata";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Line({ label, values }: { label: string; values: string[] }) {
  return (
    <p>
      <strong>{label} :</strong> {values.join(", ")}
    </p>
  );
}

export function CvSheet() {
  const { hero, ui, locale, experiences, projects, education, certifications, coreSkills, technicalKnowledge, languages, interests } = useContent();

  return (
    <div className="cv-page">
      <div className="cv-toolbar">
        <Link href={homePaths[locale]} className="cv-tool">
          <ArrowLeft className="h-4 w-4" /> {ui.cv.back}
        </Link>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button type="button" className="cv-tool" onClick={() => window.print()}>
            <Printer className="h-4 w-4" /> {ui.cv.print}
          </button>
          <a className="cv-tool cv-tool-main" href={hero.cvUrl} download>
            <Download className="h-4 w-4" /> {ui.cv.download}
          </a>
        </div>
      </div>

      <article className="cv-sheet">
        <header className="cv-header">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photo.jpg" alt={hero.name} width={328} height={400} className="cv-photo" />
          <div className="cv-identity">
            <h1>{hero.name}</h1>
            <p className="cv-role">{ui.cv.role}</p>
            <p>
              {hero.contact.location} • <a href={`mailto:${hero.contact.email}`}>{hero.contact.email}</a> • <span className="cv-nowrap">{hero.contact.phone}</span>
            </p>
            <p>
              {hero.socials.map((s, i) => (
                <span key={s.label}>
                  {i > 0 && " • "}
                  <a href={s.href}>{s.label}</a>
                </span>
              ))}
              {" • "}
              <a href="https://ayoub.elmaalmi.com">ayoub.elmaalmi.com</a>
            </p>
          </div>
        </header>

        <Section title={ui.cv.profile}>
          <p>{hero.summary}</p>
        </Section>

        <Section title={ui.cv.skills}>
          {Object.entries(coreSkills).map(([label, values]) => (
            <Line key={label} label={label} values={values} />
          ))}
        </Section>

        <Section title={ui.cv.knowledge}>
          {Object.entries(technicalKnowledge).map(([label, values]) => (
            <Line key={label} label={label} values={values} />
          ))}
        </Section>

        <Section title={ui.cv.experience}>
          {experiences.map((job) => (
            <div key={job.company} className="cv-entry">
              <div className="cv-entry-head">
                <h3>
                  {job.role} – {job.company}
                </h3>
                <span>
                  {job.period} | {job.type} | {job.location}
                </span>
              </div>
              <ul>
                {job.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <Line label={ui.cv.technologies} values={job.stack} />
            </div>
          ))}
        </Section>

        <Section title={ui.cv.projects}>
          {projects.slice(0, 3).map((project) => (
            <div key={project.title} className="cv-entry">
              <p>
                <strong>{project.title}</strong>
                {project.links[0] && (
                  <>
                    {" "}
                    [<a href={project.links[0].href}>{project.links[0].label}</a>]
                  </>
                )}{" "}
                : {project.description}
              </p>
              <Line label={ui.cv.technologies} values={project.tech} />
            </div>
          ))}
        </Section>

        <Section title={ui.cv.education}>
          {education.map((item) => (
            <div key={item.degree} className="cv-entry-head">
              <p>
                <strong>{item.degree}</strong> – {item.school}
              </p>
              <span>{item.period}</span>
            </div>
          ))}
        </Section>

        <Section title={ui.cv.certAndLang}>
          <Line label={ui.cv.languages} values={languages} />
          <p>
            <strong>{ui.cv.certifications} :</strong>{" "}
            {certifications.slice(0, 3).map((c, i) => (
              <span key={c.title}>
                {i > 0 && ", "}
                {c.url ? <a href={c.url}>{c.title}</a> : c.title}
                {c.issued && ` (${c.issued.slice(-4)})`}
              </span>
            ))}
          </p>
        </Section>

        <Section title={ui.cv.interests}>
          <p>{interests}</p>
        </Section>
      </article>
    </div>
  );
}
