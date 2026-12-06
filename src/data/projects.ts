export type ProjectItem = {
  code: string;
  title: string;
  text: string;
  foot: string;
};

export const projects: ProjectItem[] = [
  {
    code: "VALUATION · 2024 · ACADEMIC",
    title: "Equity valuation methodology build",
    text:
      "A full DCF with multi-year forecasting plus a relative valuation cross-check on a listed Indian auto manufacturer, built as a 2024 academic exercise. Method and sensitivity analysis only; no price conclusion is published.",
    foot: "DCF · Relative · Sensitivity"
  },
  {
    code: "CFA RESEARCH · 2024",
    title: "CFA Research Competition",
    text:
      "Represented TAPMI and secured first place among 18 intra-college research teams on report quality, pitch and defence.",
    foot: "Report · Pitch · Defence"
  },
  {
    code: "RECOGNITION · 2025",
    title: "Bloomberg Champion",
    text:
      "One of three Bloomberg Champions from a 500+ student cohort, driving Terminal training and certification throughput.",
    foot: "Terminal · BMC · ESG"
  },
  {
    code: "AUTOMATION · OPS",
    title: "AI agents for Middle Office",
    text:
      "Six AI agents across BAU, ticketing and security creation, paired with Python and VBA automation of FX-rate computation and catastrophe-bond setup.",
    foot: "Python · VBA · Claude"
  }
];
