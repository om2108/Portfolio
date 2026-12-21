"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { NAV, PROFILE } from "./data";

export function Header() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-sky-400 via-indigo-400 to-fuchsia-400" style={{ scaleX: progress }} />
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-void/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#home" className="font-display font-bold tracking-wide">{PROFILE.name}</a>
          <nav className="hidden gap-6 text-sm text-muted md:flex">
            {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className="transition hover:text-accent">{label}</a>)}
          </nav>
        </div>
      </header>
    </>
  );
}
