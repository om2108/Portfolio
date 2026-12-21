"use client";

import { PROFILE } from "./data";
import { Reveal, Section } from "./ui";

export function About() {
  const { degree, school, years } = PROFILE.education;
  return (
    <Section id="about" eyebrow="Background" title="About me">
      <Reveal>
        <p className="mt-6 max-w-2xl text-lg text-ink/85">{PROFILE.about}</p>
        <div className="card mt-8 max-w-md rounded-xl border-l-2 border-l-accent p-5">
          <p className="font-medium">{degree}</p>
          <p className="text-sm text-muted">{school}, {years}</p>
        </div>
      </Reveal>
    </Section>
  );
}
