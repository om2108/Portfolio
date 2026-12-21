"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CERT_TABS } from "./data";
import { Section } from "./ui";

// Small, fast preview for Cloudinary image URLs (local files are used as they are)
const thumb = (u: string) => (u.includes("res.cloudinary.com") && u.includes("/image/upload/") ? u.replace("/image/upload/", "/image/upload/w_700,q_auto,f_auto/") : u);

export function Certifications() {
  const [tab, setTab] = useState(0);
  return (
    <Section id="certifications" eyebrow="Credentials" title="Certifications">
      <div role="tablist" aria-label="Certification groups" className="mt-8 flex flex-wrap gap-2">
        {CERT_TABS.map((t, i) => (
          <button key={t.id} role="tab" aria-selected={tab === i} onClick={() => setTab(i)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === i ? "bg-gradient-to-r from-sky-400 to-indigo-400 text-void" : "border border-white/15 text-muted hover:border-accent hover:text-accent"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERT_TABS[tab].items.map((c) => (
            <div key={c.name} className="card flex h-full flex-col overflow-hidden rounded-xl">
              {c.image && !c.image.toLowerCase().endsWith(".pdf") && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumb(c.image)} alt={`${c.name} certificate`} loading="lazy" className="aspect-[4/3] w-full bg-white object-contain" />
              )}
              <div className="flex flex-1 flex-col p-5">
                <p className="font-display font-semibold">{c.name}</p>
                <p className="mt-1 text-sm text-muted">{c.issuer} · {c.year}</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <span className={`rounded-md px-2 py-0.5 text-xs ${c.status === "Earned" ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"}`}>{c.status}</span>
                  {(c.link || c.image) && (
                    <a href={c.link || c.image} target="_blank" rel="noopener noreferrer" className="text-sm text-accent underline-offset-4 hover:underline">
                      {c.link ? "Verify" : "View certificate"}
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
