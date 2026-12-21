/* ───────────────────────────────────────────────────────────────
   ALL SITE CONTENT LIVES HERE. Edit this file, not the components.
   ─────────────────────────────────────────────────────────────── */
import { FaJava } from "react-icons/fa6";
import { IoLogoTableau } from "react-icons/io5";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import { SiGit, SiGithub, SiJupyter, SiMongodb, SiMysql, SiNumpy, SiPandas, SiPython, SiReact, SiSpringboot } from "react-icons/si";
import { PowerBiIcon } from "./icons";
import type { Achievement, CertTab, InsightDashboard, Project, SkillGroup, TerminalScript } from "./types";

/* ── Profile ── */
export const PROFILE = {
  name: "Omkar Pawar",
  headline: "Entry-level Data Analyst",
  intro: "I turn raw data into clear decisions, from cleaning and SQL analysis to finished dashboards.",
  email: "pawarnandkumaromved@gmail.com",
  phone: "+918010405460",
  phoneDisplay: "+91 80104 05460",
  linkedin: "https://linkedin.com/in/omkar-pawar-94559a311",
  linkedinShot: "/images/linkedin.png", // screenshot shown on the LinkedIn card
  github: "https://github.com/om2108",
  photo: "/profile.png",
  resume: "/Omkar_Pawar_Data_Analyst_Resume.pdf",
  resumeDev: "/Omkar_Pawar_Software_Developer_Resume.pdf",
  about:
    "I am an Information Technology graduate who enjoys finding the story inside a dataset. I clean data, query it with SQL and Python, and present it in dashboards that are easy to read. My goal is to grow from data analytics into AI development.",
  education: { degree: "B.E. Information Technology", school: "Pravara Rural Engineering College (SPPU)", years: "2022 – 2026" },
} as const;

/* The one video on the site (Thank you section) */
export const THANKS_VIDEO = {
  src: "https://res.cloudinary.com/dopjyimaq/video/upload/v1796132135/Character_greeting_and_thanking___1089f7d4_muglgb.mp4",
  from: 3,
  to: 8,
} as const;

/* ── Navigation ── */
export const NAV: [id: string, label: string][] = [
  ["projects", "Projects"], ["insights", "Insights"], ["skills", "Skills"], ["achievements", "Achievements"],
  ["certifications", "Certifications"], ["about", "About"], ["contact", "Contact"],
];
export const SECTIONS: [string, string][] = [["home", "Home"], ...NAV, ["thanks", "Thank you"]];

/* ── Hero ── */
export const ROLES = ["Data Analyst", "SQL & Python", "Dashboard Builder"];
export const TOOLS = ["SQL", "MySQL", "Python", "Pandas", "Excel", "Power BI", "Tableau", "EDA", "Data Cleaning", "KPI Reporting"];

export const TERMINAL_SCRIPTS: TerminalScript[] = [
  {
    id: "retail", label: "retail",
    lines: [
      "$ python analyze.py --data superstore",
      "> loading orders ........ 5,009 orders",
      "> SELECT region, SUM(profit) GROUP BY region",
      "> West 0.11M | East 0.09M | South 0.05M | Central 0.04M",
      "✓ margin 12.47% | weakest region: Central (about 8%)",
    ],
  },
  {
    id: "jobs", label: "jobs",
    lines: [
      "$ python job_market.py --sample 500",
      "> cleaning 33 columns ........ done",
      "> df.groupby('location_city').size()",
      "> Bangalore 72 | Mumbai 69 | Chennai 68",
      "✓ hybrid 38.8% | remote 37.0% | on-site 24.2%",
    ],
  },
  {
    id: "crypto", label: "crypto",
    lines: [
      "$ python crypto_tracker.py --top 20",
      "> GET api.coingecko.com/api/v3/coins/markets",
      "> 21 coins | 200 snapshots saved to API.csv",
      "> groupby(name).agg(price, volume, change)",
      "✓ Bitcoin = 66% of top-10 market cap",
    ],
  },
];

