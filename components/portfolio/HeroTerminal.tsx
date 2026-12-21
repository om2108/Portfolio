"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { TERMINAL_SCRIPTS } from "./data";

const NUM = /(\d[\d.,]*[%MKB]?)/g;

/** One terminal line: prompt symbol, text, and amber numbers */
function Line({ s, caret }: { s: string; caret: boolean }) {
  const kind = s[0];
  const body = s.slice(2);
  const symbol = kind === "$" ? "$" : kind === ">" ? "›" : "✓";
  const symbolColor = kind === ">" ? "text-fuchsia-400" : "text-emerald-400";
  const textColor = kind === "✓" ? "text-emerald-300" : kind === "$" ? "text-white" : "text-sky-200";
  return (
    <p className={`whitespace-pre-wrap break-words ${textColor}`}>
      <span className={`${symbolColor} mr-2`}>{symbol}</span>
      {body.split(NUM).map((part, i) => (i % 2 ? <span key={i} className="text-amber-300">{part}</span> : part))}
      {caret && <span className="caret ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-emerald-300" />}
    </p>
  );
}

/** Auto-typing terminal that replays real project results. Click a tab to jump to a project. */
export function HeroTerminal() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [n, setN] = useState(0);
  const script = TERMINAL_SCRIPTS[idx];
  const text = script.lines.join("\n");

  useEffect(() => {
    if (reduce) { setN(text.length); return; }
    let i = 0;
    let hold: ReturnType<typeof setTimeout> | undefined;
    setN(0);
    const t = setInterval(() => {
      i += 2;
      setN(i);
      if (i >= text.length) {
        clearInterval(t);
        hold = setTimeout(() => setIdx((x) => (x + 1) % TERMINAL_SCRIPTS.length), 2800);
      }
    }, 22);
    return () => { clearInterval(t); clearTimeout(hold); };
  }, [text, reduce]);

  const lines = text.slice(0, n).split("\n");
  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-black/60 shadow-[0_0_40px_-12px_rgba(56,189,248,0.5)] backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2">
        <span className="size-2.5 rounded-full bg-red-400/80" /><span className="size-2.5 rounded-full bg-yellow-400/80" /><span className="size-2.5 rounded-full bg-green-400/80" />
        <span className="ml-2 hidden font-mono text-xs text-muted sm:inline">omkar@analytics:~</span>
        <div className="ml-auto flex gap-1" role="tablist" aria-label="Project scripts">
          {TERMINAL_SCRIPTS.map((s, i) => (
            <button key={s.id} role="tab" aria-selected={i === idx} onClick={() => setIdx(i)}
              className={`rounded px-2 py-0.5 font-mono text-xs transition ${i === idx ? "bg-sky-400/20 text-sky-300" : "text-muted hover:text-ink"}`}>{s.label}</button>
          ))}
        </div>
      </div>
      <div className="min-h-[170px] space-y-1 p-4 font-mono text-[12px] leading-relaxed" aria-live="off">
        {lines.map((l, i) => <Line key={`${idx}-${i}`} s={l} caret={i === lines.length - 1} />)}
      </div>
    </div>
  );
}
