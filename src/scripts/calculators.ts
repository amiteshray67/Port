const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

function number(id: string): number {
  const input = document.querySelector<HTMLInputElement>(`#${id}`);
  const value = Number(input?.value ?? 0);
  return Number.isFinite(value) ? value : 0;
}

function text(id: string, value: string): void {
  const element = document.querySelector<HTMLElement>(`#${id}`);
  if (element) element.textContent = value;
}

function money(value: number): string {
  if (!Number.isFinite(value)) return "₹0";
  return currency.format(Math.round(value));
}

function monthlyInvestment(
  target: number,
  currentFutureValue: number,
  annualReturn: number,
  months: number
): number {
  const gap = Math.max(0, target - currentFutureValue);
  if (gap <= 0 || months <= 0) return 0;

  const monthlyRate = annualReturn / 100 / 12;
  if (monthlyRate === 0) return gap / months;

  const factor = ((1 + monthlyRate) ** months - 1) / monthlyRate;
  return factor > 0 ? gap / factor : 0;
}

function calculateEmi(): void {
  const principal = Math.max(0, number("emi-principal"));
  const annualRate = Math.max(0, number("emi-rate"));
  const months = Math.max(1, Math.round(number("emi-years") * 12));
  const monthlyRate = annualRate / 100 / 12;

  const emi = monthlyRate === 0
    ? principal / months
    : principal *
      monthlyRate *
      (1 + monthlyRate) ** months /
      ((1 + monthlyRate) ** months - 1);

  const total = emi * months;
  const interest = total - principal;

  text("emi-monthly", money(emi));
  text("emi-interest", money(interest));
  text("emi-total", money(total));

  const schedule = document.querySelector<HTMLTableSectionElement>("#emi-schedule");
  if (!schedule) return;

  let balance = principal;
  const rows: string[] = [];

  for (let month = 1; month <= Math.min(months, 12); month += 1) {
    const opening = balance;
    const interestPart = opening * monthlyRate;
    const principalPart = Math.min(opening, Math.max(0, emi - interestPart));
    balance = Math.max(0, opening - principalPart);

    rows.push(`
      <tr>
        <td class="m">${month}</td>
        <td>${money(opening)}</td>
        <td>${money(principalPart)}</td>
        <td>${money(interestPart)}</td>
        <td>${money(balance)}</td>
      </tr>
    `);
  }

  schedule.innerHTML = rows.join("");
}

function calculateNpv(): void {
  const price = Math.max(0, number("npv-price"));
  const costs = Math.max(0, number("npv-costs"));
  const monthlyRent = Math.max(0, number("npv-rent"));
  const monthlyExpenses = Math.max(0, number("npv-expenses"));
  const rentGrowth = number("npv-rent-growth") / 100;
  const appreciation = number("npv-appreciation") / 100;
  const discountRate = Math.max(0, number("npv-discount")) / 100;
  const years = Math.max(1, Math.round(number("npv-years")));
  const sellingCost = Math.max(0, number("npv-selling-cost")) / 100;

  let presentValueInflows = 0;

  for (let year = 1; year <= years; year += 1) {
    const annualRent = monthlyRent * 12 * (1 + rentGrowth) ** (year - 1);
    const annualExpenses = monthlyExpenses * 12;
    const annualNetCashFlow = annualRent - annualExpenses;
    presentValueInflows += annualNetCashFlow / (1 + discountRate) ** year;
  }

  const grossTerminalValue = price * (1 + appreciation) ** years;
  const netTerminalValue = grossTerminalValue * (1 - sellingCost);
  presentValueInflows += netTerminalValue / (1 + discountRate) ** years;

  const initialOutflow = price + costs;
  const npv = presentValueInflows - initialOutflow;

  text("npv-result", money(npv));
  text("npv-terminal", money(netTerminalValue));
  text("npv-inflows", money(presentValueInflows));

  const label = document.querySelector<HTMLElement>("#npv-label");
  if (label) {
    if (npv > 0) {
      label.textContent = "Positive under these assumptions";
      label.style.color = "var(--green)";
    } else if (npv < 0) {
      label.textContent = "Negative under these assumptions";
      label.style.color = "var(--red)";
    } else {
      label.textContent = "Approximately break-even";
      label.style.color = "var(--muted)";
    }
  }
}

