"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Universe from "@/components/Universe";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Terminal from "@/components/Terminal";
import CodeLab from "@/components/CodeLab";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SocialOrbit from "@/components/SocialOrbit";
import { CustomCursor } from "@/components/effects";

const EASTER_EGG = "ghazanfardev";

export default function Home() {
  const [ready, setReady] = useState(false);
  const [egg, setEgg] = useState(false);

  // Hidden easter egg: type "ghazanfardev" anywhere on the page.
  useEffect(() => {
    let buffer = "";
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-EASTER_EGG.length);
      if (buffer === EASTER_EGG) {
        setEgg(true);
        setTimeout(() => setEgg(false), 4200);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative min-h-screen text-ice">
      {/* Site-wide fixed background: the photo stays in place behind every
          section while scrolling, instead of being clipped to the hero.
          The dark overlay keeps text and cards readable over it. */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_20%] opacity-60"
        />
        <div className="absolute inset-0 bg-navy/25" />
        <div className="absolute inset-0 bg-space/45" />
      </div>

      <Loader onDone={() => setReady(true)} />
      <CustomCursor />
      <Navbar />
      <SocialOrbit />

      <main className="relative z-10">
        <Hero ready={ready} />
        <Universe />
        <About />
        <Skills />
        <Projects />
        <Terminal />
        <CodeLab />
        <Journey />
        <Contact />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <AnimatePresence>
        {egg ? (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 z-[96] -translate-x-1/2 rounded-full border border-gold/60 bg-navy/95 px-5 py-3 text-center shadow-2xl shadow-gold/20"
            role="status"
          >
            <span className="font-display text-sm font-bold text-gold-soft">
              🚀 You found it! “Learn. Build. Create. Every Day.”
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