/* ── Projects ── */
const POWERBI_RETAIL =
  "https://app.powerbi.com/view?r=eyJrIjoiOGJiYWIyOWMtYzZmMS00ZWQyLWEyYzgtZjQyNjEyNDE3MmE4IiwidCI6IjZjZjhlMGZmLWQ5ZTctNGJhZS04OGU5LWI1ZTM0ZGE2ZmZjYiJ9";
const POWERBI_JOBS =
  "https://app.powerbi.com/view?r=eyJrIjoiMjc4YjkzZmItMTQzNy00NDYzLTg0ZTEtNDBlNTUyOGRkMWRkIiwidCI6IjZjZjhlMGZmLWQ5ZTctNGJhZS04OGU5LWI1ZTM0ZGE2ZmZjYiJ9";

export const PROJECTS: Project[] = [
  {
    title: "Superstore Sales Analysis",
    tagline: "Where the profit comes from, and where it leaks.",
    image: "/images/superstore.jpg",
    tools: ["SQL", "Python", "Pandas", "Power BI"],
    problem: "Which products, regions and discount levels drive profit, and which quietly lose money?",
    approach: "Cleaned the data in Pandas, queried it with SQL, and built an interactive Power BI dashboard.",
    insight: "2.30M in sales and a 12.47% profit margin across 5,009 orders. West and East bring in the most sales and profit, while Central has the weakest margin at about 8%.",
    kind: "data",
    embed: POWERBI_RETAIL,
    live: POWERBI_RETAIL,
    repo: "https://github.com/om2108/Data-Analytics-Projects/tree/main/Super%20Store%20Sales%20Aanalysis",
    kpis: [
      { label: "Total sales", value: 2.3, decimals: 2, suffix: "M" },
      { label: "Profit margin", value: 12.47, decimals: 2, suffix: "%" },
      { label: "Orders", value: 5009 },
    ],
  },
  {
    title: "Job Portal Data Analysis",
    tagline: "What the job market asks for, in data.",
    image: "/images/jobs.jpg",
    tools: ["Python", "Pandas", "Excel", "Power BI"],
    problem: "Which skills, locations and roles appear most in job listings?",
    approach: "Cleaned and standardised listings, then analysed demand by city, category, company and work mode.",
    insight: "Dashboard of a 500-posting sample: Bangalore (72) and Mumbai (69) lead listings, work mode is 38.8% hybrid, 37% remote and 24.2% on-site, and 296 roles are mid-senior versus 204 entry level.",
    kind: "data",
    embed: POWERBI_JOBS,
    live: POWERBI_JOBS,
    repo: "https://github.com/om2108/Data-Analytics-Projects/tree/main/Job%20Career%20Analysis",
    kpis: [
      { label: "Listings (sample)", value: 500 },
      { label: "Applicants", value: 117, suffix: "K" },
      { label: "Companies", value: 12 },
    ],
  },
  {
    title: "Crypto Market Tracking",
    tagline: "Price and volume trends across major coins.",
    image: "/images/crypto.jpg",
    tools: ["Python", "Pandas", "Seaborn", "CoinGecko API"],
    problem: "How do the top cryptocurrencies compare on market cap, price, trading volume and 24-hour movement?",
    approach: "Pulled live market data from the CoinGecko API, saved timestamped snapshots, and summarised them with Pandas and Seaborn.",
    insight: "Bitcoin leads market cap at about $1.67T, Tether has the highest average trading volume, and Zcash shows the biggest average 24-hour move at +3.6%.",
    kind: "data",
    embed: "",
    live: "",
    repo: "https://github.com/om2108/Python-Learning/tree/main/Crypto%20automation%20Project",
    kpis: [
      { label: "Coins tracked", value: 21 },
      { label: "Data rows", value: 200 },
      { label: "Top avg 24h move", value: 3.6, decimals: 1, prefix: "+", suffix: "%" },
    ],
  },
  {
    title: "OneGate: Society Management System",
    tagline: "Full-stack app for property and society management.",
    image: "/images/onegate.jpg",
    tools: ["React", "Spring Boot", "MongoDB", "JWT", "Razorpay"],
    problem: "A role-based platform for visitor, property, complaint, maintenance and payment workflows.",
    approach: "Spring Boot REST APIs with JWT login and role-based access, OTP email verification, Razorpay payments, a property recommender (cosine similarity) and Tesseract.js OCR.",
    insight: "",
    kind: "dev",
    embed: "",
    live: "https://onegate.onrender.com/",
    repo: "",
    kpis: [],
  },
  {
    title: "Visionary Studio: AI Image Generator",
    tagline: "Web app that turns text prompts into images.",
    image: "/images/visionary.jpg",
    tools: ["React", "Spring Boot", "MongoDB"],
    problem: "Lets users generate images from a text prompt and keep their image history.",
    approach: "React front end, Spring Boot REST APIs for image generation and user management, and MongoDB for user data and history.",
    insight: "",
    kind: "dev",
    embed: "",
    live: "https://visionary-studio-om.netlify.app",
    repo: "",
    kpis: [],
  },
];

