"use client";

import { PROFILE } from "./data";
import { Reveal, Section } from "./ui";

// [icon, label, link, detail]. A card is hidden when its link is empty.
const CONTACTS: [string, string, string, string][] = [
  ["in", "LinkedIn", PROFILE.linkedin, "View my profile"],
  ["@", "Email", PROFILE.email ? `mailto:${PROFILE.email}` : "", PROFILE.email],
  ["☎", "Phone", PROFILE.phone ? `tel:${PROFILE.phone}` : "", PROFILE.phoneDisplay],
  ["{ }", "GitHub", PROFILE.github, "View my code"],
];

export function Contact() {
  return (
    <Section id="contact" eyebrow="Get in touch" title="Let's connect">
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CONTACTS.filter(([, , href]) => href).map(([icon, label, href, detail], i) => (
          <Reveal key={label} delay={i * 0.08}>
            <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
              className="card group flex h-full flex-col items-center gap-3 rounded-xl p-8 text-center transition hover:-translate-y-1 hover:border-accent/50">
              {label === "LinkedIn" && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={PROFILE.linkedinShot} alt="LinkedIn profile preview" loading="lazy" className="mb-2 aspect-[16/10] w-full rounded-lg border border-white/10 object-cover object-top" onError={(e) => { e.currentTarget.style.display = "none"; }} />
              )}
              <span className="grid size-12 place-items-center rounded-full border border-accent/60 font-display font-bold text-accent transition group-hover:bg-accent group-hover:text-void">{icon}</span>
              <span className="font-medium">{label}</span>
              <span className="break-all text-sm text-muted">{detail}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
