const companies = [
  {
    id: "coal",
    name: "Banpu Coal Resources",
    business: "Coal mining",
    revenue: 1450,
    ebitda: 410,
    capex: 190,
    margin: 28.3,
    role: "Cash engine for near-term funding",
    sensitivities: {
      coalPrice: 1.1,
      powerAvailability: 0,
      gasSpread: 0,
      renewableOutput: 0,
      efficiency: 0.45,
    },
  },
  {
    id: "power",
    name: "Banpu Thermal Power",
    business: "Power plant",
    revenue: 1180,
    ebitda: 295,
    capex: 140,
    margin: 25,
    role: "Stable contracted earnings base",
    sensitivities: {
      coalPrice: -0.18,
      powerAvailability: 0.85,
      gasSpread: 0,
      renewableOutput: 0,
      efficiency: 0.3,
    },
  },
  {
    id: "gas",
    name: "Banpu Gas & LNG",
    business: "Gas",
    revenue: 920,
    ebitda: 165,
    capex: 105,
    margin: 17.9,
    role: "Transition fuel and portfolio balancing",
    sensitivities: {
      coalPrice: 0,
      powerAvailability: 0,
      gasSpread: 0.95,
      renewableOutput: 0,
      efficiency: 0.28,
    },
  },
  {
    id: "renewable",
    name: "Banpu Renewables",
    business: "Renewable energy",
    revenue: 640,
    ebitda: 245,
    capex: 220,
    margin: 38.3,
    role: "Growth platform with transition premium",
    sensitivities: {
      coalPrice: 0,
      powerAvailability: 0,
      gasSpread: 0,
      renewableOutput: 1.25,
      efficiency: 0.22,
    },
  },
  {
    id: "energyx",
    name: "Banpu Energy Solutions",
    business: "Integrated energy services",
    revenue: 430,
    ebitda: 72,
    capex: 55,
    margin: 16.7,
    role: "Customer-facing growth adjacency",
    sensitivities: {
      coalPrice: 0,
      powerAvailability: 0.2,
      gasSpread: 0.15,
      renewableOutput: 0.35,
      efficiency: 0.5,
    },
  },
];

const controlsConfig = [
  {
    key: "ebitdaTargetGrowth",
    label: "EBITDA growth target",
    min: 0,
    max: 20,
    step: 1,
    suffix: "%",
  },
  {
    key: "coalPrice",
    label: "Coal price change",
    min: -20,
    max: 20,
    step: 1,
    suffix: "%",
  },
  {
    key: "powerAvailability",
    label: "Power plant availability change",
    min: -6,
    max: 6,
    step: 0.5,
    suffix: " ppt",
  },
  {
    key: "gasSpread",
    label: "Gas spread change",
    min: -15,
    max: 15,
    step: 1,
    suffix: "%",
  },
  {
    key: "renewableOutput",
    label: "Renewable output change",
    min: -12,
    max: 12,
    step: 1,
    suffix: "%",
  },
  {
    key: "efficiency",
    label: "Group efficiency improvement",
    min: 0,
    max: 8,
    step: 0.5,
    suffix: "%",
  },
  {
    key: "growthCapex",
    label: "Incremental growth capex budget",
    min: 0,
    max: 300,
    step: 10,
    suffix: " $m",
  },
  {
    key: "transitionTilt",
    label: "Portfolio tilt: cash now vs transition",
    min: 0,
    max: 100,
    step: 5,
    suffix: "",
  },
  {
    key: "riskAppetite",
    label: "Risk appetite",
    min: 0,
    max: 100,
    step: 5,
    suffix: "",
  },
];

