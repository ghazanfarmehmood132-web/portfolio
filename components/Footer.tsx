"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "@/components/BrandIcons";
import { LINKS, NAV_ITEMS, OWNER } from "@/lib/data";
import { scrollToId, scrollToTop } from "@/lib/scroll";

const SOCIALS = [
  { name: "LinkedIn", href: LINKS.linkedin, icon: LinkedinIcon },
  { name: "Instagram", href: LINKS.instagram, icon: InstagramIcon },
  { name: "GitHub", href: LINKS.github, icon: GithubIcon },
  { name: "YouTube", href: LINKS.youtube, icon: YoutubeIcon },
  { name: "Email", href: LINKS.email, icon: Mail },
];

export default function Footer() {
  // Year is read in an effect so prerendering stays deterministic (Next 16
  // flags `new Date()` evaluated during prerender in Client Components).
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-[0.18em] text-ice">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-gold/60 bg-navy">
                <img src="/logo-gd.png" alt="Ghazanfar Dev logo" className="h-10 w-10 object-cover" />
              </span>
              GHAZANFAR<span className="text-gold">DEV</span>
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              {OWNER.name} — {OWNER.title} from {OWNER.location}. Learn. Build. Create. Every Day.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {NAV_ITEMS.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => (n.id === "home" ? scrollToTop() : scrollToId(n.id))}
                    className="text-sm text-muted transition hover:text-gold-soft"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={s.name}
                className="glass flex h-10 w-10 items-center justify-center rounded-xl text-ice transition hover:border-gold/60 hover:text-gold-soft"
              >
                <s.icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted sm:flex-row">
          <p>© {year} {OWNER.name} · {OWNER.brand}. Built with Next.js, React & Three.js.</p>
          <p className="font-mono">
            <span className="text-gold">&lt;/&gt;</span> with passion in Karachi
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 transition hover:border-gold/50 hover:text-gold-soft"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
