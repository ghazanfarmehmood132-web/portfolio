"use client";

import { motion } from "framer-motion";
import { BookOpen, Heart, Lightbulb, Rocket, Target } from "lucide-react";
import { OWNER } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/effects";

const VALUES = [
  {
    icon: BookOpen,
    title: "Always Learning",
    text: "Web development moves fast. I learn every day — a new concept, a cleaner pattern, a better way to build.",
  },
  {
    icon: Heart,
    title: "Built with Passion",
    text: "I genuinely enjoy turning an idea into a working website. Every project, even a small one, gets my full attention.",
  },
  {
    icon: Lightbulb,
    title: "Problem Solver",
    text: "A bug is a puzzle, not a wall. I keep breaking it down until the solution shows up.",
  },
  {
    icon: Target,
    title: "Real-World Focus",
    text: "Pretty is not enough — a website must work: fast, responsive, and easy for real people to use.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="About me">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Planet"
          title={
            <>
              THE DEVELOPER <span className="gold-text">BEHIND GHAZANFAR DEV</span>
            </>
          }
          sub="A fresher from Karachi who fell in love with building for the web — and is now looking for the team where he can grow."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div className="space-y-5 text-base leading-relaxed text-ice/85 sm:text-lg">
              <p>
                Hi — I&apos;m <strong className="text-gold-soft">{OWNER.name}</strong>, a Junior
                Full-Stack Web Developer from <strong className="text-ice">Karachi, Pakistan</strong>.
                My journey started with a simple question: <em>how do websites actually work?</em>{" "}
                That curiosity turned into late nights of learning — first HTML and CSS, then
                JavaScript, then PHP, Laravel and MySQL.
              </p>
              <p>
                I&apos;m currently pursuing my <strong className="text-ice">Diploma in Web
                Development at Aptech (Nov 2025 – Nov 2028)</strong>, where I&apos;m also building
                real backend systems — including the database and backend of our team&apos;s salon
                management eProject in pure PHP, Laravel and MySQL.
              </p>
              <p>
                My first complete project is <strong className="text-gold-soft">TASHA Kitchen</strong> —
                a kitchen-appliances e-commerce website with 200+ products that I designed and built
                entirely on my own. It taught me more than any tutorial: real pages, real products,
                real problems to solve.
              </p>
              <p className="text-muted">
                My philosophy is simple: learn by building, keep the code clean, and never stop.
                Right now I&apos;m looking for my first internship or junior developer role — a place
                where I can contribute, learn from experienced developers, and grow into a
                professional the team can rely on.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {["Karachi, Pakistan", "Aptech Diploma · 2025–2028", "Open to Internships", "Open to Freelance"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 font-mono text-xs text-ice/85"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.08} className={i % 2 === 1 ? "sm:translate-y-6" : ""}>
                <motion.div
                  whileHover={{ y: -6, rotate: i % 2 === 0 ? -0.6 : 0.6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="glass h-full rounded-3xl p-6"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10">
                    <v.icon className="h-5 w-5 text-gold" />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-ice">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
                </motion.div>
              </Reveal>
            ))}
            <Reveal delay={0.32} className="sm:translate-y-6">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-gold/50 bg-gradient-to-br from-gold/15 via-navy to-navy p-6">
                <Rocket className="h-6 w-6 text-gold" />
                <div>
                  <p className="font-display text-lg font-bold leading-snug text-ice">
                    “Learn. Build. Create. Every Day.”
                  </p>
                  <p className="mt-2 font-mono text-[11px] tracking-wider text-muted">
                    — THE GHAZANFAR DEV PROMISE
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