const presets = {
  base: {
    ebitdaTargetGrowth: 8,
    coalPrice: 2,
    powerAvailability: 1,
    gasSpread: 3,
    renewableOutput: 4,
    efficiency: 2,
    growthCapex: 180,
    transitionTilt: 60,
    riskAppetite: 45,
  },
  upside: {
    ebitdaTargetGrowth: 12,
    coalPrice: 8,
    powerAvailability: 3,
    gasSpread: 7,
    renewableOutput: 8,
    efficiency: 3,
    growthCapex: 250,
    transitionTilt: 70,
    riskAppetite: 65,
  },
  downside: {
    ebitdaTargetGrowth: 5,
    coalPrice: -10,
    powerAvailability: -2,
    gasSpread: -6,
    renewableOutput: -4,
    efficiency: 1,
    growthCapex: 90,
    transitionTilt: 50,
    riskAppetite: 25,
  },
};

const levers = [
  {
    name: "Renewable repowering and storage bundle",
    company: "Banpu Renewables",
    capexUnit: 60,
    ebitdaUplift: 14,
    risk: 0.18,
    transitionScore: 1,
    cashScore: 0.45,
    rationale:
      "Adds dependable EBITDA with better multiple quality and improves the group transition narrative.",
  },
  {
    name: "Thermal reliability upgrade",
    company: "Banpu Thermal Power",
    capexUnit: 45,
    ebitdaUplift: 11,
    risk: 0.25,
    transitionScore: 0.3,
    cashScore: 0.8,
    rationale:
      "Lowers outage risk and protects contracted earnings, especially when availability is under pressure.",
  },
  {
    name: "Gas portfolio hedging and LNG optimization",
    company: "Banpu Gas & LNG",
    capexUnit: 35,
    ebitdaUplift: 8,
    risk: 0.22,
    transitionScore: 0.55,
    cashScore: 0.75,
    rationale:
      "Improves spread capture and supports portfolio flexibility between coal and renewable volatility.",
  },
  {
    name: "Mine productivity and strip-ratio program",
    company: "Banpu Coal Resources",
    capexUnit: 40,
    ebitdaUplift: 10,
    risk: 0.35,
    transitionScore: 0.1,
    cashScore: 0.9,
    rationale:
      "Best short-cycle cash lever if coal pricing remains supportive, but it increases fossil earnings mix.",
  },
  {
    name: "C&I rooftop solar and energy services expansion",
    company: "Banpu Energy Solutions",
    capexUnit: 30,
    ebitdaUplift: 6.5,
    risk: 0.28,
    transitionScore: 0.75,
    cashScore: 0.55,
    rationale:
      "Smaller absolute uplift but builds customer stickiness and creates cross-sell opportunities.",
  },
];

const state = { ...presets.base };

const els = {
  overviewCards: document.getElementById("overviewCards"),
  companyTableBody: document.getElementById("companyTableBody"),
  controls: document.getElementById("controls"),
  scenarioCards: document.getElementById("scenarioCards"),
  mixBars: document.getElementById("mixBars"),
  mixLabel: document.getElementById("mixLabel"),
  bridgeList: document.getElementById("bridgeList"),
  optimizationSummary: document.getElementById("optimizationSummary"),
  optimizationList: document.getElementById("optimizationList"),
  managementNarrative: document.getElementById("managementNarrative"),
  decisionMemory: document.getElementById("decisionMemory"),
};

function formatMoney(value) {
  return `$${value.toFixed(0)}m`;
}

function formatPct(value) {
  return `${value.toFixed(1)}%`;
}

function setPreset(name) {
  Object.assign(state, presets[name]);
  renderControls();
  renderAll();
}

function sumBy(items, field) {
  return items.reduce((sum, item) => sum + item[field], 0);
}

function getBaseline() {
  const revenue = sumBy(companies, "revenue");
  const ebitda = sumBy(companies, "ebitda");
  const capex = sumBy(companies, "capex");
  const margin = (ebitda / revenue) * 100;
  return { revenue, ebitda, capex, margin };
}

