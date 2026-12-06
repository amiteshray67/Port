export type ToolItem = {
  id: "emi" | "npv" | "retire" | "goal";
  code: string;
  title: string;
  text: string;
};

export const tools: ToolItem[] = [
  {
    id: "emi",
    code: "TOOL 01 · EMI",
    title: "EMI Calculator",
    text: "Fixed monthly loan payment, total interest and a simple amortisation view."
  },
  {
    id: "npv",
    code: "TOOL 02 · NPV",
    title: "Real Estate NPV",
    text: "Test whether rent plus appreciation justify the investment at your required return."
  },
  {
    id: "retire",
    code: "TOOL 03 · RETIRE",
    title: "Retirement Planner",
    text: "Inflation-adjusted corpus and the recurring investment needed to reach it."
  },
  {
    id: "goal",
    code: "TOOL 04 · GOAL",
    title: "Goal-Based Planner",
    text: "Turn a future target into a monthly savings requirement."
  }
];
