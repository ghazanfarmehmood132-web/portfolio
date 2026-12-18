"use client";

import { useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ExternalLink, ShoppingCart } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/effects";

function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ rx: 0, ry: 0 });

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setT({ rx: -py * 7, ry: px * 9 });
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setT({ rx: 0, ry: 0 })}
      animate={{ rotateX: t.rx, rotateY: t.ry }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      style={{ transformStyle: "preserve-3d", transformPerspective: 1100 }}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Projects">
      <div aria-hidden className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-blue/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Projects Planet"
          title={
            <>
              WORK I ACTUALLY <span className="gold-text">BUILT</span>
            </>
          }
          sub="No mockups, no borrowed screenshots. These are my real projects — designed and coded by me, end to end."
        />

        {PROJECTS.map((project, i) => (
        <Reveal key={project.slug} delay={0.1} className={i === 0 ? "mt-14" : "mt-10"}>
          <TiltCard>
            <article className="glass overflow-hidden rounded-[2rem]">
              <div className="grid lg:grid-cols-2">
                <div className="relative flex items-center p-4 sm:p-6">
                  <div
                    className="relative w-full overflow-hidden rounded-3xl"
                    style={{ aspectRatio: project.imageRatio }}
                  >
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                    <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-gold/50 bg-space/80 px-3 py-1.5 font-mono text-[11px] tracking-wider text-gold-soft backdrop-blur">
                      <ShoppingCart className="h-3.5 w-3.5" />
                      {project.featured ? "FEATURED PROJECT" : "PROJECT"}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <p className="font-mono text-xs tracking-[0.3em] text-blue-soft uppercase">{project.subtitle}</p>
                  <h3 className="mt-3 font-display text-3xl font-extrabold text-ice sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-6 space-y-2.5">
                    {project.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-ice/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-ice/85">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-space transition hover:bg-gold-soft"
                    >
                      <GithubIcon className="h-4 w-4" />
                      View on GitHub
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-ice transition hover:border-gold/60"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    ) : (
                      <span className="glass flex items-center gap-2 rounded-full px-5 py-2.5 text-sm text-muted">
                        Live demo — coming soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </TiltCard>
        </Reveal>
        ))}

        <Reveal delay={0.15}>
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-dashed border-white/15 p-6 text-center">
            <p className="font-mono text-xs tracking-[0.3em] text-gold uppercase">More on the way</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              New projects land here as I build them — including my Aptech eProject backend
              (Elegance Salon, PHP / Laravel / MySQL). No placeholders, no fake work: only things
              I have really made.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
