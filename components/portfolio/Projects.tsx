"use client";

import dynamic from "next/dynamic";
import { memo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { PROJECTS } from "./data";
import { ProjectCover } from "./ProjectCover";
import { Reveal, Section } from "./ui";
import type { Project } from "./types";

const ProjectModal = dynamic(() => import("./ProjectModal"), { ssr: false });

const ProjectCard = memo(function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  return (
    <button onClick={onOpen}
      className="card group h-full w-full overflow-hidden rounded-xl text-left transition duration-200 hover:-translate-y-1 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-accent">
      <ProjectCover p={p} />
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold group-hover:text-accent">{p.title}</h3>
        <p className="mt-1 text-sm text-muted">{p.tagline}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {p.tools.map((t) => <li key={t} className="rounded-md bg-white/5 px-2.5 py-0.5 text-xs text-ink/80">{t}</li>)}
        </ul>
        <span className="mt-4 inline-block text-sm font-medium text-accent">View project details →</span>
      </div>
    </button>
  );
});

function Group({ title, kind, className, onOpen }: { title: string; kind: Project["kind"]; className: string; onOpen: (i: number) => void }) {
  return (
    <>
      <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.18em] text-muted first:mt-10">{title}</h3>
      <div className={`mt-4 grid gap-6 ${className}`}>
        {PROJECTS.map((p, i) => p.kind === kind && <Reveal key={p.title} delay={(i % 3) * 0.08}><ProjectCard p={p} onOpen={() => onOpen(i)} /></Reveal>)}
      </div>
    </>
  );
}

export function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <Section id="projects" eyebrow="Selected work" title="Projects">
      <Reveal><p className="mt-5 max-w-prose text-muted">Each project starts with a business question. Select one to see the approach and open the project or its code.</p></Reveal>
      <Group title="Data analytics" kind="data" className="md:grid-cols-2 lg:grid-cols-3" onOpen={setOpen} />
      <Group title="Also built: software development" kind="dev" className="md:grid-cols-2" onOpen={setOpen} />
      <AnimatePresence>{open !== null && <ProjectModal p={PROJECTS[open]} onClose={() => setOpen(null)} />}</AnimatePresence>
    </Section>
  );
}
