"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Cpu, Database, Wrench } from "lucide-react";
import { SKILLS, type SkillCategory } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/effects";

const CATEGORIES: { id: SkillCategory | "All"; label: string; icon: typeof Code2 }[] = [
  { id: "All", label: "All Skills", icon: Cpu },
  { id: "Frontend", label: "Frontend", icon: Code2 },
  { id: "Backend", label: "Backend", icon: Wrench },
  { id: "Database", label: "Database", icon: Database },
  { id: "Tools & More", label: "Tools & More", icon: Cpu },
];

const LEVEL_STYLE: Record<string, string> = {
  Confident: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  Building: "border-blue/40 bg-blue/10 text-blue-soft",
  Learning: "border-gold/40 bg-gold/10 text-gold-soft",
};

export default function Skills() {
  const [filter, setFilter] = useState<SkillCategory | "All">("All");
  const [active, setActive] = useState<string | null>(null);

  const visible = useMemo(
    () => (filter === "All" ? SKILLS : SKILLS.filter((s) => s.category === filter)),
    [filter]
  );
  const activeSkill = SKILLS.find((s) => s.name === active) ?? null;

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Skills">
      <div aria-hidden className="absolute right-0 top-24 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills Planet"
          title={
            <>
              MY TECHNOLOGY <span className="gold-text">CONSTELLATION</span>
            </>
          }
          sub="An honest map of what I can build with today. No inflated percentages — just real tools, used in real projects."
        />

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5" role="group" aria-label="Filter skills by category">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
                className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  filter === c.id
                    ? "border-gold bg-gold text-space"
                    : "glass text-ice hover:border-gold/50"
                }`}
              >
                <c.icon className="h-4 w-4" />
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((skill, i) => (
              <motion.button
                layout
                key={skill.name}
                type="button"
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                whileHover={{ y: -6 }}
                onMouseEnter={() => setActive(skill.name)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(skill.name)}
                onBlur={() => setActive(null)}
                onClick={() => setActive(active === skill.name ? null : skill.name)}
                aria-expanded={active === skill.name}
                className={`glass group relative overflow-hidden rounded-3xl p-6 text-left transition-colors ${
                  active === skill.name ? "border-gold/60" : ""
                }`}
              >
                <div
                  aria-hidden
                  className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue/20 blur-2xl transition-opacity group-hover:opacity-100"
                />
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-xs tracking-[0.25em] text-gold uppercase">{skill.category}</span>
                  <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${LEVEL_STYLE[skill.level]}`}>
                    {skill.level}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-ice">{skill.name}</h3>
                <p className="mt-1 text-sm text-muted">{skill.short}</p>
                <AnimatePresence>
                  {active === skill.name ? (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden text-sm leading-relaxed text-ice/85"
                    >
                      <span className="mt-3 block border-t border-white/10 pt-3">{skill.detail}</span>
                    </motion.p>
                  ) : null}
                </AnimatePresence>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-muted">
            Hover or tap any skill to read what I actually do with it. I&apos;m learning every day —
            the constellation keeps growing. Next on my list: deeper JavaScript and modern frontend
            frameworks.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
