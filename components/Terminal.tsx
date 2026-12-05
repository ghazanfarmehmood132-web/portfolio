"use client";

import { useEffect, useRef, useState } from "react";
import { TerminalSquare } from "lucide-react";
import { LINKS, OWNER, ROLE_LINES, SKILLS } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { Reveal, SectionHeading } from "@/components/effects";

type Line = { kind: "in" | "out" | "err"; text: string };

const HELP = [
  ["help", "Show this list of commands"],
  ["about", "Who is Ghazanfar Mehmood?"],
  ["skills", "List my technology stack"],
  ["projects", "Show my real projects"],
  ["contact", "How to reach me"],
  ["github", "Open my GitHub profile"],
  ["resume", "Open my resume (PDF)"],
  ["clear", "Clear the terminal"],
] as const;

const BANNER = [
  "Ghazanfar Dev Terminal — v1.0",
  "Type 'help' to see what I can do.",
  "",
];

function runCommand(raw: string): { lines: Line[]; action?: "github" | "resume" } {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return { lines: [] };
  const [base] = cmd.split(/\s+/);
  switch (base) {
    case "help":
      return {
        lines: HELP.map(([c, d]) => ({
          kind: "out" as const,
          text: `  ${c.padEnd(10)} ${d}`,
        })),
      };
    case "about":
      return {
        lines: [
          { kind: "out", text: `${OWNER.name} — ${OWNER.title} from ${OWNER.location}.` },
          { kind: "out", text: "Fresher web developer. Diploma in Web Development at Aptech (2025–2028)." },
          { kind: "out", text: "I build modern, responsive websites — and I'm open to internships & freelance work." },
        ],
      };
    case "skills":
      return {
        lines: [
          { kind: "out", text: "Frontend: HTML5 · CSS3 · Bootstrap · JavaScript" },
          { kind: "out", text: "Backend:  PHP · Laravel" },
          { kind: "out", text: "Database: MySQL" },
          { kind: "out", text: "More:     Responsive Design · Git & GitHub" },
          { kind: "out", text: `(${SKILLS.length} skills — no fake percentages, just honest tools.)` },
        ],
      };
    case "projects":
      return {
        lines: [
          { kind: "out", text: "TASHA Kitchen — kitchen-appliances e-commerce (HTML, CSS, Bootstrap)." },
          { kind: "out", text: "200+ products, Home / Shop / Categories / product detail / About / Contact." },
          { kind: "out", text: "More projects are on the way — only real work lands here." },
        ],
      };
    case "contact":
      return {
        lines: [
          { kind: "out", text: `Email:    ${OWNER.email}` },
          { kind: "out", text: `Phone:    ${OWNER.phone}` },
          { kind: "out", text: `LinkedIn: ${LINKS.linkedin}` },
          { kind: "out", text: `WhatsApp: ${OWNER.whatsapp}` },
        ],
      };
    case "github":
      return { lines: [{ kind: "out", text: `Opening GitHub: ${LINKS.github}` }], action: "github" };
    case "resume":
      return { lines: [{ kind: "out", text: "Opening my resume (PDF)…" }], action: "resume" };
    case "clear":
      return { lines: [{ kind: "out", text: "__CLEAR__" }] };
    case "roles":
      return { lines: ROLE_LINES.map((r) => ({ kind: "out" as const, text: `  • ${r}` })) };
    default:
      return {
        lines: [{ kind: "err", text: `command not found: ${base} — type 'help' to see available commands.` }],
      };
  }
}

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>(BANNER.map((t) => ({ kind: "out" as const, text: t })));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIndex, setHIndex] = useState(-1);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  function submit() {
    const raw = input;
    setInput("");
    setHistory((h) => [raw, ...h]);
    setHIndex(-1);
    const { lines: out, action } = runCommand(raw);
    if (out.some((l) => l.text === "__CLEAR__")) {
      setLines([]);
    } else {
      setLines((prev) => [...prev, { kind: "in", text: raw }, ...out]);
    }
    if (action === "github") window.open(LINKS.github, "_blank", "noopener,noreferrer");
    if (action === "resume") window.open(OWNER.resume, "_blank", "noopener,noreferrer");
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") submit();
    else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(hIndex + 1, history.length - 1);
      setHIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = hIndex - 1;
      setHIndex(next);
      setInput(next >= 0 ? history[next] : "");
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  }

  const suggestions = ["help", "about", "skills", "projects", "contact", "github", "resume", "clear"];

  return (
    <section id="terminal" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Interactive developer terminal">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Interactive Terminal"
          title={
            <>
              TALK TO MY <span className="gold-text">TERMINAL</span>
            </>
          }
          sub="A real working terminal. Try help, about, skills, projects, contact, github, resume — or clear. Arrow keys browse your history."
        />

        <Reveal delay={0.1} className="mt-12">
          <div
            className="overflow-hidden rounded-3xl border border-white/10 bg-[#070a14] shadow-2xl shadow-black/60"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 flex items-center gap-2 font-mono text-xs text-muted">
                <TerminalSquare className="h-4 w-4 text-gold" />
                ghazanfar@ghazanfardev — zsh
              </span>
            </div>

            <div
              ref={bodyRef}
              className="h-80 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-relaxed sm:text-sm"
              role="log"
              aria-live="polite"
              aria-label="Terminal output"
            >
              {lines.map((l, i) => (
                <p
                  key={i}
                  className={
                    l.kind === "in"
                      ? "text-gold-soft"
                      : l.kind === "err"
                        ? "text-red-400"
                        : "whitespace-pre-wrap text-ice/85"
                  }
                >
                  {l.kind === "in" ? `➜ ~ ${l.text}` : l.text || " "}
                </p>
              ))}
              <p className="flex items-center gap-2 text-gold-soft">
                <span>➜ ~</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKey}
                  className="w-full flex-1 bg-transparent text-ice caret-gold outline-none"
                  aria-label="Terminal command input"
                  placeholder="type a command…"
                  autoComplete="off"
                  spellCheck={false}
                />
                <span className="animate-blink inline-block h-4 w-2 bg-gold" aria-hidden />
              </p>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setInput(s);
                    inputRef.current?.focus();
                  }}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-muted transition hover:border-gold/50 hover:text-gold-soft"
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToId("codelab")}
                className="ml-auto rounded-full border border-blue/40 bg-blue/10 px-3 py-1 font-mono text-[11px] text-blue-soft transition hover:border-blue"
              >
                try Code Lab ↓
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
