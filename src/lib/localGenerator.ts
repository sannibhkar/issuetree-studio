import { CaseStudy, TemplateType, TreeNode } from "@/types/case";

function detectTemplate(prompt: string, requested?: TemplateType): TemplateType {
  if (requested) return requested;
  const p = prompt.toLowerCase();
  if (p.includes("tat") || p.includes("delay") || p.includes("bottleneck") || p.includes("wait") || p.includes("sla") || p.includes("cycle") || p.includes("ops")) {
    return "operations";
  }
  if (p.includes("enter") || p.includes("launch") || p.includes("expand") || p.includes("new market") || p.includes("tier-2")) {
    return "market_entry";
  }
  if (p.includes("acquir") || p.includes("m&a") || p.includes("merger") || p.includes("target") || p.includes("buy")) {
    return "ma";
  }
  if (p.includes("price") || p.includes("discount") || p.includes("tier") || p.includes("aov") || p.includes("monetiz")) {
    return "pricing";
  }
  return "profitability";
}

function makeShortTitle(prompt: string): string {
  const cleaned = prompt.trim().replace(/\s+/g, " ");
  if (cleaned.length <= 68) return cleaned;
  return cleaned.slice(0, 65).trimEnd() + "…";
}

export function generateLocalCaseStudy(
  prompt: string,
  requestedTemplate?: TemplateType
): CaseStudy {
  const template = detectTemplate(prompt, requestedTemplate);
  const title = makeShortTitle(prompt);
  const id = `custom-${Date.now()}`;

  const labelMap: Record<TemplateType, string> = {
    profitability: "Profitability Turnaround",
    market_entry: "Market Entry Assessment",
    ma: "M&A Value Screen",
    pricing: "Pricing & Realization",
    operations: "Operations / DMAIC",
  };

  const rootNode: TreeNode = {
    id: `${id}-root`,
    label: title,
    description: `MECE ${labelMap[template]} decomposition synthesized automatically from your custom business problem.`,
    level: 0,
    status: "priority",
    impactWeight: 10,
    isExpanded: true,
    children: [
      {
        id: `${id}-b1`,
        label:
          template === "operations"
            ? "Queue Wait & Flow Bottlenecks"
            : template === "market_entry"
            ? "Market Attractiveness & Demand Density"
            : "Top-Line Realization & Mix Quality",
        description: "Primary external/commercial driver bucket ordered by expected impact weight.",
        level: 1,
        status: "priority",
        impactWeight: 9,
        isExpanded: true,
        children: [
          {
            id: `${id}-d1`,
            label:
              template === "operations"
                ? "Constraint Stage Queue Aging"
                : "Price / Margin Leakage by Segment",
            description: "Isolate the bottom-quartile cohorts driving disproportionate variance.",
            level: 2,
            status: "priority",
            impactWeight: 9,
            isExpanded: true,
            children: [
              {
                id: `${id}-h1`,
                label:
                  template === "operations"
                    ? "Two manual approval stages drive >65% of total end-to-end wait time"
                    : "Bottom-quartile accounts/segments erode >280 bps via unapproved leakage",
                description: "Quantify concentration using Pareto segmentation over the trailing 4 quarters.",
                level: 3,
                status: "testing",
                impactWeight: 9,
                owner: "Lead Analyst",
                metricTag: "High Impact",
                confidence: 82,
                sqlEvidence: {
                  tableName: "fact_case_performance_fy25",
                  executionMs: 284,
                  rowsScanned: "640K records",
                  verdict: "confirms",
                  defaultConfidence: 82,
                  quantifiedImpact: "+$4.2M annualized upside",
                  verdictSummary:
                    "Top 2 segments contribute 69% of observed variance against target benchmark—confirming concentrated root cause.",
                  chartType: "bar",
                  chartTitle: "Variance vs. Target Benchmark by Segment",
                  chartXKey: "segment",
                  chartYKey: "actual_index",
                  chartYLabel: "Actual Index",
                  chartSecondaryKey: "benchmark_index",
                  chartSecondaryLabel: "Target",
                  query: `WITH seg_summary AS (
  SELECT
    segment_name AS segment,
    COUNT(*) AS volume,
    ROUND(AVG(kpi_actual), 1) AS actual_index,
    ROUND(AVG(kpi_target), 1) AS benchmark_index
  FROM fact_case_performance_fy25
  WHERE trailing_12m = TRUE
  GROUP BY segment_name
)
SELECT
  segment,
  volume,
  actual_index,
  benchmark_index,
  ROUND(actual_index - benchmark_index, 1) AS variance_gap
FROM seg_summary
ORDER BY ABS(actual_index - benchmark_index) DESC;`,
                  columns: ["segment", "volume", "actual_index", "benchmark_index", "variance_gap"],
                  rows: [
                    { segment: "Core Enterprise", volume: 1840, actual_index: 64.2, benchmark_index: 82.0, variance_gap: -17.8 },
                    { segment: "Mid-Market", volume: 3420, actual_index: 71.5, benchmark_index: 82.0, variance_gap: -10.5 },
                    { segment: "Growth Tier", volume: 4910, actual_index: 79.4, benchmark_index: 82.0, variance_gap: -2.6 },
                    { segment: "Strategic Direct", volume: 780, actual_index: 84.1, benchmark_index: 82.0, variance_gap: 2.1 },
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        id: `${id}-b2`,
        label:
          template === "operations"
            ? "Quality & Rework Loops"
            : "Unit Cost & Execution Efficiency",
        description: "Secondary operational lever measuring cost-to-serve, waste, and variable drag.",
        level: 1,
        status: "testing",
        impactWeight: 8,
        isExpanded: true,
        children: [
          {
            id: `${id}-d2`,
            label: "Variable Cost / First-Pass Yield Variance",
            description: "Compare regional/cohort execution against internal top-decile baseline.",
            level: 2,
            status: "testing",
            impactWeight: 8,
            isExpanded: true,
            children: [
              {
                id: `${id}-h2`,
                label: "Exception rework & unindexed variable inputs widen unit cost gap by >11%",
                description: "Benchmark actual cost per unit vs. standard engineered cost.",
                level: 3,
                status: "testing",
                impactWeight: 8,
                owner: "Operations Lead",
                metricTag: "+11.4% gap",
                confidence: 74,
                sqlEvidence: {
                  tableName: "fact_unit_cost_ledger",
                  executionMs: 215,
                  rowsScanned: "412K transactions",
                  verdict: "mixed",
                  defaultConfidence: 74,
                  quantifiedImpact: "+$2.6M cost recovery",
                  verdictSummary:
                    "Variable cost drifted +11.4% in Q2–Q4, concentrated in two regions operating below target utilization.",
                  chartType: "line",
                  chartTitle: "Quarterly Actual vs. Baseline Cost Index",
                  chartXKey: "quarter",
                  chartYKey: "actual_cost",
                  chartYLabel: "Actual Cost Index",
                  chartSecondaryKey: "plan_cost",
                  chartSecondaryLabel: "Plan",
                  query: `SELECT
  quarter,
  ROUND(AVG(actual_unit_cost), 1) AS actual_cost,
  ROUND(AVG(budget_unit_cost), 1) AS plan_cost,
  ROUND((AVG(actual_unit_cost) / AVG(budget_unit_cost) - 1) * 100, 1) AS variance_pct
FROM fact_unit_cost_ledger
GROUP BY quarter
ORDER BY quarter;`,
                  columns: ["quarter", "actual_cost", "plan_cost", "variance_pct"],
                  rows: [
                    { quarter: "Q1", actual_cost: 101.2, plan_cost: 100.0, variance_pct: 1.2 },
                    { quarter: "Q2", actual_cost: 106.5, plan_cost: 100.0, variance_pct: 6.5 },
                    { quarter: "Q3", actual_cost: 111.4, plan_cost: 100.0, variance_pct: 11.4 },
                    { quarter: "Q4", actual_cost: 109.8, plan_cost: 100.0, variance_pct: 9.8 },
                  ],
                },
              },
            ],
          },
        ],
      },
      {
        id: `${id}-b3`,
        label: "Strategic Governance & Controls",
        description: "Incentive alignment, SLA enforcement, and decision-rights cadence.",
        level: 1,
        status: "unexamined",
        impactWeight: 6,
        isExpanded: true,
        children: [
          {
            id: `${id}-d3`,
            label: "Approval Thresholds & Incentive Design",
            description: "Ensure frontline KPIs reward net value rather than raw gross volume.",
            level: 2,
            status: "unexamined",
            impactWeight: 6,
            isExpanded: true,
            children: [
              {
                id: `${id}-h3`,
                label: "Frontline capacity expansion is unnecessary once top-quartile playbooks scale",
                description: "Test hypothesis that best-practice replication closes the remaining gap.",
                level: 3,
                status: "disproved",
                impactWeight: 5,
                owner: "Strategy Desk",
                metricTag: "Rule-out check",
                confidence: 80,
                sqlEvidence: {
                  tableName: "dim_benchmark_spread",
                  executionMs: 148,
                  rowsScanned: "120K rows",
                  verdict: "refutes",
                  defaultConfidence: 80,
                  quantifiedImpact: "Avoid premature CapEx",
                  verdictSummary:
                    "Internal top-quartile teams already achieve 104% of target with identical tooling—confirming execution gap, not headcount deficit.",
                  chartType: "bar",
                  chartTitle: "Performance Index by Internal Quartile",
                  chartXKey: "quartile",
                  chartYKey: "perf_index",
                  chartYLabel: "KPI Index",
                  query: `SELECT
  quartile,
  ROUND(AVG(kpi_index), 1) AS perf_index,
  ROUND(AVG(headcount_per_unit), 2) AS staffing_ratio
FROM dim_benchmark_spread
GROUP BY quartile
ORDER BY perf_index DESC;`,
                  columns: ["quartile", "perf_index", "staffing_ratio"],
                  rows: [
                    { quartile: "Q1 (Top)", perf_index: 104.2, staffing_ratio: 1.0 },
                    { quartile: "Q2", perf_index: 91.8, staffing_ratio: 1.02 },
                    { quartile: "Q3", perf_index: 79.4, staffing_ratio: 1.05 },
                    { quartile: "Q4 (Bottom)", perf_index: 64.1, staffing_ratio: 1.11 },
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
  };

  return {
    id,
    slug: id,
    tag: `Custom · ${labelMap[template]}`,
    industry: "Custom Case",
    template,
    headline: prompt.trim(),
    title,
    subtitle: `Structured ${labelMap[template]} workbench generated locally via IssueTree Studio's MECE framework engine.`,
    clientLabel: "Custom Client Brief",
    region: "Global / Multi-Region",
    timeframe: "Current Diagnostic",
    currencySymbol: "$",
    currencyUnit: "M",
    baselineMetricLabel: "Baseline Impact",
    baselineMetricValue: 18.0,
    baselineMetricUnit: "M",
    targetMetricValue: 26.5,
    accentColor: "teal",
    kpis: [
      { label: "Target Recovery", value: "$6.8M", delta: "Est. annualized", trend: "up", positiveIsGood: true, benchmark: "Range $5–9M" },
      { label: "Top-Quartile Spread", value: "40.1 pts", delta: "Q1 vs. Q4 teams", trend: "down", positiveIsGood: false, benchmark: "Target <15 pts" },
      { label: "Active Hypotheses", value: "3", delta: "Ready for SQL test", trend: "neutral", benchmark: "Step 3 Lab" },
      { label: "Framework", value: labelMap[template].split(" ")[0], delta: "MECE Structured", trend: "up", positiveIsGood: true },
    ],
    scqa: {
      situation: `Leadership is reviewing performance around: "${prompt.trim()}" across core business units and customer segments.`,
      complication:
        "Recent variance exceeds peer and internal top-quartile benchmarks, creating immediate pressure on margin, velocity, and executive targets.",
      question:
        "Which vital-few, mutually exclusive drivers explain >70% of the gap, and what 90-day sequence unlocks the highest ROI?",
      answer:
        "Prioritize the highest-leverage commercial/flow bottleneck first (Segment variance & leakage), eliminate avoidable rework/cost drag second, and defer capital-heavy hiring/CapEx until internal best practices are standardized.",
    },
    executivePillars: [
      {
        title: "Eliminate Bottom-Quartile Leakage",
        detail: "Target the two highest-variance segments identified in Step 3 SQL segmentation to capture 65%+ of near-term value.",
        metric: "+$4.2M / yr",
        linkedNodeIds: [`${id}-h1`],
      },
      {
        title: "Compress Variable Cost & Exception Drag",
        detail: "Standardize operating guardrails across underperforming units to pull cost index back toward baseline.",
        metric: "+$2.6M / yr",
        linkedNodeIds: [`${id}-h2`],
      },
      {
        title: "Replicate Top-Quartile Playbooks Before Scaling Spend",
        detail: "Internal Q1 teams hit 104% of target with identical resources—avoid premature CapEx or headcount increases.",
        metric: "Capital Efficient",
        linkedNodeIds: [`${id}-h3`],
      },
    ],
    diagnostic: {
      kind: "funnel_waterfall",
      primaryTitle: "Diagnostic Opportunity Waterfall (Illustrative)",
      primarySubtitle: "Estimated value concentration across tree pillars ($M)",
      secondaryTitle: "Segment Performance vs. Target Index",
      secondarySubtitle: "Highlighting gap between Q1 leaders and lagging units",
      primaryData: [
        { stage: "Total Opp", count: 100, valueCr: 8.5 },
        { stage: "Leakage Fix", count: 65, valueCr: 4.2 },
        { stage: "Cost Control", count: 40, valueCr: 2.6 },
        { stage: "Governance", count: 20, valueCr: 1.7 },
      ],
      secondaryData: [
        { region: "Enterprise", grossMargin: 64, rebatePct: 18 },
        { region: "Mid-Mkt", grossMargin: 72, rebatePct: 11 },
        { region: "Growth", grossMargin: 79, rebatePct: 3 },
        { region: "Direct", grossMargin: 84, rebatePct: 1 },
      ],
    },
    rootNode,
    sensitivityLevers: [
      {
        id: `${id}-l1`,
        label: "Leakage / Variance Recovery",
        description: "Capture upside in bottom-quartile segments",
        unit: "%",
        min: 0,
        max: 100,
        step: 5,
        defaultValue: 60,
        impactPerUnit: 0.07,
        implementationCost: 0.7,
        category: "margin",
      },
      {
        id: `${id}-l2`,
        label: "Unit Cost Normalization",
        description: "Reduce variable execution cost toward baseline plan",
        unit: "%",
        min: 0,
        max: 15,
        step: 0.5,
        defaultValue: 7,
        impactPerUnit: 0.37,
        implementationCost: 0.5,
        category: "cost",
      },
    ],
    actionMatrix: [
      { id: `${id}-a1`, title: "Fix bottom-quartile segment guardrails", owner: "Commercial Lead", impact: 9.0, feasibility: 8.4, quadrant: "Quick Win", estimatedValue: "+$4.2M", linkedNodeId: `${id}-h1` },
      { id: `${id}-a2`, title: "Standardize top-quartile cost/ops playbook", owner: "VP Operations", impact: 7.8, feasibility: 6.2, quadrant: "Big Bet", estimatedValue: "+$2.6M", linkedNodeId: `${id}-h2` },
      { id: `${id}-a3`, title: "Launch weekly executive KPI variance tracker", owner: "BI / Finance", impact: 5.5, feasibility: 8.9, quadrant: "Quick Win", estimatedValue: "Sustainment" },
      { id: `${id}-a4`, title: "Major CapEx / headcount expansion", owner: "Exec Comm", impact: 3.2, feasibility: 2.8, quadrant: "Defer", estimatedValue: "Low ROI" },
    ],
    roadmap: [
      {
        phase: "Phase 1 · Quick Wins",
        window: "Days 1–30",
        theme: "Isolate & Stabilize",
        color: "teal",
        initiatives: [
          { title: "Run Step 3 SQL audits on live ERP/CRM data", owner: "Analytics", kpiTarget: "100% validated" },
          { title: "Freeze unapproved exceptions in bottom-quartile cohort", owner: "Leadership", kpiTarget: "-50% leakage" },
        ],
      },
      {
        phase: "Phase 2 · Core Build",
        window: "Days 31–60",
        theme: "Redesign Process",
        color: "slate",
        initiatives: [
          { title: "Pilot Q1 best-practice playbook in 2 lagging regions", owner: "Ops Lead", kpiTarget: "+15 pts index" },
        ],
      },
      {
        phase: "Phase 3 · Scale",
        window: "Days 61–90",
        theme: "Lock In Gains",
        color: "amber",
        initiatives: [
          { title: "Align team incentives to net value metrics", owner: "CFO / HR", kpiTarget: "100% coverage" },
        ],
      },
    ],
    grillChallenge: {
      prompt: `Given "${title}", which MECE branch should you test FIRST in a 1-week diagnostic sprint?`,
      partnerHint: "Apply the 80/20 rule: prioritize controllable leakage with the fastest data verification and highest dollar weight.",
      bestNodeIds: [`${id}-h1`, `${id}-b1`],
      nodeFeedback: {
        [`${id}-h1`]: {
          score: 100,
          verdict: "Partner-Grade",
          comment: "Strong instinct! Isolating the bottom-quartile segment variance typically unlocks >60% of addressable value.",
        },
        [`${id}-h2`]: {
          score: 75,
          verdict: "Solid",
          comment: "Good cost discipline—pair this with top-line leakage testing so you don't miss commercial upside.",
        },
        [`${id}-h3`]: {
          score: 45,
          verdict: "Low-Yield",
          comment: "Useful as a quick rule-out, though verify the primary variance bucket first.",
        },
      },
    },
  };
}
