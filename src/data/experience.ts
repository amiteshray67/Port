export type ExperienceItem = {
  n: string;
  period: string;
  sub: string;
  title: string;
  role: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    n: "01",
    period: "CURRENT",
    sub: "Arcesium · Middle Office",
    title: "Finance Analyst, Middle Office (Markets) — Arcesium",
    role: "Rates · Fixed Income · Trade Lifecycle · Client Support",
    bullets: [
      "Managed Middle Office operations for <b>4 hedge fund clients</b> during US market hours in a follow-the-sun model.",
      "Handled <b>swaps, swaptions, FX options and credit facilities</b> from booking to settlement.",
      "Resolved trade kickouts, reference-data issues and security-master setup while maintaining <b>100% SLA adherence</b>.",
      "Primary point of contact for <b>live market requests, trade amendments and query remediation</b> with Front Office desks.",
      "Ensured accurate <b>booking, settlement and risk management</b> for complex Rates products on core systems.",
      "Resolved booking-model discrepancies and supported <b>fund onboarding</b> (reference data and security master) with Technology and Ops teams.",
      "<b>Trained and mentored</b> a junior analyst on night-shift operations: trade processing and escalation protocols."
    ]
  },
  {
    n: "02",
    period: "AUTOMATION",
    sub: "AI · Python · VBA",
    title: "Operational Automation",
    role: "Six AI agents · BAU · Security creation",
    bullets: [
      "Built <b>6 AI agents</b> for BAU and security-creation processes.",
      "Saved up to <b>70% billable hours</b> in selected workflows.",
      "Automated FX-rate computation and catastrophe-bond creation, cutting manual effort by <b>20%</b>.",
      "Tools: <b>Python, Excel/VBA and LLM tooling</b> used to turn repetitive checks into reviewable workflows.",
      "Hands-on with <b>Claude Code, Hermes Agent, n8n workflows and agentic workflows</b> for building and orchestrating AI-assisted processes.",
      "Owning an <b>AI-based ticket-management implementation</b> across allotted clients (ongoing three-month project)."
    ]
  },
  {
    n: "03",
    period: "2024–2025",
    sub: "Bloomberg Champion",
    title: "Bloomberg Champion — TAPMI",
    role: "One of 3 champions from a 500+ student cohort",
    bullets: [
      "Trained <b>700+ students</b> on Bloomberg Terminal workflows.",
      "Supported <b>500+ BMC and ESG certification</b> completions.",
      "First runner-up in the TAPMI Bloomberg Olympiad 2025.",
      "Assisted faculty in pulling Bloomberg Terminal data and insights for academic research."
    ]
  },
  {
    n: "04",
    period: "EQUITY",
    sub: "Research · Portfolio",
    title: "Equity Research Lead — Student-Managed Portfolio",
    role: "₹48 lakh AUM · 56 analysts",
    bullets: [
      "Managed a <b>₹48 lakh AUM</b> student portfolio with 56 analysts.",
      "Achieved <b>24% average return</b> with <b>0.79 beta</b> in an academic setting.",
      "Authored FMCG research generating <b>16% return in seven months</b> as a historical academic exercise."
    ]
  },
  {
    n: "05",
    period: "BUSINESS",
    sub: "Research · Automation",
    title: "Business Research & Automation",
    role: "Market research · Zapier · Payment rails",
    bullets: [
      "Executed secondary market research to refine client-acquisition strategy.",
      "Designed a Zapier workflow cutting manual work <b>70%</b> and operating cost <b>83%</b>.",
      "Compared <b>7+ payment rails</b> to select an optimal revenue-operations option."
    ]
  },
  {
    n: "06",
    period: "RECOGNITION",
    sub: "Competitions · Certifications",
    title: "Competitions & Certifications",
    role: "Case competitions · Process improvement · Market data",
    bullets: [
      "Runner-up at <b>PRACHAAR (GIM)</b> and <b>SAUDAKAR (NIBM)</b>; winner at <b>Pinnacle Pitch (TAPMI)</b>.",
      "Inducted into the <b>TAPMI Achiever's Club</b> for national-level competition results.",
      "<b>KPMG Six Sigma Green Belt</b>, LSEG Workspace, Bloomberg Market Concepts and ESG, NISM Equity Derivatives and Research Analyst."
    ]
  }
];
