"use client";

import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { KpiNumber } from "./ui";
import { ProjectCover } from "./ProjectCover";
import type { Project } from "./types";

function LinkButton({ href, primary, children }: { href: string; primary?: boolean; children: ReactNode }) {
  const base = "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition";
  if (!href) {
    return (
      <span aria-disabled="true" title="Link coming soon" className={`${base} cursor-not-allowed border border-white/10 text-muted/60`}>
        {children} <span className="ml-2 text-xs font-normal">(coming soon)</span>
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`${base} ${primary ? "bg-gradient-to-r from-sky-400 to-indigo-400 text-void hover:brightness-110" : "border border-white/20 text-ink hover:border-accent hover:text-accent"}`}>
      {children}
    </a>
  );
}

export default function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const dev = p.kind === "dev";
  const rows: [string, string][] = [[dev ? "Overview" : "Question", p.problem], [dev ? "Built with" : "Approach", p.approach]];

  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.title} onClick={(e) => e.stopPropagation()}
        className="card w-full max-w-3xl overflow-hidden rounded-2xl"
        initial={{ scale: 0.96, y: 24, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.97, opacity: 0 }} transition={{ duration: 0.25 }}>
        {p.embed ? (
          <iframe title={`${p.title} dashboard`} src={p.embed} loading="lazy" allowFullScreen className="aspect-[16/10] w-full border-0 bg-white" />
        ) : (
          <ProjectCover p={p} />
        )}
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-muted">{p.tagline}</p>
            </div>
            <button onClick={onClose} aria-label="Close" className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15 text-muted hover:border-accent hover:text-accent">✕</button>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tools.map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-0.5 text-xs text-ink/80">{t}</li>)}
          </ul>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {rows.map(([k, v]) => <div key={k}><dt className="text-sm font-semibold text-accent">{k}</dt><dd className="mt-1 text-sm text-muted">{v}</dd></div>)}
          </dl>
          {p.kpis.length > 0 && (
            <div className="mt-6 grid grid-cols-3 gap-3">
              {p.kpis.map((k, i) => (
                <motion.div key={k.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.1 }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-4 text-center">
                  <p className="font-display text-2xl font-bold text-accent"><KpiNumber k={k} /></p>
                  <p className="mt-1 text-xs text-muted">{k.label}</p>
                </motion.div>
              ))}
            </div>
          )}
          {p.insight && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              className="relative mt-4 overflow-hidden rounded-lg border border-accent/25 bg-accent/5 py-4 pl-6 pr-4">
              <motion.span aria-hidden className="absolute inset-y-0 left-0 w-1 origin-top bg-gradient-to-b from-sky-400 to-fuchsia-400"
                initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 0.6, duration: 0.6 }} />
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                <motion.span aria-hidden className="size-2 rounded-full bg-accent" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
                Key insight
              </p>
              <p className="mt-2 text-sm text-ink/90">{p.insight}</p>
            </motion.div>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton href={p.live} primary>Open project</LinkButton>
            <LinkButton href={p.repo}>GitHub</LinkButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