/* ── Skills (logos come from react-icons) ── */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    group: "Data & analytics",
    skills: [
      { name: "SQL / MySQL", Icon: SiMysql, color: "#4DA3D6" },
      { name: "Python", Icon: SiPython, color: "#4B8BBE" },
      { name: "Pandas", Icon: SiPandas, color: "#E70488" },
      { name: "NumPy", Icon: SiNumpy, color: "#4DABCF" },
      { name: "Jupyter", Icon: SiJupyter, color: "#F37626" },
      { name: "Power BI", Icon: PowerBiIcon, color: "#F2C811" },
      { name: "Tableau", Icon: IoLogoTableau, color: "#E97627" },
      { name: "Excel", Icon: PiMicrosoftExcelLogoFill, color: "#21A366" },
    ],
  },
  {
    group: "Software development",
    skills: [
      { name: "Java", Icon: FaJava, color: "#F89820" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
    ],
  },
];
export const ANALYSIS_SKILLS = ["Exploratory data analysis", "Data cleaning", "KPI reporting", "Window functions and CTEs", "Pivot tables", "Data storytelling"];

/* ── Achievements ── */
export const ACHIEVEMENTS: Achievement[] = [
  { title: "Data projects", value: 3, note: "Superstore, Job Portal and Crypto analyses" },
  { title: "Problems solved", value: 160, suffix: "+", note: "LeetCode and GeeksforGeeks" },
  { title: "Degree", text: "B.E. IT, 2026", note: "Pravara Rural Engineering College (SPPU)" },
];

/* ── Certifications: image = file in /public/certificates or a Cloudinary URL ── */
export const CERT_TABS: CertTab[] = [
  {
    id: "data", label: "Data",
    items: [
      { name: "SQL (Basic)", issuer: "HackerRank", year: "2026", status: "Earned", image: "/certificates/sql-basic.jpg", link: "" },
      { name: "Data Analytics Bootcamp", issuer: "Alex The Analyst", year: "2026", status: "Earned", image: "/certificates/data-analyst-bootcamp.jpg", link: "" },
      { name: "Google Prompting Essentials", issuer: "Google, Coursera", year: "2026", status: "Earned", image: "/certificates/google-prompting-essentials.jpg", link: "https://www.credly.com/go/6rvgs4YF" },
      { name: "Microsoft Fabric Analytics Engineer (DP-600)", issuer: "Microsoft", year: "2026", status: "In progress", image: "", link: "" },
    ],
  },
  {
    id: "ai", label: "AI & Gen AI",
    items: [
      { name: "Gen AI Academy 2.0: AI/ML Learning Track", issuer: "Google Cloud x Hack2skill", year: "2025", status: "Earned", image: "/certificates/genai-academy-aiml.jpg", link: "" },
      { name: "Google AI Essentials", issuer: "Google, Coursera", year: "2026", status: "Earned", image: "/certificates/google-ai-essentials.jpg", link: "https://www.credly.com/go/BGvlmCA0" },
      { name: "Prompt Design in Vertex AI", issuer: "Google Cloud skill badge", year: "2025", status: "Earned", image: "/certificates/vertex-ai-prompt-design.jpg", link: "" },
      { name: "Prepare Data for ML APIs", issuer: "Google Cloud skill badge", year: "2025", status: "Earned", image: "/certificates/prepare-data-ml-apis.jpg", link: "" },
      { name: "Automate Data Capture with Document AI", issuer: "Google Cloud skill badge", year: "2025", status: "Earned", image: "/certificates/document-ai.jpg", link: "" },
    ],
  },
  {
    id: "dev", label: "Software Dev",
    items: [
      { name: "Java (Basic)", issuer: "HackerRank", year: "2025", status: "Earned", image: "/certificates/java-basic.jpg", link: "" },
      { name: "GfG 160: 160 Days of Problem Solving", issuer: "GeeksforGeeks", year: "2026", status: "Earned", image: "/certificates/gfg-160.jpg", link: "" },
      { name: "Career Essentials in Software Development", issuer: "Microsoft and LinkedIn Learning", year: "2026", status: "Earned", image: "/certificates/career-essentials-software-dev.jpg", link: "" },
      { name: "Google Cloud: Cloud Run, Firebase, CI/CD, Kubernetes, Cloud Functions", issuer: "Google Cloud skill badges", year: "2025", status: "Earned", image: "/certificates/google-cloud-badges.jpg", link: "" },
    ],
  },
];

