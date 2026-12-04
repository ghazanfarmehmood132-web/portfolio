"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  Orbit,
  User,
  Cpu,
  FolderGit2,
  Map,
  Mail,
  TerminalSquare,
  FlaskConical,
  FileDown,
  Search,
} from "lucide-react";
import { NAV_ITEMS, OWNER } from "@/lib/data";
import { scrollToId, scrollToTop } from "@/lib/scroll";

const ICONS: Record<string, typeof Home> = {
  home: Home,
  universe: Orbit,
  about: User,
  skills: Cpu,
  projects: FolderGit2,
  journey: Map,
  contact: Mail,
};

const ACTIONS = [
  { id: "terminal", label: "Open the developer terminal", hint: "type commands", icon: TerminalSquare },
  { id: "codelab", label: "Open Code Lab playground", hint: "HTML · CSS · JS", icon: FlaskConical },
  { id: "resume", label: "Download my resume (PDF)", hint: "CV v3", icon: FileDown },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const sections = NAV_ITEMS.map((n) => ({
      kind: "section" as const,
      id: n.id,
      label: `Go to ${n.label}`,
      hint: n.label,
      icon: ICONS[n.id] ?? Home,
    }));
    const all = [...sections, ...ACTIONS.map((a) => ({ ...a, kind: "action" as const }))];
    if (!q) return all;
    return all.filter((r) => r.label.toLowerCase().includes(q) || r.hint.toLowerCase().includes(q));
  }, [query]);

  function run(item: { kind: string; id: string }) {
    setOpen(false);
    setQuery("");
    if (item.kind === "section") {
      if (item.id === "home") scrollToTop();
      else scrollToId(item.id);
      return;
    }
    if (item.id === "terminal") scrollToId("terminal");
    else if (item.id === "codelab") scrollToId("codelab");
    else if (item.id === "resume") window.open(OWNER.resume, "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="glass hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted transition hover:border-gold/50 hover:text-ice md:flex"
        aria-label="Open command palette (Ctrl+K)"
      >
        <Search className="h-3.5 w-3.5" />
        <span>Search</span>
        <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-ice/80">
          Ctrl K
        </kbd>
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-start justify-center bg-space/70 p-4 pt-[14vh] backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="glass w-full max-w-lg overflow-hidden rounded-2xl bg-navy/90 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-label="Command palette"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
                <Search className="h-4 w-4 text-gold" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && results[0]) run(results[0]);
                  }}
                  placeholder="Type a section or action…"
                  className="w-full bg-transparent text-sm text-ice outline-none placeholder:text-muted"
                  aria-label="Search sections and actions"
                />
                <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-muted">
                  ESC
                </kbd>
              </div>
              <ul className="max-h-80 overflow-y-auto p-2">
                {results.length === 0 ? (
                  <li className="px-3 py-4 text-sm text-muted">No matches — try “skills” or “contact”.</li>
                ) : (
                  results.map((r) => {
                    const Icon = r.icon;
                    return (
                      <li key={r.id}>
                        <button
                          type="button"
                          onClick={() => run(r)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-ice transition hover:bg-white/5"
                        >
                          <Icon className="h-4 w-4 text-gold" />
                          <span className="flex-1">{r.label}</span>
                          <span className="font-mono text-[11px] text-muted">{r.hint}</span>
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
