"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDown, Code2, Database, Download, Laptop, Rocket, Sparkles } from "lucide-react";
import { LINKS, OWNER, ROLE_LINES } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { Magnetic } from "@/components/effects";

const CHIPS = [
  { icon: Code2, label: "HTML · CSS · JS", className: "left-[-8%] top-[8%]", delay: "0s" },
  { icon: Database, label: "PHP · Laravel · MySQL", className: "right-[-6%] top-[38%]", delay: "1.2s" },
  { icon: Laptop, label: "WordPress", className: "left-[-6%] top-[45%]", delay: "2.1s" },
];

export default function Hero({ ready }: { ready: boolean }) {
  const [role, setRole] = useState(0);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const glowX = useSpring(useTransform(mx, [0, 1], [-30, 30]), { stiffness: 120, damping: 18 });
  const glowY = useSpring(useTransform(my, [0, 1], [-20, 20]), { stiffness: 120, damping: 18 });
  const photoX = useSpring(useTransform(mx, [0, 1], [10, -10]), { stiffness: 100, damping: 20 });
  const photoY = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 100, damping: 20 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setRole((r) => (r + 1) % ROLE_LINES.length), 2600);
    return () => clearInterval(t);
  }, []);

  function onMouse(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section
      id="home"
      onMouseMove={onMouse}
      className="relative overflow-hidden pb-20 pt-32 sm:pt-36 lg:pb-28 lg:pt-40"
      aria-label="Introduction"
    >
      {/* backdrop: user photo, clear but dark enough so text stays readable.
          Fixed layer clipped to the hero, so the image stays in place and
          does not move up while scrolling. */}
      <div aria-hidden className="absolute inset-0 [clip-path:inset(0)]">
        <div className="fixed inset-0">
          <Image
            src="/hero-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_20%] opacity-60"
          />
          <div className="absolute inset-0 bg-navy/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-space/40 via-space/55 to-space" />
        </div>
      </div>
      <div className="grid-bg absolute inset-0" aria-hidden />
      <motion.div
        aria-hidden
        style={{ x: glowX, y: glowY }}
        className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue/20 blur-[120px]"
      />
      <div aria-hidden className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-gold/15 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* Left: copy */}
        <motion.div variants={container} initial="hidden" animate={ready ? "show" : "hidden"}>
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-mono text-xs text-gold-soft"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {OWNER.brand} · {OWNER.title} · {OWNER.location}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-ice sm:text-6xl lg:text-[4.4rem]"
          >
            BUILDING THE
            <br />
            <span className="gold-text">DIGITAL FUTURE.</span>
          </motion.h1>

          <motion.div variants={item} className="mt-5 flex h-8 items-center gap-2 font-mono text-base text-blue-soft sm:text-lg">
            <span className="text-gold">&lt;/&gt;</span>
            <AnimatePresence mode="popLayout">
              <motion.span
                key={role}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                {ROLE_LINES[role]}
              </motion.span>
            </AnimatePresence>
            <span className="animate-blink inline-block h-5 w-[2px] bg-gold" aria-hidden />
          </motion.div>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {OWNER.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId("universe")}
                className="group flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-space shadow-lg shadow-gold/25 transition hover:bg-gold-soft"
              >
                <Rocket className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                Explore My Universe
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={OWNER.resume}
                download
                className="glass flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-ice transition hover:border-gold/60 hover:text-gold-soft"
              >
                <Download className="h-4 w-4" />
                Download My Resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
            {[
              ["200+", "Products built in TASHA Kitchen"],
              ["9", "Technologies in my stack"],
              ["∞", "Curiosity to keep learning"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="font-display text-2xl font-extrabold text-gold">{num}</p>
                <p className="mt-0.5 max-w-[10rem] text-xs leading-snug text-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right: real photo in a futuristic workstation frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div style={{ x: photoX, y: photoY }} className="relative">
            {/* rotating dashed ring */}
            <div
              aria-hidden
              className="absolute -inset-4 rounded-[2.2rem] border border-dashed border-gold/40 [animation:dashSpin_40s_linear_infinite]"
            />
            <div className="blue-glow relative overflow-hidden rounded-[2rem] border border-gold/50 bg-navy">
              <Image
                src={OWNER.photo}
                alt="Ghazanfar Mehmood — web developer, working on his laptop"
                width={1254}
                height={1254}
                priority
                className="aspect-square w-full object-cover object-top"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-space/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 pb-28">
                <div>
                  <p className="font-display text-lg font-bold leading-tight text-ice">{OWNER.name}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-wider text-gold-soft">
                    {OWNER.title} · {OWNER.location}
                  </p>
                </div>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  OPEN TO WORK
                </span>
              </div>
            </div>

            {/* floating tech chips */}
            {CHIPS.map((chip) => (
              <div
                key={chip.label}
                style={{ animationDelay: chip.delay }}
                className={`glass animate-float-slow absolute ${chip.className} hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold text-ice shadow-xl shadow-black/40 sm:flex`}
              >
                <chip.icon className="h-4 w-4 text-gold" />
                {chip.label}
              </div>
            ))}

            {/* code snippet card */}
            <div className="glass absolute -bottom-6 left-1/2 w-[92%] -translate-x-1/2 rounded-2xl p-3.5 font-mono text-[11px] leading-relaxed text-ice/85 shadow-2xl shadow-black/50 sm:text-xs">
              <p>
                <span className="text-blue-soft">const</span> <span className="text-gold-soft">developer</span> = {"{"}
              </p>
              <p className="pl-4">
                name: <span className="text-emerald-300">&quot;Ghazanfar Mehmood&quot;</span>,
              </p>
              <p className="pl-4">
                stack: [<span className="text-emerald-300">&quot;PHP&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;Laravel&quot;</span>,{" "}
                <span className="text-emerald-300">&quot;MySQL&quot;</span>],
              </p>
              <p className="pl-4">
                hireable: <span className="text-gold">true</span>
              </p>
              <p>{"};"}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative mx-auto mt-20 flex justify-center lg:mt-24">
        <button
          type="button"
          onClick={() => scrollToId("universe")}
          className="group flex flex-col items-center gap-2 text-muted transition hover:text-gold"
          aria-label="Scroll to explore the universe"
        >
          <span className="font-mono text-[11px] tracking-[0.3em]">SCROLL TO EXPLORE</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </button>
      </div>

      {/* marquee strip */}
      <div className="relative mt-14 overflow-hidden border-y border-white/5 py-3" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-mono text-xs tracking-[0.25em] text-muted">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} className="flex gap-10">
              {["HTML5", "CSS3", "BOOTSTRAP", "JAVASCRIPT", "PHP", "LARAVEL", "MYSQL", "WORDPRESS", "RESPONSIVE DESIGN", "GIT & GITHUB"].map(
                (t) => (
                  <span key={t} className="flex items-center gap-10">
                    {t} <span className="text-gold">✦</span>
                  </span>
                )
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
