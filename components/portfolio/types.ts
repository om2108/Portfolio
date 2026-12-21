import type { IconType } from "react-icons";

export type Kpi = { label: string; value: number; decimals?: number; prefix?: string; suffix?: string };

export type Project = {
  title: string;
  tagline: string;
  image: string;
  tools: string[];
  problem: string;
  approach: string;
  insight: string;
  kind: "data" | "dev";
  embed: string; // dashboard iframe URL shown in the popup ("" for none)
  live: string; // "Open project" link ("" shows a disabled button)
  repo: string; // "GitHub" link ("" shows a disabled button)
  kpis: Kpi[];
};

export type Cert = { name: string; issuer: string; year: string; status: "Earned" | "In progress"; image: string; link: string };
export type CertTab = { id: string; label: string; items: Cert[] };

export type Skill = { name: string; Icon: IconType; color: string };
export type SkillGroup = { group: string; skills: Skill[] };

export type Achievement = { title: string; value?: number; suffix?: string; text?: string; note: string };

export type Row = { label: string; value: number };
export type Metric = {
  id: string;
  label: string;
  unit: string;
  prefix?: string;
  decimals?: number;
  diverging?: boolean; // show +/- and red bars for negatives
  rows: Row[];
  insight: string;
};
export type InsightDashboard = {
  id: string;
  label: string;
  source: string;
  kpis: Kpi[];
  metrics: Metric[];
  donut: { title: string; rows: Row[] };
};

export type TerminalScript = { id: string; label: string; lines: string[] }; // "$ " command, "> " output, "✓ " result
