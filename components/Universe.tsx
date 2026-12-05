"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { MousePointerClick, Orbit } from "lucide-react";
import { PLANETS } from "@/lib/data";
import { scrollToId } from "@/lib/scroll";
import { Reveal, SectionHeading } from "@/components/effects";

const UniverseCanvas = dynamic(() => import("@/components/UniverseCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center sm:h-[520px]">
      <div className="flex flex-col items-center gap-3 text-muted">
        <Orbit className="h-8 w-8 animate-spin text-gold [animation-duration:3s]" />
        <p className="font-mono text-xs tracking-widest">LOADING UNIVERSE…</p>
      </div>
    </div>
  ),
});

function useDesktop3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setOk(mq.matches && !rm.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ok;
}

export default function Universe() {
  const desktop3D = useDesktop3D();
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);

  const activePlanet = PLANETS.find((p) => p.id === activeId) ?? null;
  const hoveredPlanet = PLANETS.find((p) => p.label === hovered) ?? null;
  const shown = hoveredPlanet ?? activePlanet;

  function go(id: string) {
    setActiveId(id);
    scrollToId(id);
  }

  return (
    <section id="universe" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Explore my digital universe">
      <div aria-hidden className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-blue/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Signature Experience"
          title={
            <>
              EXPLORE MY <span className="gold-text">DIGITAL UNIVERSE</span>
            </>
          }
          sub="Five planets, one journey. Pick a planet to jump straight to that part of my world — or keep scrolling, the old-fashioned way."
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="glass relative overflow-hidden rounded-[2rem]">
            {desktop3D ? (
              <div className="relative h-[420px] sm:h-[520px]">
                <UniverseCanvas onHover={setHovered} onSelect={go} activeId={activeId} />
                {/* hover / selected label */}
                <div className="pointer-events-none absolute inset-x-0 top-5 flex justify-center px-4">
                  <AnimatePresence mode="wait">
                    {shown ? (
                      <motion.div
                        key={shown.id}
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="glass rounded-full px-5 py-2.5 text-center"
                      >
                        <span className="font-display text-sm font-bold text-ice">{shown.label}</span>
                        <span className="ml-2 text-xs text-muted">{shown.desc}</span>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="hint"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-space/60 px-4 py-2 font-mono text-[11px] tracking-wider text-muted"
                      >
                        <MousePointerClick className="h-3.5 w-3.5 text-gold" />
                        CLICK A PLANET TO VISIT IT
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.3em] text-muted/70">
                  GHAZANFAR DEV CORE · DRAG-FREE ORBIT
                </p>
              </div>
            ) : (
              /* Lightweight 2D fallback for mobile / reduced motion */
              <div className="relative flex h-[420px] items-center justify-center overflow-hidden sm:h-[480px]">
                <div aria-hidden className="absolute h-28 w-28 rounded-full bg-gold shadow-[0_0_60px_rgba(212,175,55,0.5)]" />
                <div aria-hidden className="absolute h-28 w-28 rounded-full border border-gold/30" />
                <img src="/logo-gd.png" alt="Ghazanfar Dev logo" className="absolute z-10 h-28 w-28 rounded-full object-cover" />
                {PLANETS.map((p, i) => {
                  const angle = p.angle;
                  const rx = 42 + i * 4;
                  const ry = 30 + i * 2.5;
                  const x = 50 + rx * Math.cos(angle);
                  const y = 50 + ry * Math.sin(angle);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => go(p.id)}
                      className="group absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                      style={{ left: `${x}%`, top: `${y}%` }}
                      aria-label={`Go to ${p.label}`}
                    >
                      <span
                        className="block h-9 w-9 rounded-full border-2 transition-transform group-hover:scale-125 group-active:scale-110"
                        style={{ backgroundColor: p.color, borderColor: "#05060a", boxShadow: `0 0 18px ${p.color}` }}
                      />
                      <span className="whitespace-nowrap rounded-full bg-space/80 px-2 py-0.5 font-mono text-[10px] text-ice">
                        {p.label}
                      </span>
                    </button>
                  );
                })}
                <div aria-hidden className="absolute h-[62%] w-[84%] rounded-[50%] border border-white/10" />
                <div aria-hidden className="absolute h-[82%] w-[94%] rounded-[50%] border border-white/5" />
              </div>
            )}
          </div>
        </Reveal>

        {/* Planet legend — always available, keyboard accessible */}
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {PLANETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => go(p.id)}
                className={`glass flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm font-medium transition hover:border-gold/60 ${
                  activeId === p.id ? "border-gold/70 text-gold" : "text-ice"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.color, boxShadow: `0 0 10px ${p.color}` }} />
                {p.label}
                <span className="hidden text-xs text-muted sm:inline">· {p.desc}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
