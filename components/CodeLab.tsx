"use client";

import { useMemo, useState } from "react";
import { Play, RotateCcw, FlaskConical } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/effects";

const SAMPLE = {
  html: `<div class="card">
  <span class="badge">Ghazanfar Dev</span>
  <h1>Hello, Universe!</h1>
  <p>Change this text, press Run, and watch it update live.</p>
  <button id="btn">Click me</button>
  <p id="count"></p>
</div>`,
  css: `body {
  font-family: system-ui, sans-serif;
  background: #0b1020;
  display: grid;
  place-items: center;
  min-height: 100vh;
  margin: 0;
}
.card {
  background: #101736;
  color: #f5f7ff;
  border: 1px solid #d4af37;
  border-radius: 20px;
  padding: 28px;
  max-width: 420px;
  text-align: center;
  box-shadow: 0 0 40px rgba(52, 120, 246, .25);
}
.badge {
  background: #d4af37;
  color: #05060a;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .15em;
  padding: 4px 10px;
  border-radius: 999px;
}
h1 { margin: 14px 0 6px; }
p { color: #9299ab; }
button {
  background: #d4af37;
  border: none;
  padding: 10px 22px;
  border-radius: 999px;
  font-weight: 700;
  cursor: pointer;
}
#count { color: #6ea8ff; min-height: 1.2em; }`,
  js: `let clicks = 0;
const btn = document.getElementById('btn');
const count = document.getElementById('count');
btn.addEventListener('click', () => {
  clicks++;
  count.textContent = 'You clicked ' + clicks + ' time' + (clicks === 1 ? '' : 's') + '!';
});`,
};

type Tab = "html" | "css" | "js";
const TABS: { id: Tab; label: string; color: string }[] = [
  { id: "html", label: "HTML", color: "text-orange-300" },
  { id: "css", label: "CSS", color: "text-blue-soft" },
  { id: "js", label: "JavaScript", color: "text-yellow-300" },
];

export default function CodeLab() {
  const [code, setCode] = useState(SAMPLE);
  const [tab, setTab] = useState<Tab>("html");
  const [srcDoc, setSrcDoc] = useState("");
  const [ran, setRan] = useState(false);

  const doc = useMemo(
    () =>
      `<!DOCTYPE html><html><head><style>${code.css}</style></head><body>${code.html}<script>${code.js}<\/script></body></html>`,
    [code]
  );

  function run() {
    setSrcDoc(doc);
    setRan(true);
  }
  function reset() {
    setCode(SAMPLE);
    setSrcDoc("");
    setRan(false);
  }

  return (
    <section id="codelab" className="relative scroll-mt-24 py-24 sm:py-32" aria-label="Code Lab — live playground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Code Lab"
          title={
            <>
              TRY IT <span className="gold-text">LIVE</span>
            </>
          }
          sub="A tiny playground, right inside my portfolio. Edit the HTML, CSS or JavaScript, press Run, and see your changes instantly — safely sandboxed."
        />

        <Reveal delay={0.1} className="mt-12">
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#070a14] shadow-2xl shadow-black/60">
            <div className="flex flex-wrap items-center gap-2 border-b border-white/10 px-4 py-3">
              <FlaskConical className="h-4 w-4 text-gold" />
              <span className="mr-2 font-mono text-xs text-muted">code-lab</span>
              <div className="flex gap-1" role="tablist" aria-label="Code editor tabs">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition ${
                      tab === t.id ? "bg-white/10 text-ice" : "text-muted hover:text-ice"
                    } ${t.color}`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <div className="ml-auto flex gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-ice transition hover:border-white/30"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={run}
                  className="flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-space transition hover:bg-gold-soft"
                >
                  <Play className="h-3.5 w-3.5" />
                  Run
                </button>
              </div>
            </div>

            <div className="grid lg:grid-cols-2">
              <label className="sr-only" htmlFor="codelab-editor">
                Code editor — {tab}
              </label>
              <textarea
                id="codelab-editor"
                value={code[tab]}
                onChange={(e) => setCode((c) => ({ ...c, [tab]: e.target.value }))}
                spellCheck={false}
                className="h-72 w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-relaxed text-ice/90 outline-none placeholder:text-muted lg:h-[420px]"
                aria-label={`${tab} code editor`}
              />
              <div className="relative min-h-[280px] border-t border-white/10 bg-white lg:min-h-[420px] lg:border-l lg:border-t-0">
                {ran ? (
                  <iframe
                    title="Live preview"
                    sandbox="allow-scripts"
                    srcDoc={srcDoc}
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={run}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-space">
                      <Play className="h-6 w-6" />
                    </span>
                    <span className="font-display text-sm font-bold text-ice">Press Run to see your code live</span>
                    <span className="max-w-xs text-xs leading-relaxed text-muted">
                      The preview runs in a sandboxed iframe — your code can&apos;t touch this page.
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