/* ── Interactive insights: real numbers from the three data projects ── */
export const INSIGHT_DASHBOARDS: InsightDashboard[] = [
  {
    id: "retail", label: "Retail sales", source: "Superstore Power BI dashboard (all years, region totals rounded as shown)",
    kpis: [
      { label: "Total sales", value: 2.3, decimals: 2, suffix: "M" },
      { label: "Total profit", value: 286.4, decimals: 1, suffix: "K" },
      { label: "Profit margin", value: 12.47, decimals: 2, suffix: "%" },
      { label: "Orders", value: 5009 },
    ],
    metrics: [
      {
        id: "sales", label: "Sales", unit: "M", prefix: "", decimals: 2,
        rows: [{ label: "West", value: 0.73 }, { label: "East", value: 0.68 }, { label: "Central", value: 0.5 }, { label: "South", value: 0.39 }],
        insight: "West and East bring in the most sales, together about 61% of the total.",
      },
      {
        id: "profit", label: "Profit", unit: "M", decimals: 2,
        rows: [{ label: "West", value: 0.11 }, { label: "East", value: 0.09 }, { label: "South", value: 0.05 }, { label: "Central", value: 0.04 }],
        insight: "West and East also lead on profit. Central earns the least even though it sells more than South.",
      },
      {
        id: "margin", label: "Margin", unit: "%", decimals: 1,
        rows: [{ label: "West", value: 15.1 }, { label: "East", value: 13.2 }, { label: "South", value: 12.8 }, { label: "Central", value: 8 }],
        insight: "Central has the weakest margin at about 8% on 0.50M in sales, the clearest place to improve.",
      },
    ],
    donut: { title: "Share of sales", rows: [{ label: "West", value: 0.73 }, { label: "East", value: 0.68 }, { label: "Central", value: 0.5 }, { label: "South", value: 0.39 }] },
  },
  {
    id: "jobs", label: "Job market", source: "Job Market Analysis dashboard (500-posting sample)",
    kpis: [
      { label: "Listings", value: 500 },
      { label: "Applicants", value: 117, suffix: "K" },
      { label: "Companies", value: 12 },
      { label: "Categories", value: 6 },
    ],
    metrics: [
      {
        id: "city", label: "By city", unit: "",
        rows: [
          { label: "Bangalore", value: 72 }, { label: "Mumbai", value: 69 }, { label: "Chennai", value: 68 }, { label: "Delhi NCR", value: 65 },
          { label: "Pune", value: 61 }, { label: "Hyderabad", value: 59 }, { label: "Gurgaon", value: 54 }, { label: "Noida", value: 52 },
        ],
        insight: "Bangalore and Mumbai lead, but hiring is spread out: the top city is only 20 listings ahead of the eighth.",
      },
      {
        id: "category", label: "By category", unit: "",
        rows: [
          { label: "Data Science", value: 90 }, { label: "AI / ML Engineering", value: 89 }, { label: "DevOps Core", value: 82 },
          { label: "Cloud Architecture", value: 81 }, { label: "Web Development", value: 81 }, { label: "Cybersecurity", value: 77 },
        ],
        insight: "Data Science and AI / ML are the two largest categories, with 90 and 89 listings.",
      },
      {
        id: "company", label: "By company", unit: "",
        rows: [
          { label: "Cred", value: 56 }, { label: "Wipro", value: 46 }, { label: "HCLTech", value: 46 }, { label: "Paytm", value: 44 },
          { label: "TCS", value: 44 }, { label: "Cognizant", value: 43 }, { label: "Swiggy", value: 42 }, { label: "Zomato", value: 38 },
        ],
        insight: "Cred posts the most listings with 56, ten more than the next companies.",
      },
    ],
    donut: { title: "Work mode", rows: [{ label: "Hybrid", value: 194 }, { label: "Remote", value: 185 }, { label: "On-site", value: 121 }] },
  },
  {
    id: "crypto", label: "Crypto market", source: "CoinGecko snapshots saved in API.csv (top 10 coins by market cap)",
    kpis: [
      { label: "Coins tracked", value: 21 },
      { label: "Data rows", value: 200 },
      { label: "Bitcoin market cap", value: 1.67, decimals: 2, prefix: "$", suffix: "T" },
      { label: "Top avg 24h move", value: 3.6, decimals: 1, prefix: "+", suffix: "%" },
    ],
    metrics: [
      {
        id: "cap", label: "Market cap", unit: "B", prefix: "$",
        rows: [
          { label: "Bitcoin", value: 1669 }, { label: "Ethereum", value: 299 }, { label: "Tether", value: 183 }, { label: "BNB", value: 97 }, { label: "XRP", value: 84 },
          { label: "USDC", value: 72 }, { label: "Solana", value: 63 }, { label: "TRON", value: 32 }, { label: "Figure Heloc", value: 25 }, { label: "Zcash", value: 21 },
        ],
        insight: "Bitcoin alone is about two thirds of the top-10 market cap.",
      },
      {
        id: "change", label: "24h change", unit: "%", decimals: 2, diverging: true,
        rows: [
          { label: "Zcash", value: 3.59 }, { label: "Solana", value: 0.94 }, { label: "BNB", value: 0.93 }, { label: "XRP", value: 0.58 }, { label: "Ethereum", value: 0.1 },
          { label: "USDC", value: -0.01 }, { label: "Tether", value: -0.02 }, { label: "TRON", value: -0.06 }, { label: "Bitcoin", value: -0.17 }, { label: "Figure Heloc", value: -1.71 },
        ],
        insight: "Zcash moved the most on average (+3.59%), while Figure Heloc fell the most (-1.71%).",
      },
      {
        id: "volume", label: "Volume", unit: "B", prefix: "$", decimals: 2,
        rows: [
          { label: "Tether", value: 46.42 }, { label: "Bitcoin", value: 24.66 }, { label: "USDC", value: 16.31 }, { label: "Ethereum", value: 9.29 }, { label: "Solana", value: 2.32 },
          { label: "XRP", value: 1.26 }, { label: "Zcash", value: 0.7 }, { label: "BNB", value: 0.63 }, { label: "TRON", value: 0.3 }, { label: "Figure Heloc", value: 0.02 },
        ],
        insight: "Stablecoins Tether and USDC trade as much as Bitcoin does, ranking in the top three by average volume.",
      },
    ],
    donut: {
      title: "Market cap share",
      rows: [
        { label: "Bitcoin", value: 1669 }, { label: "Ethereum", value: 299 }, { label: "Tether", value: 183 }, { label: "BNB", value: 97 }, { label: "XRP", value: 84 },
        { label: "Others", value: 213 },
      ],
    },
  },
];
