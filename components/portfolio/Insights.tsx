"use client";

import { memo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { INSIGHT_DASHBOARDS } from "./data";
import { KpiNumber, Reveal, Section } from "./ui";
import type { InsightDashboard, Metric, Row } from "./types";

const COLORS = ["#38bdf8", "#818cf8", "#f472b6", "#34d399", "#fbbf24", "#fb7185", "#22d3ee", "#a78bfa", "#4ade80", "#fb923c"];
const KPI_ACCENTS = ["from-sky-400", "from-indigo-400", "from-fuchsia-400", "from-emerald-400"];
const CIRCUMFERENCE = 2 * Math.PI * 40;

function format(m: Metric, v: number) {
  const sign = v < 0 ? "-" : m.diverging && v > 0 ? "+" : "";
  const num = Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: m.decimals ?? 0, maximumFractionDigits: m.decimals ?? 0 });
  return `${sign}${m.prefix ?? ""}${num}${m.unit}`;
}

/** Horizontal bars: hover or focus a row to spotlight it */
const BarList = memo(function BarList({ metric }: { metric: Metric }) {
  const [active, setActive] = useState<string | null>(null);
  const max = Math.max(...metric.rows.map((r) => Math.abs(r.value)));
  return (
    <ul className="space-y-2.5" onMouseLeave={() => setActive(null)}>
      {metric.rows.map((r, i) => {
        const on = active === null || active === r.label;
        return (
          <li key={r.label} tabIndex={0} onMouseEnter={() => setActive(r.label)} onFocus={() => setActive(r.label)} onBlur={() => setActive(null)}
            className="grid grid-cols-[6.5rem_1fr_4.8rem] items-center gap-3 rounded-md text-sm outline-none focus-visible:ring-1 focus-visible:ring-accent sm:grid-cols-[8rem_1fr_5rem]">
            <span className={`truncate transition ${on ? "text-ink" : "text-muted/50"}`}>{r.label}</span>
            <span className="relative h-5 overflow-hidden rounded-md bg-white/5">
              <motion.span className="absolute inset-y-0 left-0 rounded-md" style={{ background: r.value < 0 ? "#f87171" : COLORS[i % COLORS.length], opacity: on ? 1 : 0.25 }}
                initial={{ width: 0 }} animate={{ width: `${(Math.abs(r.value) / max) * 100}%` }} transition={{ duration: 0.7, delay: i * 0.05, ease: "easeOut" }} />
            </span>
            <span className={`text-right tabular-nums transition ${on ? "text-ink" : "text-muted/50"}`}>{format(metric, r.value)}</span>
          </li>
        );
      })}
    </ul>
  );
});

/** Donut: hover a slice or legend row to see its share in the centre */
const DonutChart = memo(function DonutChart({ title, rows }: { title: string; rows: Row[] }) {
  const [active, setActive] = useState<string | null>(null);
  const total = rows.reduce((a, r) => a + r.value, 0);
  const shown = rows.find((r) => r.label === active);
  let acc = 0;
  return (
    <div>
      <div className="relative mx-auto size-48">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" role="img" aria-label={title}>
          {rows.map((r, i) => {
            const len = (r.value / total) * CIRCUMFERENCE;
            const offset = -acc;
            acc += len;
            return (
              <motion.circle key={r.label} cx="50" cy="50" r="40" fill="none" stroke={COLORS[i % COLORS.length]} strokeDashoffset={offset}
                strokeWidth={active === r.label ? 17 : 13} className="cursor-pointer transition-[stroke-width,opacity]" style={{ opacity: active && active !== r.label ? 0.35 : 1 }}
                initial={{ strokeDasharray: `0 ${CIRCUMFERENCE}` }} animate={{ strokeDasharray: `${Math.max(len - 1.5, 0)} ${CIRCUMFERENCE - len + 1.5}` }}
                transition={{ duration: 0.9, delay: i * 0.12 }} onMouseEnter={() => setActive(r.label)} onMouseLeave={() => setActive(null)} />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            <p className="font-display text-3xl font-bold">{shown ? `${((shown.value / total) * 100).toFixed(1)}%` : rows.length}</p>
            <p className="mt-0.5 max-w-24 text-xs text-muted">{shown ? shown.label : "segments"}</p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-center text-sm font-semibold">{title}</p>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm" onMouseLeave={() => setActive(null)}>
        {rows.map((r, i) => (
          <li key={r.label} onMouseEnter={() => setActive(r.label)} className="flex cursor-default items-center gap-2 text-muted transition hover:text-ink">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            <span className="truncate">{r.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});

function Dashboard({ d }: { d: InsightDashboard }) {
  const [mi, setMi] = useState(0);
  const metric = d.metrics[mi];
  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {d.kpis.map((k, i) => (
          <motion.div key={k.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
            className="card relative overflow-hidden rounded-xl p-5">
            <span className={`absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r ${KPI_ACCENTS[i % KPI_ACCENTS.length]} to-transparent`} />
            <p className="font-display text-3xl font-bold"><KpiNumber k={k} /></p>
            <p className="mt-1 text-xs text-muted">{k.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="card rounded-xl p-6">
          <div role="tablist" aria-label="Metric" className="flex flex-wrap gap-2">
            {d.metrics.map((m, i) => (
              <button key={m.id} role="tab" aria-selected={i === mi} onClick={() => setMi(i)}
                className={`rounded-full px-4 py-1.5 text-sm transition ${i === mi ? "bg-white text-void" : "border border-white/15 text-muted hover:border-accent hover:text-accent"}`}>{m.label}</button>
            ))}
          </div>
          <div className="mt-6"><BarList key={`${d.id}-${metric.id}`} metric={metric} /></div>
          <AnimatePresence mode="wait">
            <motion.div key={`${d.id}-${metric.id}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
              className="relative mt-6 overflow-hidden rounded-lg border border-accent/25 bg-accent/5 py-4 pl-6 pr-4">
              <span aria-hidden className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-sky-400 to-fuchsia-400" />
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                <motion.span aria-hidden className="size-2 rounded-full bg-accent" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.8, repeat: Infinity }} />
                Insight
              </p>
              <p className="mt-2 text-sm text-ink/90">{metric.insight}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="card rounded-xl p-6"><DonutChart key={d.id} title={d.donut.title} rows={d.donut.rows} /></div>
      </div>
      <p className="mt-3 text-xs text-muted">Source: {d.source}</p>
    </>
  );
}

export function Insights() {
  const [di, setDi] = useState(0);
  const d = INSIGHT_DASHBOARDS[di];
  return (
    <Section id="insights" eyebrow="Interactive" title="Insights from my projects">
      <Reveal>
        <p className="mt-5 max-w-prose text-muted">Real numbers from my own dashboards. Pick a project, switch the metric, and hover the bars and the donut.</p>
        <div role="tablist" aria-label="Project" className="mt-6 flex flex-wrap gap-2">
          {INSIGHT_DASHBOARDS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === di} onClick={() => setDi(i)}
              className={`rounded-lg px-5 py-2 text-sm font-semibold transition ${i === di ? "bg-gradient-to-r from-sky-400 to-indigo-400 text-void" : "border border-white/15 text-muted hover:border-accent hover:text-accent"}`}>{x.label}</button>
          ))}
        </div>
      </Reveal>
      <Dashboard key={d.id} d={d} />
    </Section>
  );
}