function calculateRetirement(): void {
  const age = Math.max(0, number("retire-age"));
  const retirementAge = Math.max(age + 1, number("retire-at"));
  const planningAge = Math.max(retirementAge + 1, number("retire-life"));
  const currentExpense = Math.max(0, number("retire-expense"));
  const currentSavings = Math.max(0, number("retire-current"));
  const inflation = Math.max(0, number("retire-inflation")) / 100;
  const preReturn = Math.max(0, number("retire-return-pre")) / 100;
  const postReturn = Math.max(0, number("retire-return-post")) / 100;

  const yearsToRetirement = retirementAge - age;
  const retirementYears = planningAge - retirementAge;
  const monthsToRetirement = Math.round(yearsToRetirement * 12);
  const retirementMonths = Math.round(retirementYears * 12);

  const futureMonthlyExpense =
    currentExpense * (1 + inflation) ** yearsToRetirement;

  const monthlyPostReturn = postReturn / 12;
  const monthlyInflation = inflation / 12;
  const realMonthlyReturn =
    (1 + monthlyPostReturn) / (1 + monthlyInflation) - 1;

  let corpus: number;

  if (Math.abs(realMonthlyReturn) < 0.0000001) {
    corpus = futureMonthlyExpense * retirementMonths;
  } else {
    corpus =
      futureMonthlyExpense *
      (1 - (1 + realMonthlyReturn) ** -retirementMonths) /
      realMonthlyReturn;
  }

  const currentFutureValue =
    currentSavings * (1 + preReturn) ** yearsToRetirement;

  const monthlyRequired = monthlyInvestment(
    corpus,
    currentFutureValue,
    preReturn * 100,
    monthsToRetirement
  );

  text("retire-future-expense", money(futureMonthlyExpense));
  text("retire-corpus", money(corpus));
  text("retire-current-fv", money(currentFutureValue));
  text("retire-monthly", money(monthlyRequired));
}

function calculateGoal(): void {
  const currentGoalValue = Math.max(0, number("goal-value"));
  const years = Math.max(1, number("goal-years"));
  const inflation = Math.max(0, number("goal-inflation")) / 100;
  const annualReturn = Math.max(0, number("goal-return")) / 100;
  const currentSavings = Math.max(0, number("goal-current"));

  const futureGoal = currentGoalValue * (1 + inflation) ** years;
  const currentFutureValue = currentSavings * (1 + annualReturn) ** years;
  const gap = Math.max(0, futureGoal - currentFutureValue);

  const monthlyRequired = monthlyInvestment(
    futureGoal,
    currentFutureValue,
    annualReturn * 100,
    Math.round(years * 12)
  );

  text("goal-future", money(futureGoal));
  text("goal-current-fv", money(currentFutureValue));
  text("goal-gap", money(gap));
  text("goal-monthly", money(monthlyRequired));
}

const calculators: Record<string, () => void> = {
  emi: calculateEmi,
  npv: calculateNpv,
  retire: calculateRetirement,
  goal: calculateGoal
};

function activateCalculator(id: string): void {
  const safeId = calculators[id] ? id : "emi";

  document.querySelectorAll<HTMLButtonElement>("[data-calc-tab]").forEach((tab) => {
    const active = tab.dataset.calcTab === safeId;
    tab.classList.toggle("primary", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
    tab.tabIndex = active ? 0 : -1;
  });

  document.querySelectorAll<HTMLElement>("[data-calc-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.calcPanel !== safeId;
  });

  calculators[safeId]();
}

document.querySelectorAll<HTMLButtonElement>("[data-calc-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    activateCalculator(button.dataset.calcTab || "emi");
  });
});

Object.entries(calculators).forEach(([id, calculate]) => {
  const form = document.querySelector<HTMLFormElement>(`#${id}-form`);
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    calculate();
  });

  form?.addEventListener("input", calculate);
});

const url = new URL(location.href);
const queryTool = url.searchParams.get("tool");
const hashTool = location.hash.match(/[?&]tool=(emi|npv|retire|goal)/i)?.[1];
const initialTool = (queryTool || hashTool || "emi").toLowerCase();

activateCalculator(initialTool);

if (location.hash.startsWith("#tools")) {
  window.setTimeout(() => {
    document.querySelector("#tools")?.scrollIntoView({ block: "start" });
  }, 50);
}
