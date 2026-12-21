"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { HeroTerminal } from "./HeroTerminal";
import { PROFILE, ROLES, TOOLS } from "./data";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false, loading: () => null });

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative block h-[1.25em] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span key={i} className="block bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent"
          initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "-100%", opacity: 0 }} transition={{ duration: 0.35 }}>
          {ROLES[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: 0.1 }); // pause the 3D scene when scrolled away
  const still = !!useReducedMotion();
  return (
    <>
      <section id="home" className="relative min-h-screen overflow-hidden">
        <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-6 px-6 pb-16 pt-28 lg:grid-cols-2">
          <div>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="relative mb-6 size-24">
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="View my LinkedIn profile" title="View my LinkedIn profile"
                className="block size-full overflow-hidden rounded-full border-2 border-accent/60 shadow-[0_0_0_6px_rgb(56_189_248/.12)] transition hover:border-accent">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={PROFILE.photo} alt={PROFILE.name} className="size-full object-cover object-top" onError={(e) => { e.currentTarget.closest("div")!.style.display = "none"; }} />
              </a>
              <span aria-hidden className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full bg-accent text-xs font-bold text-void">in</span>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold uppercase tracking-[0.22em] text-accent">{PROFILE.headline}</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}
              className="mt-4 font-display text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl">{PROFILE.name}</motion.h1>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-3 font-display text-2xl font-semibold sm:text-3xl"><Rotator /></motion.div>
            <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-6 max-w-md text-lg text-muted">{PROFILE.intro}</motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-lg bg-gradient-to-r from-sky-400 to-indigo-400 px-6 py-3 text-sm font-semibold text-void transition hover:brightness-110">View projects</a>
              <a href={PROFILE.resume} className="rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent">Download resume</a>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-4 text-sm text-muted">
              Looking for a developer role? <a href={PROFILE.resumeDev} className="text-accent underline-offset-4 hover:underline">Software developer resume</a>
            </motion.p>
          </div>

          <motion.div ref={stage} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }} className="flex flex-col gap-3">
            <div className="relative h-[320px] sm:h-[380px]">
              <Scene3D active={visible} still={still} />
              <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs text-muted/80">Hover a bar · click to reshuffle · drag to rotate</p>
            </div>
            <HeroTerminal />
          </motion.div>
        </div>
      </section>

      <div className="border-y border-white/10 bg-panel/60 py-5" aria-label="Tools I use">
        <ul className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-8 gap-y-2 px-6 text-sm text-muted">
          {TOOLS.map((t) => <li key={t} className="transition hover:text-accent">{t}</li>)}
        </ul>
      </div>
    </>
  );
}
