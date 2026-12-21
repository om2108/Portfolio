import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Omkar Pawar | Data Analyst Portfolio",
  description:
    "Entry-level Data Analyst skilled in SQL, Python (Pandas), Excel and Power BI. Explore case studies, dashboards and analysis projects.",
  openGraph: {
    title: "Omkar Pawar | Data Analyst Portfolio",
    description: "SQL, Python, Power BI and Excel projects with real business insights.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b1020" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${schibsted.variable} antialiased`}>{children}</body>
    </html>
  );
}