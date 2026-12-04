"use client";

/**
 * CONTACT FORM — BACKEND SETUP (read before going live)
 * ------------------------------------------------------
 * There is NO backend connected right now, so this form cannot deliver
 * messages by itself. It uses a mailto: fallback: on submit it opens the
 * visitor's own email app addressed to ghazanfarmehmood131@gmail.com with
 * the message pre-filled. The visitor must press Send there.
 *
 * To receive messages directly (recommended), connect one of these:
 *   1. Formspree (easiest): create a form at formspree.io, then replace
 *      the mailto submit below with:
 *        await fetch("https://formspree.io/f/YOUR_FORM_ID", {
 *          method: "POST",
 *          headers: { "Content-Type": "application/json" },
 *          body: JSON.stringify({ name, email, subject, message }),
 *        });
 *   2. Resend + a Next.js Route Handler (app/api/contact/route.ts) with
 *      RESEND_API_KEY in .env.local — never commit the key.
 * Until one of those is wired up, the mailto fallback stays, and the page
 * says so honestly — no fake "message sent" is ever shown.
 */

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Mail, MessageSquare, Phone, Send } from "lucide-react";
import { LINKS, OWNER } from "@/lib/data";
import { Reveal, SectionHeading } from "@/components/effects";

type Status = "idle" | "opening" | "done";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate() {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = "Please enter a valid email address.";
    if (subject.trim().length < 3) e.subject = "Please add a short subject.";
    if (message.trim().length < 10) e.message = "Please write at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("opening");
    const body = `Hi Ghazanfar,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0A— ${encodeURIComponent(name)} (${encodeURIComponent(email)})`;
    const href = `mailto:${OWNER.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
    // Mailto fallback: opens the visitor's own email app, pre-filled.
    window.location.href = href;
    setTimeout(() => setStatus("done"), 900);
  }

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-ice outline-none transition placeholder:text-muted focus:border-gold/60 focus:bg-white/[0.07]";

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Contact">
      <div aria-hidden className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue/10 blur-[110px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact Planet"
          title={
            <>
              LET&apos;S BUILD SOMETHING <span className="gold-text">AMAZING.</span>
            </>
          }
          sub="Have a project, an internship, or just a question? My inbox is open — I usually reply within a day."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* direct channels */}
          <Reveal>
            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email", value: OWNER.email, href: LINKS.email },
                { icon: Phone, label: "Phone / WhatsApp", value: OWNER.phone, href: OWNER.whatsapp },
                { icon: MessageSquare, label: "LinkedIn", value: "ghazanfar-mehmood", href: LINKS.linkedin },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="glass group flex items-center gap-4 rounded-3xl p-5 transition hover:border-gold/50"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-gold/10">
                    <c.icon className="h-5 w-5 text-gold" />
                  </span>
                  <span>
                    <span className="block font-mono text-[11px] tracking-[0.25em] text-muted uppercase">{c.label}</span>
                    <span className="mt-0.5 block text-sm font-semibold text-ice group-hover:text-gold-soft sm:text-base">
                      {c.value}
                    </span>
                  </span>
                </a>
              ))}
              <div className="rounded-3xl border border-dashed border-white/15 p-5 text-sm leading-relaxed text-muted">
                <strong className="text-ice">Prefer a form?</strong> Fill it in — it opens your
                email app with everything pre-filled. No backend is connected yet, so nothing is
                sent silently; you press Send yourself. (Setup guide: see the comment at the top of{" "}
                <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-xs text-ice">components/Contact.tsx</code>{" "}
                or the project README.)
              </div>
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={onSubmit}
              noValidate
              className="glass rounded-[2rem] p-6 sm:p-8"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-ice">
                    Name
                  </label>
                  <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
                  {errors.name ? <p className="mt-1.5 text-xs text-red-400">{errors.name}</p> : null}
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-ice">
                    Email
                  </label>
                  <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
                  {errors.email ? <p className="mt-1.5 text-xs text-red-400">{errors.email}</p> : null}
                </div>
              </div>
              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-ice">
                  Subject
                </label>
                <input id="contact-subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Website project, internship…" className={inputCls} />
                {errors.subject ? <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p> : null}
              </div>
              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-ice">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project…"
                  rows={5}
                  className={`${inputCls} resize-y`}
                />
                {errors.message ? <p className="mt-1.5 text-xs text-red-400">{errors.message}</p> : null}
              </div>

              <button
                type="submit"
                disabled={status === "opening"}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-space transition hover:bg-gold-soft disabled:opacity-70"
              >
                {status === "opening" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Opening your email app…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>

              {status === "done" ? (
                <p className="mt-4 flex items-start gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm leading-relaxed text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  Your email app should now be open with the message ready — press Send there to
                  deliver it. (No backend is connected yet, so nothing was sent automatically.)
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
