"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, OWNER } from "@/lib/data";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import CommandPalette from "@/components/CommandPalette";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    for (const item of NAV_ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  function go(id: string) {
    setOpen(false);
    if (id === "home") scrollToTop();
    else scrollToId(id);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-[80]">
      {/* section progress */}
      <motion.div
        className="h-[2px] origin-left bg-gradient-to-r from-gold via-gold-soft to-blue"
        style={{ scaleX: progress }}
        aria-hidden
      />
      <div className="mx-auto max-w-7xl px-3 sm:px-6">
        <nav
          className={`mt-3 flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all sm:px-4 ${
            (scrolled || open) ? "glass bg-navy/85 shadow-2xl shadow-black/50 backdrop-blur-xl" : "border border-transparent bg-transparent"
          }`}
          aria-label="Main navigation"
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="flex items-center gap-2.5"
            aria-label="Ghazanfar Dev — back to top"
          >
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-gold/60 bg-navy">
              <img src="/logo-gd.png" alt="Ghazanfar Dev logo" className="h-10 w-10 object-cover" />
            </span>
            <span className="text-left leading-none">
              <span className="block font-display text-sm font-bold tracking-[0.18em] text-ice">
                GHAZANFAR<span className="text-gold">DEV</span>
              </span>
              <span className="mt-1 block font-mono text-[10px] tracking-wider text-muted">
                {OWNER.name}
              </span>
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  aria-current={active === item.id ? "true" : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition ${
                    active === item.id ? "text-gold" : "text-ice/75 hover:text-ice"
                  }`}
                >
                  {item.label}
                  {active === item.id ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-gold/40 bg-gold/10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  ) : null}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <CommandPalette />
            <a
              href={OWNER.resume}
              download
              className="hidden rounded-full bg-gold px-4 py-2 text-sm font-bold text-space transition hover:bg-gold-soft sm:block"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="glass rounded-xl p-2 text-ice lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="glass mt-2 rounded-2xl bg-navy/70 p-2 backdrop-blur-2xl lg:hidden"
            >
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => go(item.id)}
                      className={`w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition hover:bg-white/5 ${
                        active === item.id ? "text-gold" : "text-ice"
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
