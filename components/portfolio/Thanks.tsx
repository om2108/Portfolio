"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { PROFILE, THANKS_VIDEO } from "./data";
import { Reveal } from "./ui";

/** The only video on the site: loops its own few seconds while the section is visible */
function ThanksVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!inView || reduce) { v.pause(); return; }
    let raf = 0;
    const tick = () => {
      const end = Math.min(THANKS_VIDEO.to, v.duration || THANKS_VIDEO.to) - 0.08;
      if (v.currentTime >= end) v.currentTime = THANKS_VIDEO.from;
      raf = requestAnimationFrame(tick);
    };
    const start = () => { v.currentTime = THANKS_VIDEO.from; v.play().catch(() => {}); raf = requestAnimationFrame(tick); };
    if (v.readyState >= 1) start(); else v.addEventListener("loadedmetadata", start, { once: true });
    return () => { cancelAnimationFrame(raf); v.removeEventListener("loadedmetadata", start); v.pause(); };
  }, [inView, reduce]);
  const poster = THANKS_VIDEO.src.replace("/upload/", `/upload/so_${THANKS_VIDEO.from},w_960,q_auto/`).replace(/\.mp4$/, ".jpg");
  return <video ref={ref} src={THANKS_VIDEO.src} poster={poster} muted playsInline preload="metadata" aria-hidden className="h-full w-full object-cover" />;
}

export function Thanks() {
  return (
    <section id="thanks" className="relative grid min-h-[80vh] place-items-center overflow-hidden text-center">
      <div aria-hidden className="absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"><ThanksVideo /></div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-void via-void/30 to-void" />
      <div className="relative z-10 px-6">
        <Reveal>
          <h2 className="bg-gradient-to-r from-sky-300 via-indigo-300 to-fuchsia-300 bg-clip-text font-display text-5xl font-extrabold text-transparent sm:text-6xl">Thank you</h2>
          <p className="mx-auto mt-5 max-w-md text-muted">Thanks for visiting my portfolio. I would love to hear from you.</p>
          <a href="#home" className="mt-8 inline-block rounded-lg border border-white/20 px-6 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent">Back to top</a>
          <p className="mt-10 text-xs text-muted">© {new Date().getFullYear()} {PROFILE.name}</p>
        </Reveal>
      </div>
    </section>
  );
}
