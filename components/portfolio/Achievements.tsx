"use client";

import { ACHIEVEMENTS } from "./data";
import { AnimatedNumber, Reveal, Section } from "./ui";

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Highlights" title="Achievements">
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {ACHIEVEMENTS.map((a, i) => (
          <Reveal key={a.title} delay={i * 0.08}>
            <div className="card h-full rounded-xl p-6">
              <p className="text-sm text-muted">{a.title}</p>
              <p className="mt-1 bg-gradient-to-r from-sky-300 to-fuchsia-300 bg-clip-text font-display text-3xl font-bold text-transparent">
                {a.value !== undefined ? <AnimatedNumber value={a.value} suffix={a.suffix} /> : a.text}
              </p>
              <p className="mt-2 text-xs text-muted">{a.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
