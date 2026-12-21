import Image from "next/image";
import type { Project } from "./types";

/** Project screenshot, or a gradient banner when there is no image yet */
export function ProjectCover({ p }: { p: Project }) {
  if (p.image) {
    return <Image src={p.image} alt={`${p.title} preview`} width={1200} height={700} unoptimized className="aspect-[16/10] w-full object-cover object-top" />;
  }
  return (
    <div className="grid aspect-[16/10] w-full place-items-center bg-gradient-to-br from-accent/25 via-indigo-400/15 to-transparent">
      <span className="font-display text-4xl font-bold text-accent/80">{"</>"}</span>
    </div>
  );
}