function projectCompany(company) {
  const driverEffect =
    state.coalPrice * company.sensitivities.coalPrice +
    state.powerAvailability * company.sensitivities.powerAvailability +
    state.gasSpread * company.sensitivities.gasSpread +
    state.renewableOutput * company.sensitivities.renewableOutput +
    state.efficiency * company.sensitivities.efficiency;

  const ebitdaDelta = company.ebitda * (driverEffect / 100);
  const revenueDelta = company.revenue * ((driverEffect * 0.55) / 100);
  return {
    ...company,
    projectedRevenue: company.revenue + revenueDelta,
    projectedEbitda: company.ebitda + ebitdaDelta,
    ebitdaDelta,
  };
}

function optimizeLevers(projected) {
  const tilt = state.transitionTilt / 100;
  const riskAllowance = state.riskAppetite / 100;
  let remainingCapex = state.growthCapex;
  const prioritized = levers
    .map((lever) => {
      const score =
        (lever.ebitdaUplift / lever.capexUnit) *
        (lever.cashScore * (1 - tilt) + lever.transitionScore * tilt) *
        (1 - lever.risk * (1 - riskAllowance));
      return { ...lever, score };
    })
    .sort((a, b) => b.score - a.score);

  const selected = [];
  let optimizationEbitda = 0;

  prioritized.forEach((lever) => {
    if (remainingCapex < lever.capexUnit) {
      return;
    }

    const maxUnits = Math.floor(remainingCapex / lever.capexUnit);
    const recommendedUnits = Math.max(1, Math.min(maxUnits, lever.name.includes("Renewable") ? 2 : 1));
    const allocatedCapex = recommendedUnits * lever.capexUnit;
    const uplift = recommendedUnits * lever.ebitdaUplift;
    remainingCapex -= allocatedCapex;
    optimizationEbitda += uplift;

    selected.push({
      ...lever,
      recommendedUnits,
      allocatedCapex,
      uplift,
      payback: allocatedCapex / uplift,
    });
  });

  const projectedTotal = sumBy(projected, "projectedEbitda");
  const baseline = getBaseline();
  return {
    selected,
    remainingCapex,
    optimizationEbitda,
    optimizedEbitda: projectedTotal + optimizationEbitda,
    targetEbitda: baseline.ebitda * (1 + state.ebitdaTargetGrowth / 100),
  };
}

function buildScenario() {
  const projected = companies.map(projectCompany);
  const revenue = sumBy(projected, "projectedRevenue");
  const ebitda = sumBy(projected, "projectedEbitda");
  const capex = sumBy(companies, "capex") + state.growthCapex;
  const margin = (ebitda / revenue) * 100;
  const baseline = getBaseline();
  const optimization = optimizeLevers(projected);
  const gapToTarget = optimization.optimizedEbitda - optimization.targetEbitda;

  const drivers = [
    {
      label: "Market and operating drivers",
      value: ebitda - baseline.ebitda,
      note: "Impact from price, availability, spread, output, and efficiency assumptions.",
    },
    {
      label: "Optimization levers",
      value: optimization.optimizationEbitda,
      note: "Incremental EBITDA from selected capital and operating initiatives.",
    },
    {
      label: "Gap to target",
      value: gapToTarget,
      note:
        gapToTarget >= 0
          ? "Scenario clears the target with management buffer."
          : "Scenario still misses the target and needs extra intervention.",
    },
  ];

  return {
    baseline,
    projected,
    revenue,
    ebitda,
    capex,
    margin,
    optimization,
    gapToTarget,
    drivers,
  };
}

function renderOverview() {
  const baseline = getBaseline();
  const cards = [
    ["Revenue", formatMoney(baseline.revenue), "Five-company mock consolidated view"],
    ["EBITDA", formatMoney(baseline.ebitda), "Baseline before next-year assumptions"],
    ["EBITDA Margin", formatPct(baseline.margin), "Quality of earnings across the portfolio"],
    ["Capex", formatMoney(baseline.capex), "Current-year maintenance and committed growth"],
    ["Portfolio Mix", "Coal + power 65%", "Cash engines remain dominant in the base year"],
  ];

  els.overviewCards.innerHTML = cards
    .map(
      ([label, value, note]) => `
        <article class="metric-card">
          <span class="label">${label}</span>
          <strong>${value}</strong>
          <span class="small">${note}</span>
        </article>
      `,
    )
    .join("");

  els.companyTableBody.innerHTML = companies
    .map(
      (company) => `
        <tr>
          <td><strong>${company.name}</strong></td>
          <td>${company.business}</td>
          <td>${formatMoney(company.revenue)}</td>
          <td>${formatMoney(company.ebitda)}</td>
          <td>${formatPct(company.margin)}</td>
          <td>${formatMoney(company.capex)}</td>
          <td>${company.role}</td>
        </tr>
      `,
    )
    .join("");
}

