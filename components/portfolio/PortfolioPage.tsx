"use client";

import { motion, useReducedMotion } from "framer-motion";
import { About } from "./About";
import { Achievements } from "./Achievements";
import { Certifications } from "./Certifications";
import { Contact } from "./Contact";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { Insights } from "./Insights";
import { Projects } from "./Projects";
import { SideNav } from "./SideNav";
import { Skills } from "./Skills";
import { Thanks } from "./Thanks";

/** Soft colour glows drifting behind the page */
function Ambient() {
  return (
    <>
      <motion.div aria-hidden className="pointer-events-none fixed -left-32 top-1/4 size-[380px] rounded-full bg-sky-400/10 blur-[110px]"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div aria-hidden className="pointer-events-none fixed -right-32 top-2/3 size-[380px] rounded-full bg-fuchsia-400/10 blur-[110px]"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }} transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />
    </>
  );
}

export function PortfolioPage() {
  const still = !!useReducedMotion();
  return (
    <div>
      {!still && <Ambient />}
      <SideNav />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Insights />
        <Skills />
        <Achievements />
        <Certifications />
        <About />
        <Contact />
        <Thanks />
      </main>
    </div>
  );
}
