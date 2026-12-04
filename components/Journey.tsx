"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { JOURNEY } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/effects";

export default function Journey() {
  const lineRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (lineRef.current) lineRef.current.style.transform = "scaleY(1)";
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
      gsap.utils.toArray<HTMLElement>("[data-journey-item]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="My development journey">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Journey Planet"
          title={
            <>
              HOW I GOT <span className="gold-text">HERE</span>
            </>
          }
          sub="No shortcuts, no overnight success — just steady steps, one technology at a time."
        />

        <div ref={listRef} className="relative mt-16">
          {/* track + progress line */}
          <div aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-white/10 sm:left-1/2" />
          <div
            ref={lineRef}
            aria-hidden
            className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-gold via-gold-soft to-blue sm:left-1/2"
          />

          <ol className="space-y-10 sm:space-y-14">
            {JOURNEY.map((step, i) => {
              const left = i % 2 === 0;
              return (
                <li key={step.title} data-journey-item className="relative pl-14 sm:pl-0">
                  <span
                    aria-hidden
                    className="absolute left-[7px] top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-gold bg-space sm:left-1/2 sm:-translate-x-1/2"
                  >
                    <span className="h-2 w-2 rounded-full bg-gold" />
                  </span>
                  <div className={`sm:w-[calc(50%-2.5rem)] ${left ? "sm:mr-auto sm:text-right" : "sm:ml-auto"}`}>
                    <div className="glass rounded-3xl p-6">
                      <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.3em] text-gold uppercase sm:justify-start">
                        <MapPin className="h-3.5 w-3.5" />
                        Step {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold text-ice">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-14 text-center font-mono text-xs tracking-[0.25em] text-muted">
            THE JOURNEY CONTINUES — NEXT STOP: MY FIRST DEVELOPER ROLE
          </p>
        </Reveal>
      </div>
    </section>
  );
}
