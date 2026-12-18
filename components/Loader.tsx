"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OWNER } from "@/lib/data";

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(100);
      const t = setTimeout(() => {
        setGone(true);
        onDone();
      }, 250);
      return () => clearTimeout(t);
    }
    const start = performance.now();
    const DURATION = 1700;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setGone(true);
          onDone();
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {!gone ? (
        <motion.div
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-space"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          role="status"
          aria-label="Loading Ghazanfar Dev portfolio"
        >
          <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url(/photo.jpg)" }} aria-hidden />
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <img src="/photo.jpg" alt="Ghazanfar Mehmood" className="h-44 w-44 rounded-3xl border-2 border-gold object-cover" />
          </motion.div>
                    <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 font-mono text-[11px] tracking-widest text-muted"
          >
            INITIALIZING UNIVERSE…
          </motion.p>
          <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-gold to-blue transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 font-mono text-xs text-muted">{progress}%</p>
          <p className="mt-10 font-mono text-[11px] text-muted/70">{OWNER.name} · {OWNER.location}</p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
