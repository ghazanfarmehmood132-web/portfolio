"use client";

import { useEffect, useState, type ComponentType, type CSSProperties } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Mail, Share2, X } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/BrandIcons";
import { LINKS, OWNER } from "@/lib/data";
import { Magnetic } from "@/components/effects";

type Social = {
  name: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  tilt: string;
  delay: string;
  offset: string; // horizontal stagger for the artistic composition
  external?: boolean;
};

const LEFT_SOCIALS: Social[] = [
  { name: "Instagram", href: LINKS.instagram, icon: InstagramIcon, tilt: "-20deg", delay: "0s", offset: "ml-0", external: true },
  { name: "Facebook", href: LINKS.facebook, icon: FacebookIcon, tilt: "15deg", delay: "0.9s", offset: "ml-5", external: true },
  { name: "YouTube", href: LINKS.youtube, icon: YoutubeIcon, tilt: "-12deg", delay: "1.7s", offset: "ml-1", external: true },
];

const RIGHT_SOCIALS: Social[] = [
  { name: "LinkedIn", href: LINKS.linkedin, icon: LinkedinIcon, tilt: "22deg", delay: "0.4s", offset: "mr-0", external: true },
  { name: "Email", href: LINKS.email, icon: Mail, tilt: "-18deg", delay: "1.3s", offset: "mr-5" },
  { name: "GitHub", href: LINKS.github, icon: GithubIcon, tilt: "12deg", delay: "2.1s", offset: "mr-1", external: true },
];

function OrbitButton({ social, side }: { social: Social; side: "left" | "right" }) {
  const Icon = social.icon;
  return (
    <div
      className={`orbit-btn ${social.offset}`}
      style={{ "--tilt": social.tilt, "--delay": social.delay } as CSSProperties}
    >
      <Magnetic strength={0.5}>
        <a
          href={social.href}
          {...(social.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          aria-label={`${social.name} — ${OWNER.name}`}
          className="group relative flex h-11 w-11 items-center justify-center rounded-2xl border border-gold/50 bg-navy/60 text-ice shadow-[0_0_18px_rgba(52,120,246,0.25)] backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-gold hover:bg-navy/80 hover:text-gold-soft hover:shadow-[0_0_28px_rgba(212,175,55,0.5),0_0_48px_rgba(52,120,246,0.4)] xl:h-12 xl:w-12"
        >
          <Icon className="h-5 w-5" />
          {/* tooltip */}
          <span
            className={`pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-gold/40 bg-navy/95 px-3 py-1.5 font-mono text-[11px] tracking-wider text-gold-soft opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 ${
              side === "left"
                ? "left-full ml-3 group-hover:ml-4"
                : "right-full mr-3 group-hover:mr-4"
            }`}
          >
            {social.name}
          </span>
        </a>
      </Magnetic>
    </div>
  );
}

export default function SocialOrbit() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const { scrollYProgress } = useScroll();
  const scrollShift = useSpring(useTransform(scrollYProgress, [0, 1], [0, 26]), {
    stiffness: 60,
    damping: 20,
  });
  const scrollShiftDown = useSpring(useTransform(scrollYProgress, [0, 1], [0, -26]), {
    stiffness: 60,
    damping: 20,
  });

  const px = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 90, damping: 18 });
  const py = useSpring(useTransform(my, [0, 1], [-7, 7]), { stiffness: 90, damping: 18 });
  const pxInv = useSpring(useTransform(mx, [0, 1], [9, -9]), { stiffness: 90, damping: 18 });
  const pyInv = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 90, damping: 18 });

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(rm.matches);
    if (rm.matches) return;
    const onMove = (e: globalThis.MouseEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const [dockOpen, setDockOpen] = useState(false);
  const ALL = [...LEFT_SOCIALS, ...RIGHT_SOCIALS];

  return (
    <>
      {/* ---- Desktop / large tablet: fixed tilted orbit on both edges ---- */}
      <div className="pointer-events-none fixed left-3 top-[30%] z-[70] hidden lg:block" aria-label="Social links — left">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 1.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={reducedMotion ? undefined : { x: px, y: py }} className="pointer-events-auto flex flex-col gap-5">
            {LEFT_SOCIALS.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 + i * 0.15, type: "spring", stiffness: 200, damping: 16 }}
              >
                <OrbitButton social={s} side="left" />
              </motion.div>
            ))}
            <motion.div style={reducedMotion ? undefined : { y: scrollShift }} aria-hidden className="mx-auto mt-2 h-16 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      <div className="pointer-events-none fixed right-3 top-[34%] z-[70] hidden lg:block" aria-label="Social links — right">
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div style={reducedMotion ? undefined : { x: pxInv, y: pyInv }} className="pointer-events-auto flex flex-col gap-5">
            {RIGHT_SOCIALS.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.15 + i * 0.15, type: "spring", stiffness: 200, damping: 16 }}
              >
                <OrbitButton social={s} side="right" />
              </motion.div>
            ))}
            <motion.div style={reducedMotion ? undefined : { y: scrollShiftDown }} aria-hidden className="mx-auto mt-2 h-16 w-px bg-gradient-to-b from-blue/60 to-transparent" />
          </motion.div>
        </motion.div>
      </div>

      {/* ---- Mobile / small tablet: compact expandable floating dock ---- */}
      <div className="fixed bottom-5 right-5 z-[85] flex items-end gap-3 lg:hidden">
        <motion.div
          initial={false}
          animate={{ width: dockOpen ? "auto" : 0, opacity: dockOpen ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex items-center gap-2 overflow-hidden"
        >
          {ALL.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.a
                key={s.name}
                href={s.href}
                {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={s.name}
                initial={{ opacity: 0, scale: 0.5, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: dockOpen ? i * 0.05 : 0 }}
                style={{ rotate: s.tilt }}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/50 bg-navy/85 text-ice shadow-[0_0_16px_rgba(52,120,246,0.3)] backdrop-blur-md"
              >
                <Icon className="h-5 w-5" />
              </motion.a>
            );
          })}
        </motion.div>
        <button
          type="button"
          onClick={() => setDockOpen((v) => !v)}
          aria-label={dockOpen ? "Close social links" : "Open social links"}
          aria-expanded={dockOpen}
          className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-gold p-3.5 text-space shadow-[0_0_24px_rgba(212,175,55,0.45)]"
        >
          {dockOpen ? <X className="h-5 w-5" /> : <Share2 className="h-5 w-5" />}
        </button>
      </div>
    </>
  );
}
