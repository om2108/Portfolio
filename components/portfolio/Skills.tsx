"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ANALYSIS_SKILLS, SKILL_GROUPS } from "./data";
import { Reveal, Section } from "./ui";
import type { Skill } from "./types";

/** Quiet grey logo that fills with its brand colour, wiggles and glows on hover */
const SkillTile = memo(function SkillTile({ s }: { s: Skill }) {
  const Icon = s.Icon;
  return (
    <motion.li initial="rest" animate="rest" whileHover="hover" variants={{ rest: { y: 0 }, hover: { y: -6 } }}
      style={{ "--brand": s.color } as React.CSSProperties}
      className="group flex w-full flex-col items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-5 text-center transition-all duration-300 hover:border-[var(--brand)] hover:bg-white/[0.06] hover:shadow-[0_10px_30px_-10px_var(--brand)]">
      <motion.span variants={{ rest: { rotate: 0, scale: 1 }, hover: { rotate: [0, -10, 10, -5, 0], scale: 1.2, transition: { duration: 0.6 } } }}
        className="text-4xl text-slate-500 transition-colors duration-300 group-hover:text-[var(--brand)]">
        <Icon aria-hidden />
      </motion.span>
      <span className="text-xs font-medium text-muted transition-colors duration-300 group-hover:text-ink">{s.name}</span>
    </motion.li>
  );
});

export function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills">
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {SKILL_GROUPS.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.08}>
            <div className="card h-full rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold">{g.group}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{g.skills.map((sk) => <SkillTile key={sk.name} s={sk} />)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <ul className="mt-6 flex flex-wrap gap-2">
          {ANALYSIS_SKILLS.map((a) => <li key={a} className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-sm text-ink/80">{a}</li>)}
        </ul>
      </Reveal>
    </Section>
  );
}
