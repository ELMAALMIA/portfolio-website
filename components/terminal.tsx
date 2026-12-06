"use client";

import { useEffect, useRef, useState } from "react";
import { TerminalSquare } from "lucide-react";
import { useContent } from "@/lib/i18n";
import type { Content } from "@/lib/types";

type Line = { kind: "input" | "output"; text: string };

const commandNames = ["help", "whoami", "experience", "projects", "skills", "certs", "contact", "cv", "clear"] as const;
type CommandName = (typeof commandNames)[number];

const isCommand = (word: string): word is CommandName => (commandNames as readonly string[]).includes(word);

/** The answer to one command, built from the same content as the rest of the page. */
function answer(name: Exclude<CommandName, "clear">, content: Content): string[] {
  const { hero, experiences, projects, coreSkills, certifications, ui } = content;
  switch (name) {
    case "help":
      return commandNames.map((command) => `${command.padEnd(11)}${ui.terminal.commands[command]}`);
    case "whoami":
      return [hero.name, hero.summary];
    case "experience":
      return experiences.map((item) => `${item.period}  ${item.role} — ${item.company}`);
    case "projects":
      return projects.map((project) => `${project.period ?? ""}  ${project.title}`.trim());
    case "skills":
      return Object.entries(coreSkills).map(([group, items]) => `${group}: ${items.join(", ")}`);
    case "certs":
      return certifications.map((item) => `${item.title} — ${item.issuer}`);
    case "contact":
      return [hero.contact.email, hero.contact.location, ...hero.socials.map((social) => `${social.label}: ${social.href}`)];
    case "cv":
      return [ui.terminal.cvHint.replace("{url}", hero.cvUrl)];
  }
}

export function Terminal() {
  const content = useContent();
  const { ui, hero } = content;
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [past, setPast] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  // keep the newest line in view, inside the box only (the page itself must not move)
  useEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [lines]);

  function run(raw: string) {
    const typed = raw.trim();
    if (!typed) return;
    const word = typed.toLowerCase();
    const echo: Line = { kind: "input", text: typed };

    if (word === "clear") {
      setLines([]);
    } else {
      let output: string[];
      if (isCommand(word)) output = answer(word as Exclude<CommandName, "clear">, content);
      else if (word === "sudo hire-me") output = [ui.terminal.hire.replace("{email}", hero.contact.email)];
      else output = [ui.terminal.unknown.replace("{cmd}", typed)];
      setLines((previous) => [...previous, echo, ...output.map((text): Line => ({ kind: "output", text }))]);
    }
    setPast((previous) => [...previous, typed]);
    setCursor(null);
    setValue("");
  }

  function browseHistory(direction: -1 | 1) {
    if (past.length === 0) return;
    const next = cursor === null ? (direction === -1 ? past.length - 1 : null) : cursor + direction;
    if (next === null || next >= past.length) {
      setCursor(null);
      setValue("");
    } else if (next >= 0) {
      setCursor(next);
      setValue(past[next]);
    }
  }

  return (
    <section id="terminal" className="mx-auto mt-24 w-full max-w-5xl px-6 md:px-8">
      <header className="mb-8 flex flex-col gap-2">
        <span className="code-text flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
          <TerminalSquare className="h-4 w-4" /> {ui.terminal.eyebrow}
        </span>
        <h2 className="font-heading text-3xl text-white md:text-4xl">{ui.terminal.title}</h2>
        <p className="max-w-2xl text-sm text-slate-400">{ui.terminal.subtitle}</p>
      </header>

      <div className="overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/80">
        <div className="flex items-center gap-1.5 border-b border-slate-800/60 px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
          <span className="code-text ml-3 text-[0.65rem] text-slate-500">ayoub@portfolio ~</span>
        </div>

        <div ref={screen} role="log" aria-live="polite" className="code-text h-72 overflow-y-auto px-4 py-3 text-xs leading-relaxed">
          <p className="text-slate-500">{ui.terminal.welcome}</p>
          {lines.map((line, index) => (
            <p key={index} className={line.kind === "input" ? "mt-2 text-primary" : "whitespace-pre-wrap break-words text-slate-300"}>
              {line.kind === "input" ? `$ ${line.text}` : line.text}
            </p>
          ))}
        </div>

        <form
          className="flex items-center gap-2 border-t border-slate-800/60 px-4 py-2.5"
          onSubmit={(event) => {
            event.preventDefault();
            run(value);
          }}
        >
          <span className="code-text text-xs text-primary" aria-hidden="true">
            $
          </span>
          <input
            ref={input}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowUp") {
                event.preventDefault();
                browseHistory(-1);
              } else if (event.key === "ArrowDown") {
                event.preventDefault();
                browseHistory(1);
              }
            }}
            aria-label={ui.terminal.inputLabel}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="code-text min-w-0 flex-1 bg-transparent text-xs text-slate-100 outline-none placeholder:text-slate-600"
            placeholder="help"
          />
        </form>
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={ui.terminal.eyebrow}>
        {commandNames.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              run(name);
              input.current?.focus({ preventScroll: true });
            }}
            className="code-text rounded-lg border border-slate-800/60 bg-slate-900/40 px-3 py-1.5 text-xs text-slate-400 transition hover:text-white"
          >
            {name}
          </button>
        ))}
      </div>
    </section>
  );
}