function renderControls() {
  els.controls.innerHTML = controlsConfig
    .map((config) => {
      const value = state[config.key];
      const displayValue =
        config.key === "transitionTilt"
          ? `${value} / 100`
          : config.key === "riskAppetite"
            ? `${value} / 100`
            : `${value}${config.suffix}`;

      return `
        <div class="control">
          <label for="${config.key}">
            <span>${config.label}</span>
            <strong>${displayValue}</strong>
          </label>
          <input
            id="${config.key}"
            type="range"
            min="${config.min}"
            max="${config.max}"
            step="${config.step}"
            value="${value}"
            data-key="${config.key}"
          />
        </div>
      `;
    })
    .join("");

  document.querySelectorAll(".control input").forEach((input) => {
    input.addEventListener("input", (event) => {
      const { key } = event.target.dataset;
      state[key] = Number(event.target.value);
      renderAll();
      renderControls();
    });
  });
}

function renderScenario() {
  const scenario = buildScenario();
  const baseline = scenario.baseline;
  const targetGrowth = ((scenario.optimization.optimizedEbitda / baseline.ebitda) - 1) * 100;
  const cards = [
    [
      "Projected EBITDA",
      formatMoney(scenario.optimization.optimizedEbitda),
      `${targetGrowth >= 0 ? "+" : ""}${formatPct(targetGrowth)} vs baseline`,
    ],
    ["Projected Revenue", formatMoney(scenario.revenue), `${formatPct(((scenario.revenue / baseline.revenue) - 1) * 100)} vs baseline`],
    ["Target EBITDA", formatMoney(scenario.optimization.targetEbitda), `Target growth set at ${state.ebitdaTargetGrowth}%`],
    [
      "Gap to target",
      `${scenario.gapToTarget >= 0 ? "+" : ""}${formatMoney(scenario.gapToTarget)}`,
      scenario.gapToTarget >= 0 ? "Target covered" : "Additional action required",
    ],
  ];

  els.scenarioCards.innerHTML = cards
    .map(
      ([label, value, note]) => `
        <article class="metric-card">
          <span class="label">${label}</span>
          <strong>${value}</strong>
          <span class="small">${note}</span>
        </article>
      `,
    )
    .join("");

  const totalProjectedEbitda = sumBy(scenario.projected, "projectedEbitda");
  els.mixLabel.textContent = `${formatMoney(totalProjectedEbitda)} before optimization`;
  els.mixBars.innerHTML = scenario.projected
    .sort((a, b) => b.projectedEbitda - a.projectedEbitda)
    .map((company) => {
      const share = (company.projectedEbitda / totalProjectedEbitda) * 100;
      return `
        <div class="mix-item">
          <div class="bridge-top">
            <strong>${company.business}</strong>
            <span>${formatMoney(company.projectedEbitda)} | ${formatPct(share)}</span>
          </div>
          <div class="mix-track">
            <div class="mix-fill" style="width:${share}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");

  els.bridgeList.innerHTML = scenario.drivers
    .map(
      (driver) => `
        <article class="bridge-item">
          <div class="bridge-top">
            <strong>${driver.label}</strong>
            <span class="${driver.value >= 0 ? "delta-positive" : "delta-negative"}">
              ${driver.value >= 0 ? "+" : ""}${formatMoney(driver.value)}
            </span>
          </div>
          <p>${driver.note}</p>
        </article>
      `,
    )
    .join("");

  return scenario;
}

function renderOptimization(scenario) {
  const targetCovered = scenario.gapToTarget >= 0;
  els.optimizationSummary.innerHTML = `
    <span class="section-kicker">Optimization Result</span>
    <strong>${targetCovered ? "Target is achievable" : "Target remains stretched"}</strong>
    <p>
      Recommended levers allocate ${formatMoney(state.growthCapex - scenario.optimization.remainingCapex)}
      out of ${formatMoney(state.growthCapex)} and add
      ${formatMoney(scenario.optimization.optimizationEbitda)} EBITDA uplift.
    </p>
  `;

  els.optimizationList.innerHTML = scenario.optimization.selected
    .map(
      (lever) => `
        <article class="optimization-item">
          <div class="opt-top">
            <strong>${lever.name}</strong>
            <span class="tag">${formatMoney(lever.allocatedCapex)} capex</span>
          </div>
          <p>${lever.rationale}</p>
          <div class="bridge-top">
            <span>${lever.company}</span>
            <span class="delta-positive">+${formatMoney(lever.uplift)} EBITDA | ${lever.payback.toFixed(1)}y payback</span>
          </div>
        </article>
      `,
    )
    .join("");

  const dominantRisk =
    state.coalPrice < 0
      ? "coal-price downside reducing cash generation from the mining platform"
      : state.powerAvailability < 0
        ? "thermal availability pressure weakening the stable earnings base"
        : "execution slippage on growth capex timing";

  els.managementNarrative.innerHTML = `
    <span class="section-kicker">Management Narrative</span>
    <strong>${targetCovered ? "Management can support the target with a balanced portfolio case." : "Management should position the target as conditional rather than committed."}</strong>
    <p>
      The model suggests next-year EBITDA can move to
      <strong>${formatMoney(scenario.optimization.optimizedEbitda)}</strong>,
      versus a target of <strong>${formatMoney(scenario.optimization.targetEbitda)}</strong>.
      The strongest value pool comes from
      <strong>${scenario.optimization.selected[0]?.name || "core operations"}</strong>,
      while the main pressure point is <strong>${dominantRisk}</strong>.
    </p>
    <ul>
      <li>Why this matters: it links target ambition to specific market and operating assumptions instead of a top-down number.</li>
      <li>Reasonable basis: cash-heavy businesses fund reliability and transition levers, while higher-quality renewable EBITDA improves message quality to management and investors.</li>
      <li>Suggested communication: present one base case, one downside guardrail, and one upside acceleration case with explicit trigger points for capex release.</li>
    </ul>
  `;

  els.decisionMemory.innerHTML = `
    <span class="section-kicker">Decision Memory Structure</span>
    <p><strong>Input context:</strong> Five mock sister companies in the energy portfolio with management focused on next-year EBITDA growth.</p>
    <p><strong>Evidence sources:</strong> Mock financial baseline, user scenario inputs, and risk-adjusted capex lever assumptions.</p>
    <p><strong>Interpretation logic:</strong> Consolidate baseline, apply business-specific sensitivities, then rank levers by EBITDA per capex adjusted for transition tilt and risk appetite.</p>
    <p><strong>Assumptions:</strong> No M&A, no major regulatory shock, and operating conditions move within the selected scenario ranges.</p>
    <p><strong>Risks:</strong> Commodity reversals, delayed project COD, plant outage events, and over-reliance on coal cash generation.</p>
    <p><strong>Recommended action:</strong> Use this as an L1 planning pack for management discussion, then replace mock data with actual monthly and budget figures before target sign-off.</p>
  `;
}

function renderAll() {
  const scenario = renderScenario();
  renderOptimization(scenario);
}

document.querySelectorAll(".preset-btn").forEach((button) => {
  button.addEventListener("click", () => setPreset(button.dataset.preset));
});

renderOverview();
renderControls();
renderAll();
