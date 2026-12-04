import React, { useState } from "react";
import { Download, ExternalLink } from "lucide-react";

export const RESEARCH_BASE = `${import.meta.env.BASE_URL}research/battery-rul/`;

const btn =
  "px-3 py-1.5 rounded-xl border border-zinc-700 inline-flex items-center gap-2 text-sm hover:bg-zinc-800";

const Header = ({ p }) => (
  <header className="space-y-3">
    <p className="text-sm uppercase tracking-wider text-zinc-400">
      Independent research with Dr. Chao Hu · UConn ME 3296
    </p>
    <h1 className="text-3xl font-bold tracking-tight">{p.title}</h1>
    <p className="text-zinc-300 max-w-3xl">{p.summary || p.description}</p>
    {p.tags && (
      <div className="flex flex-wrap gap-2 pt-1">
        {p.tags.map((t) => (
          <span key={t} className="px-2.5 py-0.5 rounded-lg border border-zinc-700 text-xs text-zinc-300">
            {t}
          </span>
        ))}
      </div>
    )}
  </header>
);

const Highlights = ({ items }) =>
  items?.length ? (
    <ul className="grid md:grid-cols-3 gap-4">
      {items.map((h) => (
        <li key={h} className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 text-sm text-zinc-300">
          {h}
        </li>
      ))}
    </ul>
  ) : null;

export function NotebookPage({ p }) {
  const html = `${RESEARCH_BASE}notebooks/${p.notebook}.html`;
  return (
    <div className="space-y-8">
      <Header p={p} />
      <Highlights items={p.highlights} />
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl font-semibold">Notebook</h2>
          <div className="flex gap-2">
            <a href={html} target="_blank" rel="noreferrer" className={btn}>
              <ExternalLink className="h-4 w-4" /> Open full page
            </a>
            <a href={`${RESEARCH_BASE}notebooks/${p.notebook}.ipynb`} download className={btn}>
              <Download className="h-4 w-4" /> .ipynb
            </a>
          </div>
        </div>
        <iframe
          src={html}
          title={p.title}
          className="w-full h-[80vh] rounded-2xl border border-zinc-800 bg-white"
        />
      </div>
      <a href="#/" className="px-3 py-1.5 rounded-xl border border-zinc-700 inline-flex items-center">← Back</a>
    </div>
  );
}

export function SlidesPage({ p }) {
  const [n, setN] = useState(1);
  const total = p.slideCount;
  return (
    <div className="space-y-8">
      <Header p={p} />
      <div className="space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl font-semibold">Slides</h2>
          <a href={`${RESEARCH_BASE}slides/research-update.pdf`} target="_blank" rel="noreferrer" className={btn}>
            <ExternalLink className="h-4 w-4" /> Open PDF
          </a>
        </div>
        <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-black">
          <img
            src={`${RESEARCH_BASE}slides/slide-${String(n).padStart(2, "0")}.jpg`}
            alt={`Slide ${n}`}
            className="w-full aspect-video object-contain"
          />
          <div className="flex items-center justify-between px-4 py-2 bg-zinc-900 text-sm">
            <button onClick={() => setN((k) => Math.max(1, k - 1))} disabled={n === 1}
                    className="px-3 py-1 rounded-lg border border-zinc-700 disabled:opacity-40">← Prev</button>
            <span className="text-zinc-400">{n} / {total}</span>
            <button onClick={() => setN((k) => Math.min(total, k + 1))} disabled={n === total}
                    className="px-3 py-1 rounded-lg border border-zinc-700 disabled:opacity-40">Next →</button>
          </div>
        </div>
      </div>
      <a href="#/" className="px-3 py-1.5 rounded-xl border border-zinc-700 inline-flex items-center">← Back</a>
    </div>
  );
}
