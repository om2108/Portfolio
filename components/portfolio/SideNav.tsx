"use client";

import { useEffect, useState } from "react";
import { SECTIONS } from "./data";

export function SideNav() {
  const [active, setActive] = useState("home");
  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -45% 0px" });
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);
  return (
    <nav aria-label="Sections" className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-3 xl:flex">
      {SECTIONS.map(([id, label]) => (
        <a key={id} href={`#${id}`} aria-label={label} className="group flex items-center justify-end gap-3">
          <span className={`text-xs transition ${active === id ? "text-accent opacity-100" : "text-muted opacity-0 group-hover:opacity-100"}`}>{label}</span>
          <span className={`size-2 rounded-full transition ${active === id ? "scale-150 bg-accent" : "bg-slate-600"}`} />
        </a>
      ))}
    </nav>
  );
}
