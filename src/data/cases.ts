import { CaseStudy } from "@/types/case";

export const FLAGSHIP_CASES: CaseStudy[] = [
  // =========================================================================
  // CASE 1: Knauf-Style B2B Building Materials Profitability
  // =========================================================================
  {
    id: "case-building-materials",
    slug: "building-materials-profitability",
    tag: "Flagship · B2B Profitability",
    industry: "Building Materials",
    template: "profitability",
    headline: "EBITDA dropped 4.2% despite 11.8% YoY revenue growth across South & West India.",
    title: "B2B Drywall & Gypsum Profitability Turnaround",
    subtitle:
      "Knauf-style commercial diagnostic across 117 institutional opportunities, distributor rebate leakage, raw material variance, and SKU margin mix.",
    clientLabel: "ApexBuild Interiors India",
    region: "South & West India (6 States)",
    timeframe: "FY24–FY25 Diagnostic",
    currencySymbol: "₹",
    currencyUnit: "Cr",
    baselineMetricLabel: "Annual EBITDA",
    baselineMetricValue: 86.4,
    baselineMetricUnit: "Cr",
    targetMetricValue: 112.8,
    accentColor: "teal",
    kpis: [
      {
        label: "YoY Revenue Growth",
        value: "+11.8%",
        delta: "₹612 Cr → ₹684 Cr",
        trend: "up",
        positiveIsGood: true,
        benchmark: "Market +9.2%",
      },
      {
        label: "EBITDA Margin",
        value: "12.6%",
        delta: "-420 bps YoY",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Prior Yr 16.8%",
      },
      {
        label: "Pipeline Conversion",
        value: "23.9%",
        delta: "28 / 117 opps won",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Target 34%",
      },
      {
        label: "Rebate Leakage",
        value: "4.6%",
        delta: "₹31.5 Cr off-invoice",
        trend: "up",
        positiveIsGood: false,
        benchmark: "Policy Cap 2.5%",
      },
    ],
    scqa: {
      situation:
        "ApexBuild Interiors India grew commercial drywall, framing, and ceiling board revenues 11.8% YoY to ₹684 Cr across South & West India, expanding its active institutional pipeline to 117 high-value project opportunities across hospitals, IT parks, and commercial towers.",
      complication:
        "Despite strong top-line momentum, EBITDA compressed by 420 bps (from 16.8% to 12.6%, a ₹28.7 Cr profit shortfall vs. plan). Early board reviews blamed gypsum rock inflation alone, yet competitor margins compressed only 110 bps.",
      question:
        "How can ApexBuild recover ≥₹24–28 Cr in annualized EBITDA within 12 months without sacrificing South & West India market share?",
      answer:
        "Margin erosion is primarily commercial rather than macro: 68% of the gap stems from (1) unconditioned distributor rebate leakage (₹14.2 Cr excess), (2) low-conversion institutional bidding leaking high-margin acoustic SKUs, and (3) unindexed gypsum & freight pass-through lags in West India.",
    },
    executivePillars: [
      {
        title: "Tighten Pocket-Price Governance & Rebate Claws",
        detail:
          "38% of off-invoice rebates in Maharashtra and Karnataka were paid unconditionally despite missed quarterly volume hurdles. Moving to tiered, scan-verified rebates recovers margin immediately without raising list price.",
        metric: "+₹11.8 Cr / yr",
        linkedNodeIds: ["bm-h1", "bm-h2"],
      },
      {
        title: "Fix Institutional Funnel Leakage & Spec Mix",
        detail:
          "Across 117 tracked opportunities, drop-off spikes at Technical Spec Approval (68 → 41) because sales reps under-index on acoustic/fire-rated boards (+900 bps gross margin vs. standard gypsum).",
        metric: "+₹8.4 Cr / yr",
        linkedNodeIds: ["bm-h3"],
      },
      {
        title: "Index Freight & Raw Material Pass-Through Clauses",
        detail:
          "Spot purchases of synthetic gypsum in Pune & Chennai drove +7.4% COGS variance while customer contracts reset only every 180 days. Shifting to quarterly indexed formulas compresses lag loss.",
        metric: "+₹6.2 Cr / yr",
        linkedNodeIds: ["bm-h4"],
      },
    ],
    diagnostic: {
      kind: "funnel_waterfall",
      primaryTitle: "117-Opportunity Institutional Conversion Funnel",
      primarySubtitle: "Stage-by-stage deal count & win value across South & West India (FY25)",
      secondaryTitle: "Regional Gross Margin % vs. Rebate Leakage",
      secondarySubtitle: "Pocket margin erosion by key commercial cluster",
      primaryData: [
        { stage: "Qualified Leads", count: 117, valueCr: 248 },
        { stage: "Site Audit Done", count: 92, valueCr: 201 },
        { stage: "Tech Spec Approved", count: 68, valueCr: 156 },
        { stage: "Commercial Quote", count: 41, valueCr: 94 },
        { stage: "Closed Won", count: 28, valueCr: 66 },
      ],
      secondaryData: [
        { region: "Mumbai", grossMargin: 28.4, rebatePct: 5.8 },
        { region: "Pune", grossMargin: 26.1, rebatePct: 5.1 },
        { region: "Bengaluru", grossMargin: 31.2, rebatePct: 3.9 },
        { region: "Hyderabad", grossMargin: 33.4, rebatePct: 3.2 },
        { region: "Chennai", grossMargin: 29.0, rebatePct: 4.9 },
        { region: "Ahmedabad", grossMargin: 25.5, rebatePct: 5.4 },
      ],
    },
    rootNode: {
      id: "bm-root",
      label: "EBITDA down 420 bps despite +11.8% revenue growth",
      description:
        "Decompose ₹28.7 Cr profit gap across South & West India into Price/Mix/Volume realization and COGS/Logistics/OpEx.",
      level: 0,
      status: "priority",
      impactWeight: 10,
      isExpanded: true,
      children: [
        {
          id: "bm-rev",
          label: "Revenue Quality & Net Realization",
          description: "Is realized pocket price, rebate leakage, or SKU mix diluting margin per ton?",
          level: 1,
          status: "priority",
          impactWeight: 10,
          isExpanded: true,
          children: [
            {
              id: "bm-rebates",
              label: "Distributor Rebate & Discount Leakage",
              description: "Off-invoice credits, discretionary overrides, and missed hurdle enforcement.",
              level: 2,
              status: "priority",
              impactWeight: 10,
              isExpanded: true,
              children: [
                {
                  id: "bm-h1",
                  label: "Unconditional distributor rebates exceed policy cap by >200 bps in West India",
                  description:
                    "Test whether Tier-1/Tier-2 distributors received back-end credits even when missing quarterly target slabs.",
                  level: 3,
                  status: "validated",
                  impactWeight: 10,
                  owner: "Commercial Finance",
                  metricTag: "₹14.2 Cr gap",
                  confidence: 92,
                  notes:
                    "Confirmed via ERP credit-note reconciliation. 38% of paid rebates in Mumbai/Pune lacked milestone validation.",
                  sqlEvidence: {
                    tableName: "erp_invoice_rebates_fy25",
                    executionMs: 412,
                    rowsScanned: "1.42M invoice lines",
                    verdict: "confirms",
                    defaultConfidence: 92,
                    quantifiedImpact: "₹11.8 Cr recoverable / yr",
                    verdictSummary:
                      "Mumbai (5.8%) and Ahmedabad (5.4%) paid 2.2× the 2.5% rebate cap; 41% of payouts occurred below 90% target attainment.",
                    chartType: "bar",
                    chartTitle: "Actual Rebate % vs. 2.5% Policy Cap by Cluster",
                    chartXKey: "region",
                    chartYKey: "actual_rebate_pct",
                    chartYLabel: "Rebate %",
                    chartSecondaryKey: "policy_cap_pct",
                    chartSecondaryLabel: "Policy Cap %",
                    query: `WITH distributor_attainment AS (
  SELECT
    d.region,
    d.distributor_id,
    SUM(i.gross_value_inr) / 1e7 AS gross_rev_cr,
    SUM(i.rebate_credit_inr) / 1e7 AS rebate_paid_cr,
    ROUND(SUM(i.gross_value_inr) * 100.0 / NULLIF(d.quarterly_target_inr, 0), 1) AS attainment_pct
  FROM erp_invoice_rebates_fy25 i
  JOIN dim_distributors d ON i.distributor_id = d.distributor_id
  WHERE i.fiscal_year = 'FY25'
  GROUP BY 1, 2, d.quarterly_target_inr
)
SELECT
  region,
  COUNT(*) AS distributors,
  ROUND(SUM(gross_rev_cr), 1) AS rev_cr,
  ROUND(SUM(rebate_paid_cr) * 100.0 / SUM(gross_rev_cr), 2) AS actual_rebate_pct,
  2.50 AS policy_cap_pct,
  ROUND(AVG(CASE WHEN attainment_pct < 90 THEN 100.0 ELSE 0.0 END), 1) AS pct_paid_below_hurdle
FROM distributor_attainment
GROUP BY region
ORDER BY actual_rebate_pct DESC;`,
                    columns: [
                      "region",
                      "distributors",
                      "rev_cr",
                      "actual_rebate_pct",
                      "policy_cap_pct",
                      "pct_paid_below_hurdle",
                    ],
                    rows: [
                      { region: "Mumbai", distributors: 28, rev_cr: 162.4, actual_rebate_pct: 5.8, policy_cap_pct: 2.5, pct_paid_below_hurdle: 46.4 },
                      { region: "Ahmedabad", distributors: 19, rev_cr: 94.2, actual_rebate_pct: 5.4, policy_cap_pct: 2.5, pct_paid_below_hurdle: 42.1 },
                      { region: "Pune", distributors: 22, rev_cr: 118.6, actual_rebate_pct: 5.1, policy_cap_pct: 2.5, pct_paid_below_hurdle: 39.0 },
                      { region: "Chennai", distributors: 17, rev_cr: 88.0, actual_rebate_pct: 4.9, policy_cap_pct: 2.5, pct_paid_below_hurdle: 35.3 },
                      { region: "Bengaluru", distributors: 24, rev_cr: 132.8, actual_rebate_pct: 3.9, policy_cap_pct: 2.5, pct_paid_below_hurdle: 24.5 },
                      { region: "Hyderabad", distributors: 18, rev_cr: 88.0, actual_rebate_pct: 3.2, policy_cap_pct: 2.5, pct_paid_below_hurdle: 16.7 },
                    ],
                  },
                },
                {
                  id: "bm-h2",
                  label: "Mid-tier dealers extract higher discretionary discounts than mega-dealers",
                  description: "Check price-to-volume correlation for pocket price dispersion anomaly.",
                  level: 3,
                  status: "validated",
                  impactWeight: 8,
                  owner: "Pricing Desk",
                  metricTag: "340 bps spread",
                  confidence: 86,
                  notes: "Mid-tier dealers (₹2–5 Cr) receive 9.8% total discount vs. 6.4% for ₹10 Cr+ partners due to ad-hoc rep approvals.",
                  sqlEvidence: {
                    tableName: "crm_quote_approvals_fy25",
                    executionMs: 289,
                    rowsScanned: "384K quotes",
                    verdict: "confirms",
                    defaultConfidence: 86,
                    quantifiedImpact: "₹4.3 Cr uplift via deal-desk guardrails",
                    verdictSummary:
                      "Mid-tier dealers (₹2–5 Cr) receive 340 bps higher total discount than Tier-1 accounts due to lack of VP approval workflows.",
                    chartType: "bar",
                    chartTitle: "Total Discount % by Dealer Revenue Band",
                    chartXKey: "band",
                    chartYKey: "avg_discount_pct",
                    chartYLabel: "Avg Discount %",
                    chartSecondaryKey: "pocket_margin_pct",
                    chartSecondaryLabel: "Pocket Margin %",
                    query: `SELECT
  CASE
    WHEN annual_rev_cr >= 10 THEN 'Tier 1 (>₹10Cr)'
    WHEN annual_rev_cr >= 5 THEN 'Tier 2 (₹5-10Cr)'
    WHEN annual_rev_cr >= 2 THEN 'Mid-Tier (₹2-5Cr)'
    ELSE 'Small (<₹2Cr)'
  END AS band,
  COUNT(*) AS dealer_cnt,
  ROUND(AVG(invoice_disc_pct + rebate_pct), 2) AS avg_discount_pct,
  ROUND(AVG(pocket_margin_pct), 2) AS pocket_margin_pct,
  ROUND(AVG(override_approved_pct), 1) AS sales_override_pct
FROM crm_quote_approvals_fy25
GROUP BY 1
ORDER BY avg_discount_pct DESC;`,
                    columns: [
                      "band",
                      "dealer_cnt",
                      "avg_discount_pct",
                      "pocket_margin_pct",
                      "sales_override_pct",
                    ],
                    rows: [
                      { band: "Mid-Tier (₹2-5Cr)", dealer_cnt: 52, avg_discount_pct: 9.8, pocket_margin_pct: 19.4, sales_override_pct: 61.2 },
                      { band: "Small (<₹2Cr)", dealer_cnt: 39, avg_discount_pct: 8.6, pocket_margin_pct: 20.8, sales_override_pct: 48.0 },
                      { band: "Tier 2 (₹5-10Cr)", dealer_cnt: 23, avg_discount_pct: 7.5, pocket_margin_pct: 23.1, sales_override_pct: 28.5 },
                      { band: "Tier 1 (>₹10Cr)", dealer_cnt: 14, avg_discount_pct: 6.4, pocket_margin_pct: 26.2, sales_override_pct: 11.4 },
                    ],
                  },
                },
              ],
            },
            {
              id: "bm-mix",
              label: "SKU Mix & 117-Opportunity Pipeline Funnel",
              description: "Are high-margin acoustic/fire-rated systems losing share during spec approval?",
              level: 2,
              status: "testing",
              impactWeight: 9,
              isExpanded: true,
              children: [
                {
                  id: "bm-h3",
                  label: "Low-margin standard gypsum boards displaced acoustic/fire-rated SKUs in pipeline wins",
                  description: "Track margin % and drop-off stage across 117 institutional opportunities.",
                  level: 3,
                  status: "validated",
                  impactWeight: 9,
                  owner: "Institutional Sales",
                  metricTag: "117 opps · -380 bps",
                  confidence: 89,
                  notes: "Standard boards grew from 56% to 71% of won value because architect spec teams lacked acoustic lab support.",
                  sqlEvidence: {
                    tableName: "sf_institutional_pipeline_117",
                    executionMs: 198,
                    rowsScanned: "117 opportunities · 4,820 line items",
                    verdict: "confirms",
                    defaultConfidence: 89,
                    quantifiedImpact: "₹8.4 Cr from spec-in mix shift",
                    verdictSummary:
                      "Fire-rated & acoustic boards deliver 39.8%–43.2% GM vs. 22.4% on standard board, yet win rates lag by 14 pts.",
                    chartType: "bar",
                    chartTitle: "Gross Margin % vs. Pipeline Win Rate by SKU Family",
                    chartXKey: "sku_family",
                    chartYKey: "gross_margin_pct",
                    chartYLabel: "Gross Margin %",
                    chartSecondaryKey: "win_rate_pct",
                    chartSecondaryLabel: "Win Rate %",
                    query: `WITH opp_summary AS (
  SELECT
    sku_family,
    COUNT(DISTINCT opp_id) AS total_opps,
    SUM(CASE WHEN stage = 'Closed Won' THEN 1 ELSE 0 END) AS won_opps,
    SUM(deal_value_cr) AS pipeline_cr,
    AVG(gross_margin_pct) AS gross_margin_pct,
    AVG(days_to_spec_approval) AS avg_spec_days
  FROM sf_institutional_pipeline_117
  GROUP BY sku_family
)
SELECT
  sku_family,
  total_opps,
  won_opps,
  ROUND(won_opps * 100.0 / total_opps, 1) AS win_rate_pct,
  ROUND(gross_margin_pct, 1) AS gross_margin_pct,
  ROUND(pipeline_cr, 1) AS pipeline_cr
FROM opp_summary
ORDER BY gross_margin_pct DESC;`,
                    columns: [
                      "sku_family",
                      "total_opps",
                      "won_opps",
                      "win_rate_pct",
                      "gross_margin_pct",
                      "pipeline_cr",
                    ],
                    rows: [
                      { sku_family: "Acoustic Boards", total_opps: 24, won_opps: 4, win_rate_pct: 16.7, gross_margin_pct: 43.2, pipeline_cr: 68.4 },
                      { sku_family: "Fire-Rated Drywall", total_opps: 29, won_opps: 6, win_rate_pct: 20.7, gross_margin_pct: 39.8, pipeline_cr: 74.1 },
                      { sku_family: "Moisture Shield", total_opps: 22, won_opps: 6, win_rate_pct: 27.3, gross_margin_pct: 32.1, pipeline_cr: 44.5 },
                      { sku_family: "Standard Gypsum", total_opps: 42, won_opps: 12, win_rate_pct: 28.6, gross_margin_pct: 22.4, pipeline_cr: 61.0 },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "bm-cost",
          label: "Cost Structure (COGS & Freight)",
          description: "Assess procurement index gaps, plant yield, and secondary logistics inflation.",
          level: 1,
          status: "testing",
          impactWeight: 8,
          isExpanded: true,
          children: [
            {
              id: "bm-rm",
              label: "Raw Material Cost Variance",
              description: "Synthetic gypsum, kraft paper liner, and energy cost per square meter.",
              level: 2,
              status: "testing",
              impactWeight: 8,
              isExpanded: true,
              children: [
                {
                  id: "bm-h4",
                  label: "Spot gypsum procurement exceeded contracted price index by >5%",
                  description: "Compare spot vs. long-term contract costs at Pune & Chennai plants.",
                  level: 3,
                  status: "testing",
                  impactWeight: 8,
                  owner: "Procurement Lead",
                  metricTag: "+7.4% variance",
                  confidence: 78,
                  notes: "Strong directional signal; awaiting Q4 spot tender receipts from Chennai supplier.",
                  sqlEvidence: {
                    tableName: "proc_raw_material_ledger",
                    executionMs: 356,
                    rowsScanned: "92K PO receipts",
                    verdict: "mixed",
                    defaultConfidence: 78,
                    quantifiedImpact: "₹6.2 Cr via forward contracts",
                    verdictSummary:
                      "Spot buys spiked +7.4% in Pune/Chennai during monsoon, explaining ~26% of EBITDA decline (smaller than board assumed).",
                    chartType: "line",
                    chartTitle: "Quarterly Gypsum Cost Index (Spot vs. Contract)",
                    chartXKey: "quarter",
                    chartYKey: "spot_cost_mt",
                    chartYLabel: "Spot ₹/MT",
                    chartSecondaryKey: "contract_cost_mt",
                    chartSecondaryLabel: "Contract ₹/MT",
                    query: `SELECT
  quarter,
  ROUND(AVG(CASE WHEN buy_type = 'SPOT' THEN landed_cost_inr_mt END), 0) AS spot_cost_mt,
  ROUND(AVG(CASE WHEN buy_type = 'CONTRACT' THEN landed_cost_inr_mt END), 0) AS contract_cost_mt,
  ROUND(SUM(CASE WHEN buy_type = 'SPOT' THEN qty_mt END) * 100.0 / SUM(qty_mt), 1) AS spot_share_pct
FROM proc_raw_material_ledger
WHERE material_group = 'SYNTHETIC_GYPSUM'
GROUP BY quarter
ORDER BY quarter;`,
                    columns: ["quarter", "spot_cost_mt", "contract_cost_mt", "spot_share_pct"],
                    rows: [
                      { quarter: "FY24 Q4", spot_cost_mt: 2420, contract_cost_mt: 2350, spot_share_pct: 18.2 },
                      { quarter: "FY25 Q1", spot_cost_mt: 2495, contract_cost_mt: 2370, spot_share_pct: 22.5 },
                      { quarter: "FY25 Q2", spot_cost_mt: 2610, contract_cost_mt: 2390, spot_share_pct: 31.8 },
                      { quarter: "FY25 Q3", spot_cost_mt: 2680, contract_cost_mt: 2405, spot_share_pct: 34.1 },
                      { quarter: "FY25 Q4", spot_cost_mt: 2590, contract_cost_mt: 2420, spot_share_pct: 27.4 },
                    ],
                  },
                },
                {
                  id: "bm-h5",
                  label: "Core plant scrap rate & kiln downtime drove >150 bps margin loss",
                  description: "Check whether plant manufacturing efficiency deteriorated YoY.",
                  level: 3,
                  status: "disproved",
                  impactWeight: 4,
                  owner: "Plant Ops",
                  metricTag: "Refuted · -18 bps",
                  confidence: 94,
                  notes: "DISPROVED: OEE actually improved from 79.4% to 82.1% and scrap rate declined 40 bps YoY.",
                  sqlEvidence: {
                    tableName: "mes_plant_efficiency_fy25",
                    executionMs: 145,
                    rowsScanned: "218K shift logs",
                    verdict: "refutes",
                    defaultConfidence: 94,
                    quantifiedImpact: "No gap — rule out",
                    verdictSummary:
                      "Plant OEE improved +270 bps YoY and scrap fell from 3.1% to 2.7%. Manufacturing execution is NOT the problem.",
                    chartType: "bar",
                    chartTitle: "Plant OEE % vs. Prior Year Benchmark",
                    chartXKey: "plant",
                    chartYKey: "fy25_oee_pct",
                    chartYLabel: "FY25 OEE %",
                    chartSecondaryKey: "fy24_oee_pct",
                    chartSecondaryLabel: "FY24 OEE %",
                    query: `SELECT
  plant,
  ROUND(AVG(CASE WHEN fy = 'FY24' THEN oee_pct END), 1) AS fy24_oee_pct,
  ROUND(AVG(CASE WHEN fy = 'FY25' THEN oee_pct END), 1) AS fy25_oee_pct,
  ROUND(AVG(CASE WHEN fy = 'FY25' THEN scrap_pct END), 2) AS scrap_pct
FROM mes_plant_efficiency_fy25
GROUP BY plant
ORDER BY fy25_oee_pct DESC;`,
                    columns: ["plant", "fy24_oee_pct", "fy25_oee_pct", "scrap_pct"],
                    rows: [
                      { plant: "Pune Plant", fy24_oee_pct: 80.2, fy25_oee_pct: 83.4, scrap_pct: 2.5 },
                      { plant: "Chennai Plant", fy24_oee_pct: 78.9, fy25_oee_pct: 81.8, scrap_pct: 2.8 },
                      { plant: "Kutch Plant", fy24_oee_pct: 79.1, fy25_oee_pct: 81.1, scrap_pct: 2.9 },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    sensitivityLevers: [
      {
        id: "rebate-clawback",
        label: "Rebate Leakage Recovery",
        description: "Enforce volume-hurdle validation on off-invoice distributor credits",
        unit: " bps",
        min: 0,
        max: 250,
        step: 10,
        defaultValue: 140,
        impactPerUnit: 0.068,
        implementationCost: 1.2,
        category: "margin",
      },
      {
        id: "conv-lift",
        label: "Institutional Funnel Win-Rate Lift",
        description: "Convert more of the 117 opportunities into acoustic/fire-rated specs",
        unit: " pts",
        min: 0,
        max: 12,
        step: 0.5,
        defaultValue: 5.5,
        impactPerUnit: 1.52,
        implementationCost: 2.1,
        category: "revenue",
      },
      {
        id: "rm-hedging",
        label: "Spot-to-Contract Gypsum Reduction",
        description: "Lower raw material landed cost variance via annual index contracts",
        unit: "%",
        min: 0,
        max: 8,
        step: 0.5,
        defaultValue: 3.5,
        impactPerUnit: 1.75,
        implementationCost: 0.8,
        category: "cost",
      },
      {
        id: "disc-guardrail",
        label: "Mid-Tier Discount Guardrail",
        description: "Cut unauthorized sales rep discount overrides in ₹2–5 Cr band",
        unit: " bps",
        min: 0,
        max: 200,
        step: 10,
        defaultValue: 80,
        impactPerUnit: 0.054,
        implementationCost: 0.9,
        category: "margin",
      },
    ],
    actionMatrix: [
      { id: "bm-a1", title: "Freeze unconditional off-invoice rebates <90% hurdle", owner: "CFO / Commercial Finance", impact: 9.2, feasibility: 8.8, quadrant: "Quick Win", estimatedValue: "₹11.8 Cr", linkedNodeId: "bm-h1" },
      { id: "bm-a2", title: "Deploy CPQ deal-desk approval >7% total discount", owner: "VP Sales Ops", impact: 7.4, feasibility: 8.3, quadrant: "Quick Win", estimatedValue: "₹4.3 Cr", linkedNodeId: "bm-h2" },
      { id: "bm-a3", title: "Acoustic & fire-rated architect spec-in taskforce", owner: "Head of Spec Sales", impact: 8.6, feasibility: 5.8, quadrant: "Big Bet", estimatedValue: "₹8.4 Cr", linkedNodeId: "bm-h3" },
      { id: "bm-a4", title: "Quarterly gypsum index pass-through clauses", owner: "Procurement + Legal", impact: 7.1, feasibility: 4.9, quadrant: "Big Bet", estimatedValue: "₹6.2 Cr", linkedNodeId: "bm-h4" },
      { id: "bm-a5", title: "Consolidate LTL freight lanes in Gujarat cluster", owner: "Supply Chain", impact: 4.2, feasibility: 7.2, quadrant: "Fill-In", estimatedValue: "₹1.4 Cr" },
      { id: "bm-a6", title: "Expand Kutch plant line capacity (FY27)", owner: "Operations", impact: 3.1, feasibility: 2.5, quadrant: "Defer", estimatedValue: "N/A near-term" },
    ],
    roadmap: [
      {
        phase: "Phase 1 · Quick Wins",
        window: "Days 1–30",
        theme: "Stop the Bleed",
        color: "teal",
        initiatives: [
          { title: "Audit & freeze unconditioned Q1 rebate payouts in West India", owner: "Commercial Finance", kpiTarget: "100% hurdle-gated" },
          { title: "Mandate VP sign-off for mid-tier discounts >7%", owner: "Sales Operations", kpiTarget: "-60% override rate" },
          { title: "Tag top 25 acoustic/fire-rated opps in 117-deal pipeline", owner: "Institutional Head", kpiTarget: "₹42 Cr prioritized" },
        ],
      },
      {
        phase: "Phase 2 · Core Build",
        window: "Days 31–60",
        theme: "Re-Engineer Commercial Engine",
        color: "slate",
        initiatives: [
          { title: "Roll out pocket-price dashboard across 6 regional heads", owner: "BI & Analytics", kpiTarget: "Live weekly refresh" },
          { title: "Deploy acoustic lab engineers into Technical Spec Approval stage", owner: "Tech Advisory", kpiTarget: "Win rate 17% → 25%" },
          { title: "Lock 80% gypsum tonnage on 12-month indexed supply contracts", owner: "Procurement", kpiTarget: "Spot share <15%" },
        ],
      },
      {
        phase: "Phase 3 · Scale",
        window: "Days 61–90",
        theme: "Institutionalize Governance",
        color: "amber",
        initiatives: [
          { title: "Tie regional manager incentives to pocket margin %, not gross rev", owner: "HR / Exec Comm", kpiTarget: "100% quota redesign" },
          { title: "Replicate West India rebate clawback policy across South clusters", owner: "Regional Directors", kpiTarget: "Rebate cap ≤2.5%" },
          { title: "Quarterly executive EBITDA bridge review vs. ₹112.8 Cr target", owner: "CEO / CFO", kpiTarget: "+420 bps recovered" },
        ],
      },
    ],
    grillChallenge: {
      prompt:
        "You have 45 minutes with the CEO before the board meeting. She says 'Gypsum raw material inflation killed our EBITDA.' Which Level 2/3 branch do you investigate FIRST to test the highest-impact dollar opportunity?",
      partnerHint:
        "Always check whether margin loss is external (macro/COGS affecting everyone equally) or internal (pocket price/mix leakage unique to us). Competitors only dropped 110 bps vs. our 420 bps!",
      bestNodeIds: ["bm-h1", "bm-rebates", "bm-rev"],
      nodeFeedback: {
        "bm-h1": {
          score: 100,
          verdict: "Partner-Grade",
          comment:
            "Spot on! Because competitor margins fell only 110 bps vs. our 420 bps, the gap MUST be company-specific. Auditing ₹31.5 Cr in off-invoice distributor rebates isolates a ₹11.8 Cr quick win in week 1.",
        },
        "bm-rebates": {
          score: 95,
          verdict: "Partner-Grade",
          comment:
            "Strong prioritization. Rebate leakage is immediate, controllable, and doesn't rely on supplier renegotiations. Drill into conditional vs. unconditional payouts next.",
        },
        "bm-h3": {
          score: 80,
          verdict: "Solid",
          comment:
            "Good commercial instinct—pipeline SKU mix matters a lot (+₹8.4 Cr upside). Still, pocket-price rebate leakage is faster to verify and recover than re-winning stalled architect specs.",
        },
        "bm-h4": {
          score: 55,
          verdict: "Solid",
          comment:
            "Worth validating so you can quantify the CEO's hypothesis, but don't anchor on it first. Competitor compression tells us raw materials explain only ~1/4 of the gap.",
        },
        "bm-h5": {
          score: 25,
          verdict: "Low-Yield",
          comment:
            "Low yield right now—plant OEE actually improved +270 bps. Spending precious sprint time here misses the ₹20+ Cr commercial leak.",
        },
      },
    },
  },

  // =========================================================================
  // CASE 2: Retail Banking Process Bottleneck (Operations / Six Sigma)
  // =========================================================================
  {
    id: "case-retail-banking-ops",
    slug: "retail-banking-process-bottleneck",
    tag: "Flagship · Operations / Six Sigma",
    industry: "Retail Banking",
    template: "operations",
    headline: "Commercial loan turnaround time spiked from 4.2 days to 9.6 days, causing 18% drop-off.",
    title: "Commercial Credit Origination DMAIC Turnaround",
    subtitle:
      "End-to-end cycle-time Pareto diagnostic, rework loop quantification, SLA breach breakdown, and straight-through processing roadmap.",
    clientLabel: "Meridian Commercial Bank",
    region: "Pan-India (14 Credit Hubs)",
    timeframe: "Q2–Q4 FY25 Six Sigma Sprint",
    currencySymbol: "₹",
    currencyUnit: "Cr",
    baselineMetricLabel: "Avg Turnaround Time",
    baselineMetricValue: 9.6,
    baselineMetricUnit: " days",
    targetMetricValue: 3.9,
    accentColor: "amber",
    kpis: [
      {
        label: "Avg Loan TAT",
        value: "9.6 days",
        delta: "+5.4 days vs baseline",
        trend: "up",
        positiveIsGood: false,
        benchmark: "SLA 4.5 days",
      },
      {
        label: "Applicant Drop-Off",
        value: "18.4%",
        delta: "₹142 Cr lost disbursals",
        trend: "up",
        positiveIsGood: false,
        benchmark: "Target <6%",
      },
      {
        label: "First-Pass Yield",
        value: "61.2%",
        delta: "38.8% hit rework loop",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Target 90%",
      },
      {
        label: "SLA Breach Rate",
        value: "47.3%",
        delta: "Tickets >5 business days",
        trend: "up",
        positiveIsGood: false,
        benchmark: "Target <10%",
      },
    ],
    scqa: {
      situation:
        "Meridian Commercial Bank processes ~3,400 SME & mid-market commercial loan applications per quarter across 14 regional credit hubs. Historically, end-to-end turnaround time (TAT) averaged 4.2 business days with 94% SLA compliance.",
      complication:
        "Over the past two quarters, average TAT surged to 9.6 business days—more than double the SLA—driving an 18.4% applicant drop-off to fintech lenders and putting ~₹142 Cr of quarterly disbursals (~₹16.5 Cr annual NIM revenue) at risk.",
      question:
        "Which vital-few operational bottlenecks and rework loops explain the +5.4-day surge, and how can we restore <4.0-day TAT without adding headcount?",
      answer:
        "Actual value-add underwriting touch time is only 11.4 hours. 76% of the delay stems from two queue/rework failures: (1) incomplete RM intake docs triggering 2.1× back-and-forth loops, and (2) manual L2 Credit Committee batching on sub-₹50L low-risk renewals.",
    },
    executivePillars: [
      {
        title: "Eliminate Incomplete-Doc Rework at Intake",
        detail:
          "38.8% of files bounce back from Credit Ops due to missing GST returns or outdated KYC. Mandatory digital completeness gates at RM submission lift First-Pass Yield from 61% to 88%.",
        metric: "-2.7 days TAT",
        linkedNodeIds: ["rb-h1"],
      },
      {
        title: "Deploy Straight-Through Processing (STP) for <₹50L Loans",
        detail:
          "62% of volume is low-risk renewals under ₹50L, yet all files wait in the same weekly manual Credit Committee queue. Rules-based auto-decisioning clears 41% of capacity.",
        metric: "-2.1 days TAT",
        linkedNodeIds: ["rb-h2"],
      },
      {
        title: "Replace Batch Handoffs with SLA Alert Escalation",
        detail:
          "Legal & collateral valuation checks sit idle 36 hours on average before assignment. Real-time WIP routing cuts queue aging by half.",
        metric: "-0.9 days TAT",
        linkedNodeIds: ["rb-h3"],
      },
    ],
    diagnostic: {
      kind: "pareto_rework",
      primaryTitle: "Cycle-Time Bottleneck Pareto (Hours per Application)",
      primarySubtitle: "Cumulative wait + touch hours across 6 origination stages (Total: 230 hrs / 9.6 days)",
      secondaryTitle: "Rework Loop % & SLA Breach Rate by Loan Tier",
      secondarySubtitle: "Where incomplete files trigger multi-cycle bounces",
      primaryData: [
        { stage: "Credit Comm Queue", hours: 78, cumPct: 34 },
        { stage: "Doc Rework Loops", hours: 62, cumPct: 61 },
        { stage: "Legal Valuation Wait", hours: 44, cumPct: 80 },
        { stage: "Underwriting Touch", hours: 21, cumPct: 89 },
        { stage: "RM Intake & KYC", hours: 16, cumPct: 96 },
        { stage: "Disbursal Ops", hours: 9, cumPct: 100 },
      ],
      secondaryData: [
        { tier: "< ₹25L Renewal", reworkPct: 44, slaBreach: 52 },
        { tier: "₹25L–50L New", reworkPct: 41, slaBreach: 49 },
        { tier: "₹50L–2Cr", reworkPct: 34, slaBreach: 43 },
        { tier: "> ₹2Cr Corp", reworkPct: 23, slaBreach: 31 },
      ],
    },
    rootNode: {
      id: "rb-root",
      label: "Commercial loan TAT spiked 4.2 → 9.6 days (18.4% drop-off)",
      description: "Apply DMAIC flow decomposition: Total Lead Time = Touch Time + Queue Wait + Rework Loops.",
      level: 0,
      status: "priority",
      impactWeight: 10,
      isExpanded: true,
      children: [
        {
          id: "rb-rework",
          label: "Quality & Rework Loops (FPY Failure)",
          description: "Incomplete submissions bouncing between RM, Credit Ops, and Legal.",
          level: 1,
          status: "priority",
          impactWeight: 10,
          isExpanded: true,
          children: [
            {
              id: "rb-intake",
              label: "Upstream Intake Completeness",
              description: "Missing financial statements, GST mismatches, and unverified collateral scans.",
              level: 2,
              status: "priority",
              impactWeight: 10,
              isExpanded: true,
              children: [
                {
                  id: "rb-h1",
                  label: "Missing GST/KYC docs trigger >35% of files to bounce ≥2 times",
                  description: "Measure bounce counts and average rework delay by return reason code.",
                  level: 3,
                  status: "validated",
                  impactWeight: 10,
                  owner: "Credit Ops Lead",
                  metricTag: "38.8% rework · 2.7d",
                  confidence: 93,
                  notes: "Validated across 10,200 tickets. Top 3 missing items explain 79% of all rework loops.",
                  sqlEvidence: {
                    tableName: "los_workflow_events_q4",
                    executionMs: 318,
                    rowsScanned: "2.1M stage transitions",
                    verdict: "confirms",
                    defaultConfidence: 93,
                    quantifiedImpact: "-2.7 days TAT recovery",
                    verdictSummary:
                      "38.8% of files return for rework; GST 24-month mismatches & missing board resolutions add 62 hrs median delay.",
                    chartType: "bar",
                    chartTitle: "Rework Share % & Avg Hours Added by Return Code",
                    chartXKey: "reason",
                    chartYKey: "avg_hours_added",
                    chartYLabel: "Avg Hours Added",
                    chartSecondaryKey: "share_pct",
                    chartSecondaryLabel: "Share of Returns %",
                    query: `WITH bounced_loans AS (
  SELECT
    loan_id,
    return_reason,
    COUNT(*) AS bounce_cnt,
    SUM(EXTRACT(EPOCH FROM (resubmit_ts - return_ts)) / 3600.0) AS hrs_lost
  FROM los_workflow_events_q4
  WHERE event_type = 'RETURNED_TO_RM'
  GROUP BY 1, 2
)
SELECT
  return_reason AS reason,
  COUNT(*) AS loans_impacted,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 1) AS share_pct,
  ROUND(AVG(hrs_lost), 1) AS avg_hours_added
FROM bounced_loans
GROUP BY return_reason
ORDER BY loans_impacted DESC;`,
                    columns: ["reason", "loans_impacted", "share_pct", "avg_hours_added"],
                    rows: [
                      { reason: "GST / Bank Stmt Gap", loans_impacted: 548, share_pct: 41.5, avg_hours_added: 68.4 },
                      { reason: "KYC / Signatory Mismatch", loans_impacted: 312, share_pct: 23.6, avg_hours_added: 54.2 },
                      { reason: "Collateral Title Missing", loans_impacted: 244, share_pct: 18.5, avg_hours_added: 79.1 },
                      { reason: "Financial Ratio Format", loans_impacted: 216, share_pct: 16.4, avg_hours_added: 31.5 },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "rb-queue",
          label: "Queue & Wait Time (Flow Constraint)",
          description: "Batch processing policies and manual committee bottlenecks.",
          level: 1,
          status: "priority",
          impactWeight: 9,
          isExpanded: true,
          children: [
            {
              id: "rb-comm",
              label: "Credit Committee Batching",
              description: "Low-risk small-ticket files trapped behind large corporate underwriting.",
              level: 2,
              status: "priority",
              impactWeight: 9,
              isExpanded: true,
              children: [
                {
                  id: "rb-h2",
                  label: "Sub-₹50L low-risk loans wait >3 days in manual Credit Committee queues",
                  description: "Calculate queue wait hours vs. actual reviewer touch time by ticket size.",
                  level: 3,
                  status: "validated",
                  impactWeight: 9,
                  owner: "Risk Analytics",
                  metricTag: "62% vol · STP ready",
                  confidence: 91,
                  notes: "Huge finding: <₹50L renewals have <0.6% NPA yet wait 78 hrs for twice-weekly manual sign-off.",
                  sqlEvidence: {
                    tableName: "los_queue_sla_metrics",
                    executionMs: 264,
                    rowsScanned: "10,200 applications",
                    verdict: "confirms",
                    defaultConfidence: 91,
                    quantifiedImpact: "-2.1 days TAT & +41% capacity",
                    verdictSummary:
                      "62% of loan volume (<₹50L) has 1.8 hrs actual touch time vs. 78.4 hrs queue wait — ideal for auto-decisioning.",
                    chartType: "bar",
                    chartTitle: "Queue Wait Hours vs. Actual Touch Hours by Loan Band",
                    chartXKey: "ticket_band",
                    chartYKey: "queue_wait_hrs",
                    chartYLabel: "Queue Wait (hrs)",
                    chartSecondaryKey: "touch_hrs",
                    chartSecondaryLabel: "Touch Time (hrs)",
                    query: `SELECT
  ticket_band,
  COUNT(*) AS loan_count,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 1) AS volume_pct,
  ROUND(AVG(queue_wait_hrs), 1) AS queue_wait_hrs,
  ROUND(AVG(underwriter_touch_hrs), 1) AS touch_hrs,
  ROUND(AVG(hist_npa_pct), 2) AS npa_pct
FROM los_queue_sla_metrics
WHERE quarter IN ('Q3_FY25', 'Q4_FY25')
GROUP BY ticket_band
ORDER BY queue_wait_hrs DESC;`,
                    columns: ["ticket_band", "loan_count", "volume_pct", "queue_wait_hrs", "touch_hrs", "npa_pct"],
                    rows: [
                      { ticket_band: "<₹25L Renewal", loan_count: 1326, volume_pct: 39.0, queue_wait_hrs: 81.2, touch_hrs: 1.4, npa_pct: 0.42 },
                      { ticket_band: "₹25L-50L New", loan_count: 782, volume_pct: 23.0, queue_wait_hrs: 74.6, touch_hrs: 2.6, npa_pct: 0.94 },
                      { ticket_band: "₹50L-2Cr", loan_count: 850, volume_pct: 25.0, queue_wait_hrs: 58.3, touch_hrs: 6.2, npa_pct: 1.51 },
                      { ticket_band: ">₹2Cr Corp", loan_count: 442, volume_pct: 13.0, queue_wait_hrs: 42.1, touch_hrs: 14.8, npa_pct: 1.88 },
                    ],
                  },
                },
                {
                  id: "rb-h3",
                  label: "External legal valuation partners breach 48-hr SLA on >40% of cases",
                  description: "Benchmark internal vs. empanelled external legal agency turnaround.",
                  level: 3,
                  status: "testing",
                  impactWeight: 7,
                  owner: "Legal Ops",
                  metricTag: "44h avg wait",
                  confidence: 74,
                  notes: "Two regional agencies in Pune/Delhi account for 58% of valuation delays.",
                  sqlEvidence: {
                    tableName: "los_vendor_valuation_sla",
                    executionMs: 184,
                    rowsScanned: "3,140 legal orders",
                    verdict: "mixed",
                    defaultConfidence: 74,
                    quantifiedImpact: "-0.9 days TAT",
                    verdictSummary:
                      "External agencies average 44 hrs (vs. 24-hr SLA), concentrated in 3 of 14 hubs.",
                    chartType: "bar",
                    chartTitle: "Valuation Turnaround Hours by Agency",
                    chartXKey: "agency",
                    chartYKey: "avg_tat_hrs",
                    chartYLabel: "Avg TAT (hrs)",
                    chartSecondaryKey: "sla_target_hrs",
                    chartSecondaryLabel: "SLA (hrs)",
                    query: `SELECT
  agency_name AS agency,
  COUNT(*) AS files,
  ROUND(AVG(tat_hours), 1) AS avg_tat_hrs,
  24.0 AS sla_target_hrs,
  ROUND(AVG(CASE WHEN tat_hours > 48 THEN 100.0 ELSE 0.0 END), 1) AS pct_over_48h
FROM los_vendor_valuation_sla
GROUP BY agency_name
ORDER BY avg_tat_hrs DESC;`,
                    columns: ["agency", "files", "avg_tat_hrs", "sla_target_hrs", "pct_over_48h"],
                    rows: [
                      { agency: "Apex Legal West", files: 810, avg_tat_hrs: 56.4, sla_target_hrs: 24, pct_over_48h: 61.2 },
                      { agency: "NorthStar Title", files: 690, avg_tat_hrs: 49.1, sla_target_hrs: 24, pct_over_48h: 48.0 },
                      { agency: "Deccan Valuers", files: 840, avg_tat_hrs: 38.2, sla_target_hrs: 24, pct_over_48h: 29.4 },
                      { agency: "MetroVerify In-House", files: 800, avg_tat_hrs: 21.8, sla_target_hrs: 24, pct_over_48h: 6.1 },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "rb-cap",
          label: "Underwriting Headcount & Capacity",
          description: "Is raw analyst staffing insufficient for current loan inflow?",
          level: 1,
          status: "disproved",
          impactWeight: 5,
          isExpanded: true,
          children: [
            {
              id: "rb-h4",
              label: "Underwriter utilization exceeds 95% due to application surge",
              description: "Compare application inflow per FTE YoY.",
              level: 3,
              status: "disproved",
              impactWeight: 4,
              owner: "Workforce Mgmt",
              metricTag: "Refuted · 68% util",
              confidence: 90,
              notes: "DISPROVED: Core underwriter utilization is only 68% once rework re-reads are stripped out.",
              sqlEvidence: {
                tableName: "hr_credit_capacity_fy25",
                executionMs: 112,
                rowsScanned: "18,400 shift records",
                verdict: "refutes",
                defaultConfidence: 90,
                quantifiedImpact: "Avoid ₹4.8 Cr unnecessary hiring",
                verdictSummary:
                  "Total demand grew only +6% YoY; rework consumes 31% of analyst hours, masking ample baseline capacity.",
                chartType: "bar",
                chartTitle: "Analyst Time Split: Value-Add vs. Rework vs. Idle",
                chartXKey: "quarter",
                chartYKey: "rework_pct",
                chartYLabel: "Rework %",
                chartSecondaryKey: "value_add_pct",
                chartSecondaryLabel: "Value-Add %",
                query: `SELECT
  quarter,
  ROUND(AVG(value_add_hrs * 100.0 / total_hrs), 1) AS value_add_pct,
  ROUND(AVG(rework_hrs * 100.0 / total_hrs), 1) AS rework_pct,
  ROUND(AVG(admin_idle_hrs * 100.0 / total_hrs), 1) AS idle_pct
FROM hr_credit_capacity_fy25
GROUP BY quarter
ORDER BY quarter;`,
                columns: ["quarter", "value_add_pct", "rework_pct", "idle_pct"],
                rows: [
                  { quarter: "Q1 FY25", value_add_pct: 58.2, rework_pct: 17.4, idle_pct: 24.4 },
                  { quarter: "Q2 FY25", value_add_pct: 54.0, rework_pct: 23.1, idle_pct: 22.9 },
                  { quarter: "Q3 FY25", value_add_pct: 48.5, rework_pct: 28.9, idle_pct: 22.6 },
                  { quarter: "Q4 FY25", value_add_pct: 45.1, rework_pct: 31.8, idle_pct: 23.1 },
                ],
              },
            },
          ],
        },
      ],
    },
    sensitivityLevers: [
      {
        id: "fpy-lift",
        label: "First-Pass Yield Improvement",
        description: "Raise intake completeness via automated GST/KYC document gate",
        unit: " pts",
        min: 0,
        max: 30,
        step: 1,
        defaultValue: 22,
        impactPerUnit: 0.42,
        implementationCost: 1.4,
        category: "margin",
      },
      {
        id: "stp-share",
        label: "Straight-Through Auto-Decisioning",
        description: "Route low-risk <₹50L renewals via automated scorecard",
        unit: "%",
        min: 0,
        max: 60,
        step: 5,
        defaultValue: 40,
        impactPerUnit: 0.24,
        implementationCost: 2.2,
        category: "cost",
      },
      {
        id: "dropoff-recovery",
        label: "Applicant Drop-Off Recovery",
        description: "Recapture lost commercial loan disbursals by hitting <4.2-day TAT",
        unit: " pts",
        min: 0,
        max: 14,
        step: 1,
        defaultValue: 9,
        impactPerUnit: 1.15,
        implementationCost: 0.6,
        category: "revenue",
      },
    ],
    actionMatrix: [
      { id: "rb-a1", title: "Mandatory digital intake checklist (GST/KYC auto-parse)", owner: "Digital Banking", impact: 9.4, feasibility: 8.6, quadrant: "Quick Win", estimatedValue: "-2.7d TAT / ₹9.2 Cr NIM", linkedNodeId: "rb-h1" },
      { id: "rb-a2", title: "Auto-approve <₹25L clean renewals via rules engine", owner: "Chief Risk Officer", impact: 9.0, feasibility: 6.2, quadrant: "Big Bet", estimatedValue: "-2.1d TAT / ₹6.8 Cr", linkedNodeId: "rb-h2" },
      { id: "rb-a3", title: "Rebalance legal valuation SLA penalties + backup vendors", owner: "Legal Ops", impact: 6.4, feasibility: 8.1, quadrant: "Quick Win", estimatedValue: "-0.9d TAT", linkedNodeId: "rb-h3" },
      { id: "rb-a4", title: "Real-time hub WIP aging board with 36-hr escalation", owner: "COO Office", impact: 5.8, feasibility: 9.0, quadrant: "Quick Win", estimatedValue: "-0.6d TAT" },
      { id: "rb-a5", title: "Hire 24 additional credit underwriters", owner: "HR", impact: 3.2, feasibility: 2.8, quadrant: "Defer", estimatedValue: "Negative ROI" },
    ],
    roadmap: [
      {
        phase: "Phase 1 · Quick Wins",
        window: "Days 1–30",
        theme: "Plug Intake Leaks",
        color: "teal",
        initiatives: [
          { title: "Launch hard validation gate for GST/KYC PDFs in LOS", owner: "Credit Ops", kpiTarget: "FPY 61% → 78%" },
          { title: "Switch Credit Committee meetings from 2×/wk to daily huddles", owner: "Chief Risk Officer", kpiTarget: "-32 hrs wait" },
          { title: "Issue corrective SLA notice to top 2 delayed valuation firms", owner: "Legal Ops", kpiTarget: "<32 hrs avg" },
        ],
      },
      {
        phase: "Phase 2 · Core Build",
        window: "Days 31–60",
        theme: "Automate Low-Risk Flow",
        color: "slate",
        initiatives: [
          { title: "Pilot rules-based STP on <₹25L renewals in 4 hubs", owner: "Risk Analytics", kpiTarget: "40% STP share" },
          { title: "Deploy OCR extraction for bank statements & financials", owner: "IT / AI Team", kpiTarget: "-65% manual prep" },
        ],
      },
      {
        phase: "Phase 3 · Scale",
        window: "Days 61–90",
        theme: "Sustain <4-Day SLA",
        color: "amber",
        initiatives: [
          { title: "Roll STP to all 14 hubs and include ₹25L–50L tier", owner: "COO", kpiTarget: "TAT ≤ 3.9 days" },
          { title: "Tie RM bonus to First-Pass Yield quality score", owner: "Sales Head", kpiTarget: "Drop-off < 6%" },
        ],
      },
    ],
    grillChallenge: {
      prompt:
        "The Head of Credit asks for ₹4.8 Cr budget to hire 24 new underwriters tomorrow. Which node proves or disproves whether hiring is actually necessary?",
      partnerHint:
        "Never solve a queue problem with headcount before separating value-add touch time from avoidable rework and batch wait time.",
      bestNodeIds: ["rb-h2", "rb-h1", "rb-h4"],
      nodeFeedback: {
        "rb-h1": {
          score: 95,
          verdict: "Partner-Grade",
          comment:
            "Excellent! Rework eats 31.8% of analyst hours because of incomplete RM docs. Fixing intake immediately unlocks hidden capacity with zero hires.",
        },
        "rb-h2": {
          score: 100,
          verdict: "Partner-Grade",
          comment:
            "Nailed it! 62% of volume (<₹50L) takes just 1.4–2.6 hrs of touch time but waits 78 hrs in manual committee queues. Auto-decisioning frees 41% capacity.",
        },
        "rb-h4": {
          score: 90,
          verdict: "Partner-Grade",
          comment:
            "Direct refutation of the hiring request—proving real utilization is 68% once rework re-reads are excluded.",
        },
        "rb-h3": {
          score: 55,
          verdict: "Solid",
          comment:
            "Important secondary leak (-0.9 days), though vendor SLAs don't directly address internal underwriting capacity.",
        },
      },
    },
  },

  // =========================================================================
  // CASE 3: Quick-Commerce Unit Economics (Pricing & Market Entry)
  // =========================================================================
  {
    id: "case-quick-commerce",
    slug: "quick-commerce-unit-economics",
    tag: "Flagship · Unit Economics",
    industry: "Quick-Commerce",
    template: "pricing",
    headline: "Tier-2 city dark stores running at -₹34 contribution margin per order.",
    title: "Tier-2 Dark Store Profitability & AOV Turnaround",
    subtitle:
      "Granular per-order P&L diagnostic covering AOV thresholds, delivery batching density, CAC vs. LTV curves, and dark-store break-even.",
    clientLabel: "SwiftCart Express",
    region: "Tier-2 India (Indore, Jaipur, Lucknow, Surat)",
    timeframe: "12-Month City Cohort Study",
    currencySymbol: "₹",
    currencyUnit: "Cr",
    baselineMetricLabel: "CM / Order",
    baselineMetricValue: -34,
    baselineMetricUnit: "",
    targetMetricValue: 18,
    accentColor: "teal",
    kpis: [
      {
        label: "CM / Order",
        value: "-₹34",
        delta: "Target +₹18 / order",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Metro +₹22",
      },
      {
        label: "Average Order Value",
        value: "₹318",
        delta: "-₹142 vs Metro avg",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Breakeven ₹465",
      },
      {
        label: "Orders / Rider / Hr",
        value: "1.9",
        delta: "Low batching (18%)",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Target 2.9+",
      },
      {
        label: "LTV : CAC Ratio",
        value: "1.3×",
        delta: "Payback 14.5 mo",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Healthy ≥ 3.0×",
      },
    ],
    scqa: {
      situation:
        "SwiftCart expanded into 4 Tier-2 cities with 28 dark stores over 9 months, capturing rapid customer adoption (1.85M monthly orders) with sub-14-minute average delivery times.",
      complication:
        "While Metro stores earn +₹22 contribution margin (CM) per order, Tier-2 stores burn -₹34/order (~₹6.3 Cr/month cash drain). Leadership is debating exiting Tier-2 entirely versus raising delivery fees.",
      question:
        "Can SwiftCart flip Tier-2 dark stores from -₹34 to ≥+₹15 CM/order within 6 months without sacrificing core demand?",
      answer:
        "Yes—do not exit. 84% of the deficit comes from three controllable levers: (1) free-delivery threshold set too low at ₹149 (pulling AOV down to ₹318), (2) 18% batching rate due to over-promised 10-min SLA in low-density zones, and (3) unbundled staple subsidies eroding take rate.",
    },
    executivePillars: [
      {
        title: "Introduce Tiered Cart Nudges & ₹299 Free-Delivery Floor",
        detail:
          "Raising free delivery from ₹149 to ₹299 (plus ₹19 convenience fee on <₹249 baskets) lifts AOV from ₹318 to ₹442 with only 6% low-margin order churn.",
        metric: "+₹29 / order",
        linkedNodeIds: ["qc-h1"],
      },
      {
        title: "Flex SLA to 15–18 Min to Double Rider Batching",
        detail:
          "Customers in Tier-2 rate reliability above 10-min speed. Relaxing dispatch window 4 minutes pushes batching from 18% to 44%, dropping delivery cost ₹16/order.",
        metric: "+₹16 / order",
        linkedNodeIds: ["qc-h2"],
      },
      {
        title: "Reallocate Promo Budget to Repeat Basket Builders",
        detail:
          "High-CAC discount hunters churn after 2 orders (LTV ₹210 vs. CAC ₹390). Cutting flat coupons saves ₹7/order while improving LTV:CAC to 3.1×.",
        metric: "+₹7 / order",
        linkedNodeIds: ["qc-h3"],
      },
    ],
    diagnostic: {
      kind: "cac_ltv",
      primaryTitle: "CAC vs. Cumulative LTV Curve (Months 1–12)",
      primarySubtitle: "Current Tier-2 payback stalls at 14.5 months vs. 5.5 months post-optimization",
      secondaryTitle: "Delivery Cost / Order vs. Batching Rate",
      secondarySubtitle: "Impact of rider orders/hour on last-mile unit economics (₹)",
      primaryData: [
        { month: "M1", currentLtv: 42, targetLtv: 88, cac: 390 },
        { month: "M3", currentLtv: 112, targetLtv: 215, cac: 390 },
        { month: "M5", currentLtv: 178, targetLtv: 365, cac: 390 },
        { month: "M7", currentLtv: 245, targetLtv: 510, cac: 390 },
        { month: "M9", currentLtv: 308, targetLtv: 645, cac: 390 },
        { month: "M12", currentLtv: 372, targetLtv: 820, cac: 390 },
      ],
      secondaryData: [
        { batchRate: "10%", costPerOrder: 64, ordersHr: 1.5 },
        { batchRate: "20%", costPerOrder: 54, ordersHr: 1.9 },
        { batchRate: "30%", costPerOrder: 46, ordersHr: 2.3 },
        { batchRate: "40%", costPerOrder: 39, ordersHr: 2.8 },
        { batchRate: "50%", costPerOrder: 33, ordersHr: 3.3 },
      ],
    },
    rootNode: {
      id: "qc-root",
      label: "Tier-2 dark stores burning -₹34 CM / order",
      description: "Decompose unit CM = (AOV × Take Rate + Fees − Promos) − (Picking + Last-Mile Delivery + Shrink).",
      level: 0,
      status: "priority",
      impactWeight: 10,
      isExpanded: true,
      children: [
        {
          id: "qc-rev",
          label: "Order Revenue & Gross Margin",
          description: "AOV, basket mix, platform/delivery fees, and promo burn.",
          level: 1,
          status: "priority",
          impactWeight: 10,
          isExpanded: true,
          children: [
            {
              id: "qc-aov",
              label: "AOV & Free-Delivery Threshold",
              description: "Share of unprofitable sub-₹250 impulse baskets.",
              level: 2,
              status: "priority",
              impactWeight: 10,
              isExpanded: true,
              children: [
                {
                  id: "qc-h1",
                  label: "Sub-₹250 baskets drive 41% of orders but 72% of total CM loss",
                  description: "Segment order profitability by AOV bucket including picking & rider fees.",
                  level: 3,
                  status: "validated",
                  impactWeight: 10,
                  owner: "Pricing & Growth",
                  metricTag: "+₹29/order upside",
                  confidence: 95,
                  notes: "Validated! Moving free delivery threshold from ₹149 to ₹299 immediately turns cohort positive.",
                  sqlEvidence: {
                    tableName: "qc_tier2_order_pnl",
                    executionMs: 520,
                    rowsScanned: "5.4M orders (90d)",
                    verdict: "confirms",
                    defaultConfidence: 95,
                    quantifiedImpact: "+₹29 CM / order",
                    verdictSummary:
                      "Orders <₹250 earn just ₹48 gross margin against ₹106 fulfillment cost (-₹58 CM), representing 72% of total burn.",
                    chartType: "bar",
                    chartTitle: "Contribution Margin (₹/Order) by AOV Bucket",
                    chartXKey: "aov_bucket",
                    chartYKey: "cm_per_order",
                    chartYLabel: "CM / Order (₹)",
                    chartSecondaryKey: "order_share_pct",
                    chartSecondaryLabel: "Order Share %",
                    query: `SELECT
  CASE
    WHEN aov_inr < 150 THEN '< ₹150'
    WHEN aov_inr < 250 THEN '₹150-249'
    WHEN aov_inr < 400 THEN '₹250-399'
    WHEN aov_inr < 600 THEN '₹400-599'
    ELSE '₹600+'
  END AS aov_bucket,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 1) AS order_share_pct,
  ROUND(AVG(gross_margin_inr), 0) AS avg_gm_inr,
  ROUND(AVG(delivery_inr + picking_inr + promo_inr), 0) AS fulfillment_inr,
  ROUND(AVG(contribution_margin_inr), 0) AS cm_per_order
FROM qc_tier2_order_pnl
WHERE city_tier = 'TIER_2'
GROUP BY 1
ORDER BY cm_per_order ASC;`,
                    columns: ["aov_bucket", "order_share_pct", "avg_gm_inr", "fulfillment_inr", "cm_per_order"],
                    rows: [
                      { aov_bucket: "< ₹150", order_share_pct: 17.4, avg_gm_inr: 29, fulfillment_inr: 101, cm_per_order: -72 },
                      { aov_bucket: "₹150-249", order_share_pct: 23.6, avg_gm_inr: 51, fulfillment_inr: 106, cm_per_order: -55 },
                      { aov_bucket: "₹250-399", order_share_pct: 28.2, avg_gm_inr: 79, fulfillment_inr: 109, cm_per_order: -30 },
                      { aov_bucket: "₹400-599", order_share_pct: 19.5, avg_gm_inr: 118, fulfillment_inr: 112, cm_per_order: 6 },
                      { aov_bucket: "₹600+", order_share_pct: 11.3, avg_gm_inr: 169, fulfillment_inr: 119, cm_per_order: 50 },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "qc-cost",
          label: "Variable Fulfillment & Last-Mile Cost",
          description: "Rider batching efficiency, dark-store picking labor, and wastage.",
          level: 1,
          status: "priority",
          impactWeight: 9,
          isExpanded: true,
          children: [
            {
              id: "qc-lastmile",
              label: "Last-Mile Batching Density",
              description: "Single-order dispatches driven by rigid 10-min promise.",
              level: 2,
              status: "priority",
              impactWeight: 9,
              isExpanded: true,
              children: [
                {
                  id: "qc-h2",
                  label: "Strict 10-min SLA caps batching at 18%, inflating rider cost by ₹16/order",
                  description: "Compare batched vs. unbatched delivery cost across Tier-2 zones.",
                  level: 3,
                  status: "validated",
                  impactWeight: 9,
                  owner: "Last-Mile Ops",
                  metricTag: "+₹16/order upside",
                  confidence: 88,
                  notes: "A/B test in Indore confirmed +4 min SLA had zero statistically significant impact on 30-day retention.",
                  sqlEvidence: {
                    tableName: "qc_rider_dispatch_telemetry",
                    executionMs: 390,
                    rowsScanned: "1.8M trips",
                    verdict: "confirms",
                    defaultConfidence: 88,
                    quantifiedImpact: "₹16 / order delivery savings",
                    verdictSummary:
                      "City zones with 15-min SLA flex achieve 43% batching and ₹38/order delivery cost vs. ₹56/order at 10-min rigid SLA.",
                    chartType: "bar",
                    chartTitle: "Delivery Cost (₹) & Batching % by SLA Policy",
                    chartXKey: "sla_mode",
                    chartYKey: "cost_per_order",
                    chartYLabel: "Rider Cost (₹)",
                    chartSecondaryKey: "batch_pct",
                    chartSecondaryLabel: "Batched %",
                    query: `SELECT
  sla_policy AS sla_mode,
  ROUND(AVG(is_batched::int) * 100.0, 1) AS batch_pct,
  ROUND(AVG(orders_per_rider_hr), 2) AS orders_hr,
  ROUND(AVG(rider_payout_inr), 1) AS cost_per_order,
  ROUND(AVG(d30_retention_pct), 1) AS d30_retention
FROM qc_rider_dispatch_telemetry
GROUP BY sla_policy
ORDER BY cost_per_order DESC;`,
                    columns: ["sla_mode", "batch_pct", "orders_hr", "cost_per_order", "d30_retention"],
                    rows: [
                      { sla_mode: "Strict 10-min", batch_pct: 18.2, orders_hr: 1.9, cost_per_order: 56.4, d30_retention: 41.2 },
                      { sla_mode: "Flex 14-min", batch_pct: 32.8, orders_hr: 2.5, cost_per_order: 45.1, d30_retention: 40.9 },
                      { sla_mode: "Flex 18-min", batch_pct: 43.9, orders_hr: 3.1, cost_per_order: 38.2, d30_retention: 40.4 },
                    ],
                  },
                },
              ],
            },
            {
              id: "qc-cac",
              label: "Promo Burn & CAC Payback",
              description: "Discounts funding one-and-done coupon hunters.",
              level: 2,
              status: "testing",
              impactWeight: 8,
              isExpanded: true,
              children: [
                {
                  id: "qc-h3",
                  label: "Flat first-order coupons destroy LTV:CAC on discount-only cohorts",
                  description: "Compare 90-day retention and promo burn across acquisition channels.",
                  level: 3,
                  status: "testing",
                  impactWeight: 8,
                  owner: "Growth Marketing",
                  metricTag: "LTV:CAC 1.3×",
                  confidence: 79,
                  notes: "Organic referrals show 3.4× LTV:CAC while coupon aggregators sit at 0.7×.",
                  sqlEvidence: {
                    tableName: "qc_cohort_acquisition",
                    executionMs: 245,
                    rowsScanned: "480K new users",
                    verdict: "confirms",
                    defaultConfidence: 79,
                    quantifiedImpact: "+₹7 / order promo savings",
                    verdictSummary:
                      "Coupon aggregator cohorts deliver ₹190 6-month LTV vs. ₹310 CAC (0.6×) — immediate pause recommended.",
                    chartType: "bar",
                    chartTitle: "CAC vs. 6-Month LTV (₹) by Acquisition Channel",
                    chartXKey: "channel",
                    chartYKey: "ltv_6m",
                    chartYLabel: "6M LTV (₹)",
                    chartSecondaryKey: "cac_inr",
                    chartSecondaryLabel: "CAC (₹)",
                    query: `SELECT
  acq_channel AS channel,
  COUNT(*) AS users,
  ROUND(AVG(cac_inr), 0) AS cac_inr,
  ROUND(AVG(ltv_6m_inr), 0) AS ltv_6m,
  ROUND(AVG(ltv_6m_inr) / NULLIF(AVG(cac_inr), 0), 2) AS ltv_cac_ratio
FROM qc_cohort_acquisition
WHERE city_tier = 'TIER_2'
GROUP BY acq_channel
ORDER BY ltv_cac_ratio DESC;`,
                    columns: ["channel", "users", "cac_inr", "ltv_6m", "ltv_cac_ratio"],
                    rows: [
                      { channel: "Referral", users: 98000, cac_inr: 185, ltv_6m: 625, ltv_cac_ratio: 3.38 },
                      { channel: "Local SEO/App", users: 142000, cac_inr: 220, ltv_6m: 540, ltv_cac_ratio: 2.45 },
                      { channel: "Paid Social", users: 135000, cac_inr: 410, ltv_6m: 380, ltv_cac_ratio: 0.93 },
                      { channel: "Coupon Aggregators", users: 105000, cac_inr: 310, ltv_6m: 190, ltv_cac_ratio: 0.61 },
                    ],
                  },
                },
              ],
            },
          ],
        },
      ],
    },
    sensitivityLevers: [
      {
        id: "qc-aov-lift",
        label: "AOV Lift (Cart Nudges + ₹299 Floor)",
        description: "Increase average basket value from ₹318 toward ₹465 breakeven",
        unit: " ₹",
        min: 0,
        max: 180,
        step: 10,
        defaultValue: 110,
        impactPerUnit: 0.23,
        implementationCost: 0.5,
        category: "revenue",
      },
      {
        id: "qc-batch-lift",
        label: "Delivery Batching Rate Increase",
        description: "Flex SLA to 15 min to pair nearby orders per rider trip",
        unit: " pts",
        min: 0,
        max: 35,
        step: 2,
        defaultValue: 22,
        impactPerUnit: 0.78,
        implementationCost: 0.8,
        category: "cost",
      },
      {
        id: "qc-promo-cut",
        label: "Unprofitable Promo Spend Cut",
        description: "Pause sub-1.0× LTV:CAC coupon aggregator channels",
        unit: " ₹",
        min: 0,
        max: 15,
        step: 1,
        defaultValue: 7,
        impactPerUnit: 1.0,
        implementationCost: 0.2,
        category: "margin",
      },
    ],
    actionMatrix: [
      { id: "qc-a1", title: "Raise free-delivery threshold ₹149 → ₹299", owner: "Product & Pricing", impact: 9.5, feasibility: 9.2, quadrant: "Quick Win", estimatedValue: "+₹29/order", linkedNodeId: "qc-h1" },
      { id: "qc-a2", title: "Relax SLA window to 14–16 min in Tier-2 zones", owner: "Dispatch Ops", impact: 8.8, feasibility: 8.5, quadrant: "Quick Win", estimatedValue: "+₹16/order", linkedNodeId: "qc-h2" },
      { id: "qc-a3", title: "Pause coupon aggregator campaigns (<0.7× LTV:CAC)", owner: "Growth Lead", impact: 7.4, feasibility: 9.4, quadrant: "Quick Win", estimatedValue: "+₹7/order", linkedNodeId: "qc-h3" },
      { id: "qc-a4", title: "Add high-margin private label staples & bakery", owner: "Category Mgmt", impact: 8.0, feasibility: 4.5, quadrant: "Big Bet", estimatedValue: "+₹11/order" },
      { id: "qc-a5", title: "Close bottom 4 underperforming dark stores", owner: "Strategy", impact: 4.8, feasibility: 5.5, quadrant: "Fill-In", estimatedValue: "Save ₹1.8 Cr/mo" },
    ],
    roadmap: [
      {
        phase: "Phase 1 · Quick Wins",
        window: "Days 1–30",
        theme: "Fix Pricing & Dispatch",
        color: "teal",
        initiatives: [
          { title: "A/B rollout of ₹299 free-delivery threshold across 28 stores", owner: "Pricing", kpiTarget: "AOV ₹318 → ₹410+" },
          { title: "Pause flat-coupon aggregator affiliates", owner: "Growth", kpiTarget: "CAC -28%" },
        ],
      },
      {
        phase: "Phase 2 · Core Build",
        window: "Days 31–60",
        theme: "Maximize Density",
        color: "slate",
        initiatives: [
          { title: "Deploy dynamic 15-min SLA batching algorithm", owner: "Tech / Ops", kpiTarget: "Batching 18% → 40%" },
          { title: "Bundle ₹99 checkout add-ons to hit free-delivery bar", owner: "Product", kpiTarget: "22% attach rate" },
        ],
      },
      {
        phase: "Phase 3 · Scale",
        window: "Days 61–90",
        theme: "Flip EBITDA Positive",
        color: "amber",
        initiatives: [
          { title: "Expand private-label assortment in top-velocity SKUs", owner: "Merchandising", kpiTarget: "+320 bps GM" },
          { title: "Store-level breakeven review gate for Tier-3 launches", owner: "CFO", kpiTarget: "CM ≥ +₹18/order" },
        ],
      },
    ],
    grillChallenge: {
      prompt:
        "The founder wants to immediately shut down all 28 Tier-2 dark stores to stop the -₹34/order bleed. What's the FIRST diagnostic branch you test before agreeing?",
      partnerHint:
        "Check whether the unit economics are structurally broken (every order loses money) OR distorted by sub-₹250 baskets and low batching.",
      bestNodeIds: ["qc-h1", "qc-h2"],
      nodeFeedback: {
        "qc-h1": {
          score: 100,
          verdict: "Partner-Grade",
          comment:
            "Sharp! Orders over ₹400 already earn +₹6 to +₹50 CM. The loss is concentrated in 41% sub-₹250 baskets—fixing the free-delivery floor flips the whole P&L.",
        },
        "qc-h2": {
          score: 90,
          verdict: "Partner-Grade",
          comment:
            "Great ops lens! 10-min rigid SLAs kill batching in Tier-2. Flexing 4 minutes slashes rider cost ₹16/order with zero retention loss.",
        },
        "qc-h3": {
          score: 70,
          verdict: "Solid",
          comment:
            "Good marketing catch, though promo burn is ₹7/order compared to ₹45/order combined from AOV + batching.",
        },
      },
    },
  },

  // =========================================================================
  // CASE 4: Enterprise SaaS Churn Turnaround (Growth Strategy)
  // =========================================================================
  {
    id: "case-saas-churn",
    slug: "enterprise-saas-churn-turnaround",
    tag: "Flagship · SaaS Growth",
    industry: "Enterprise SaaS",
    template: "profitability",
    headline: "Mid-market net revenue retention fell from 114% to 92% in 3 quarters.",
    title: "Mid-Market SaaS NRR & Expansion Playbook",
    subtitle:
      "Cohort retention heatmap, churn reason breakdown, onboarding time-to-value diagnostic, and expansion pricing turnaround.",
    clientLabel: "PulseStack Cloud",
    region: "Global (NA, EMEA, APAC)",
    timeframe: "Q1–Q4 ARR Audit",
    currencySymbol: "$",
    currencyUnit: "M",
    baselineMetricLabel: "Mid-Mkt NRR",
    baselineMetricValue: 92,
    baselineMetricUnit: "%",
    targetMetricValue: 112,
    accentColor: "slate",
    kpis: [
      {
        label: "Mid-Market NRR",
        value: "92%",
        delta: "-22 pts in 3 quarters",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Prior 114%",
      },
      {
        label: "Logo Churn (Ann.)",
        value: "18.6%",
        delta: "+7.8 pts YoY",
        trend: "up",
        positiveIsGood: false,
        benchmark: "Target <9%",
      },
      {
        label: "Time-to-First-Value",
        value: "47 days",
        delta: "Up from 19 days",
        trend: "up",
        positiveIsGood: false,
        benchmark: "Target <21d",
      },
      {
        label: "Expansion ARR %",
        value: "10.6%",
        delta: "Down from 24.8%",
        trend: "down",
        positiveIsGood: true,
        benchmark: "Top-Q 25%",
      },
    ],
    scqa: {
      situation:
        "PulseStack Cloud sells workflow automation SaaS to 1,420 mid-market companies ($42M ARR). Historically, mid-market Net Revenue Retention (NRR) averaged 114%, powered by strong seat expansion and sub-11% annual logo churn.",
      complication:
        "Within three quarters, NRR tumbled 22 points to 92%—putting $9.2M of ARR upside at risk and threatening Series C valuation multiples. Both gross churn rose and expansion stalled simultaneously.",
      question:
        "What drove the sharp 3-quarter NRR collapse, and which retention + expansion levers restore ≥110% NRR within 9 months?",
      answer:
        "Two self-inflicted fractures explain 81% of the drop: (1) cutting dedicated onboarding CSMs ballooned Time-to-First-Value from 19 to 47 days (driving 64% of logo churn before Month 6), and (2) flat legacy seat bundles capped expansion on high-usage power accounts.",
    },
    executivePillars: [
      {
        title: "Rebuild Guided Onboarding to Cut TTFV < 21 Days",
        detail:
          "Accounts failing to integrate their CRM within 21 days churn at 3.8× baseline. Restoring milestone-gated onboarding pods for $25K+ ACV accounts saves $4.1M ARR.",
        metric: "+9.8 pts NRR",
        linkedNodeIds: ["ss-h1"],
      },
      {
        title: "Introduce Usage-Based Automation Tiers for Expansion",
        detail:
          "44% of retained mid-market customers exceed 85% workflow limits yet remain on flat legacy contracts. Moving to hybrid seat + usage pricing unlocks $3.4M expansion ARR.",
        metric: "+8.1 pts NRR",
        linkedNodeIds: ["ss-h2"],
      },
      {
        title: "Deploy Early-Warning Health Score Playbooks",
        detail:
          "Automate executive sponsor outreach whenever weekly active users drop >30% over 14 days—catching silent churn 60–90 days before renewal.",
        metric: "+3.2 pts NRR",
        linkedNodeIds: ["ss-h3"],
      },
    ],
    diagnostic: {
      kind: "cohort_heatmap",
      primaryTitle: "Quarterly Logo Retention Cohort Heatmap (%)",
      primarySubtitle: "Sharp drop-off in Q2–Q4 cohorts after onboarding CSM reorganization",
      secondaryTitle: "Churned ARR Breakdown by Primary Root Cause ($M)",
      secondarySubtitle: "Exit-interview & telemetry attribution across $7.8M gross churn",
      primaryData: [
        { reason: "Poor Onboarding / TTFV", arrM: 3.1, sharePct: 40 },
        { reason: "Low Exec Adoption", arrM: 1.9, sharePct: 24 },
        { reason: "Budget Consolidation", arrM: 1.5, sharePct: 19 },
        { reason: "Competitor Feature Gap", arrM: 0.9, sharePct: 12 },
        { reason: "Support SLA Issues", arrM: 0.4, sharePct: 5 },
      ],
      secondaryData: [],
      cohortRows: [
        { cohort: "Q4 '24", customers: 142, m0: 100, m1: 98, m2: 96, m3: 94, m4: 93, m5: 91 },
        { cohort: "Q1 '25", customers: 168, m0: 100, m1: 97, m2: 95, m3: 92, m4: 89, m5: 88 },
        { cohort: "Q2 '25", customers: 184, m0: 100, m1: 95, m2: 88, m3: 83, m4: 79, m5: 76 },
        { cohort: "Q3 '25", customers: 201, m0: 100, m1: 93, m2: 85, m3: 79, m4: 74, m5: 71 },
        { cohort: "Q4 '25", customers: 215, m0: 100, m1: 91, m2: 83, m3: 77, m4: 72, m5: 69 },
      ],
    },
    rootNode: {
      id: "ss-root",
      label: "Mid-market NRR fell 114% → 92% (-22 pts)",
      description: "Decompose NRR = 100% − Gross Churn % − Contraction % + Expansion %.",
      level: 0,
      status: "priority",
      impactWeight: 10,
      isExpanded: true,
      children: [
        {
          id: "ss-churn",
          label: "Gross Logo Churn & Contraction",
          description: "Why are customers cancelling or downgrading seats at renewal?",
          level: 1,
          status: "priority",
          impactWeight: 10,
          isExpanded: true,
          children: [
            {
              id: "ss-onboard",
              label: "Onboarding & Activation Collapse",
              description: "Time-to-First-Value drift after pooled CSM shift.",
              level: 2,
              status: "priority",
              impactWeight: 10,
              isExpanded: true,
              children: [
                {
                  id: "ss-h1",
                  label: "Accounts with TTFV > 30 days churn at >3× the rate of fast activators",
                  description: "Correlate CRM integration day against 6-month retention across cohorts.",
                  level: 3,
                  status: "validated",
                  impactWeight: 10,
                  owner: "VP Customer Success",
                  metricTag: "3.8× churn risk",
                  confidence: 96,
                  notes: "Smoked gun confirmed: removing dedicated onboarding spiked TTFV from 19d → 47d.",
                  sqlEvidence: {
                    tableName: "saas_cohort_activation_events",
                    executionMs: 312,
                    rowsScanned: "1,420 accounts · 8.2M events",
                    verdict: "confirms",
                    defaultConfidence: 96,
                    quantifiedImpact: "$4.1M ARR saved (+9.8 pts NRR)",
                    verdictSummary:
                      "Accounts completing CRM integration >30 days show 31.2% churn vs. 8.2% for <14-day activators (3.8× risk).",
                    chartType: "bar",
                    chartTitle: "6-Month Churn Rate % by Time-to-First-Value Band",
                    chartXKey: "ttfv_band",
                    chartYKey: "churn_rate_pct",
                    chartYLabel: "6M Churn %",
                    chartSecondaryKey: "expansion_rate_pct",
                    chartSecondaryLabel: "Expansion %",
                    query: `WITH first_value AS (
  SELECT
    account_id,
    acv_usd,
    DATE_PART('day', first_crm_sync_ts - signup_ts) AS ttfv_days,
    churned_6m,
    expanded_6m
  FROM saas_cohort_activation_events
  WHERE segment = 'MID_MARKET'
)
SELECT
  CASE
    WHEN ttfv_days <= 14 THEN '0-14 days'
    WHEN ttfv_days <= 30 THEN '15-30 days'
    WHEN ttfv_days <= 45 THEN '31-45 days'
    ELSE '46+ days / Never'
  END AS ttfv_band,
  COUNT(*) AS accounts,
  ROUND(AVG(churned_6m::int) * 100.0, 1) AS churn_rate_pct,
  ROUND(AVG(expanded_6m::int) * 100.0, 1) AS expansion_rate_pct
FROM first_value
GROUP BY 1
ORDER BY churn_rate_pct ASC;`,
                    columns: ["ttfv_band", "accounts", "churn_rate_pct", "expansion_rate_pct"],
                    rows: [
                      { ttfv_band: "0-14 days", accounts: 382, churn_rate_pct: 8.2, expansion_rate_pct: 29.4 },
                      { ttfv_band: "15-30 days", accounts: 418, churn_rate_pct: 12.6, expansion_rate_pct: 21.0 },
                      { ttfv_band: "31-45 days", accounts: 344, churn_rate_pct: 24.8, expansion_rate_pct: 8.5 },
                      { ttfv_band: "46+ days / Never", accounts: 276, churn_rate_pct: 31.2, expansion_rate_pct: 3.1 },
                    ],
                  },
                },
                {
                  id: "ss-h3",
                  label: "Champion departure without multi-threading drives 60% of renewal shocks",
                  description: "Track churn rate by number of active department heads per account.",
                  level: 3,
                  status: "testing",
                  impactWeight: 7,
                  owner: "CS Ops",
                  metricTag: "2.4× churn delta",
                  confidence: 77,
                  notes: "Single-threaded accounts churn sharply when primary admin leaves.",
                  sqlEvidence: {
                    tableName: "crm_account_health_weekly",
                    executionMs: 219,
                    rowsScanned: "62K snapshots",
                    verdict: "confirms",
                    defaultConfidence: 77,
                    quantifiedImpact: "$1.3M ARR protected",
                    verdictSummary:
                      "Accounts with ≥3 active power users show just 7.4% churn vs. 26.8% for single-threaded logos.",
                    chartType: "bar",
                    chartTitle: "Annual Churn % by Active Executive Champions",
                    chartXKey: "champions",
                    chartYKey: "churn_pct",
                    chartYLabel: "Churn %",
                    query: `SELECT
  CASE WHEN exec_active_cnt >= 3 THEN '3+ Champions'
       WHEN exec_active_cnt = 2 THEN '2 Champions'
       ELSE '1 Champion (Risk)' END AS champions,
  COUNT(*) AS accounts,
  ROUND(AVG(churned_flag::int) * 100.0, 1) AS churn_pct
FROM crm_account_health_weekly
GROUP BY 1
ORDER BY churn_pct DESC;`,
                    columns: ["champions", "accounts", "churn_pct"],
                    rows: [
                      { champions: "1 Champion (Risk)", accounts: 495, churn_pct: 26.8 },
                      { champions: "2 Champions", accounts: 512, churn_pct: 14.1 },
                      { champions: "3+ Champions", accounts: 413, churn_pct: 7.4 },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "ss-exp",
          label: "Expansion ARR Stall",
          description: "Why did upsell revenue fall from 24.8% to 10.6%?",
          level: 1,
          status: "priority",
          impactWeight: 9,
          isExpanded: true,
          children: [
            {
              id: "ss-pack",
              label: "Packaging & Usage Monetization",
              description: "Flat legacy contracts failing to capture workflow automation growth.",
              level: 2,
              status: "priority",
              impactWeight: 9,
              isExpanded: true,
              children: [
                {
                  id: "ss-h2",
                  label: "Power users exceed 85% workflow quota with zero automated expansion triggers",
                  description: "Quantify untapped ARR locked inside capped legacy annual plans.",
                  level: 3,
                  status: "validated",
                  impactWeight: 9,
                  owner: "RevOps / Pricing",
                  metricTag: "$3.4M unlocked",
                  confidence: 90,
                  notes: "44% of retained mid-market logos run at >85% workflow utilization on grandfathered flat tiers.",
                  sqlEvidence: {
                    tableName: "billing_usage_vs_plan",
                    executionMs: 274,
                    rowsScanned: "1,156 active accounts",
                    verdict: "confirms",
                    defaultConfidence: 90,
                    quantifiedImpact: "$3.4M Expansion ARR (+8.1 pts NRR)",
                    verdictSummary:
                      "508 active accounts exceed 85% capacity on flat plans—prime candidates for hybrid usage tiers.",
                    chartType: "bar",
                    chartTitle: "Accounts & Untapped Expansion ARR ($M) by Usage Band",
                    chartXKey: "usage_band",
                    chartYKey: "untapped_arr_m",
                    chartYLabel: "Untapped ARR ($M)",
                    chartSecondaryKey: "accounts",
                    chartSecondaryLabel: "Accounts",
                    query: `SELECT
  usage_utilization_band AS usage_band,
  COUNT(*) AS accounts,
  ROUND(SUM(current_arr_usd) / 1e6, 2) AS current_arr_m,
  ROUND(SUM(potential_upgrade_arr_usd) / 1e6, 2) AS untapped_arr_m
FROM billing_usage_vs_plan
WHERE plan_type = 'LEGACY_FLAT'
GROUP BY 1
ORDER BY untapped_arr_m DESC;`,
                    columns: ["usage_band", "accounts", "current_arr_m", "untapped_arr_m"],
                    rows: [
                      { usage_band: "85%-100% Cap", accounts: 312, current_arr_m: 10.4, untapped_arr_m: 2.1 },
                      { usage_band: ">100% Overage", accounts: 196, current_arr_m: 6.8, untapped_arr_m: 1.3 },
                      { usage_band: "50%-84% Mid", accounts: 398, current_arr_m: 12.1, untapped_arr_m: 0.4 },
                      { usage_band: "<50% Low", accounts: 250, current_arr_m: 6.9, untapped_arr_m: 0.0 },
                    ],
                  },
                },
              ],
            },
          ],
        },
        {
          id: "ss-prod",
          label: "Competitor Feature Parity",
          description: "Is a rival stealing logos on core functionality?",
          level: 1,
          status: "disproved",
          impactWeight: 4,
          isExpanded: true,
          children: [
            {
              id: "ss-h4",
              label: "Product missing features caused >40% of mid-market churn",
              description: "Verify win/loss and exit survey share attributed to product gaps.",
              level: 3,
              status: "disproved",
              impactWeight: 4,
              owner: "Product Mgmt",
              metricTag: "Refuted · 12% share",
              confidence: 88,
              notes: "DISPROVED: Only 12% of churned ARR cited feature gaps; NPS among activated users remains 64.",
              sqlEvidence: {
                tableName: "crm_churn_reason_audit",
                executionMs: 132,
                rowsScanned: "264 lost logos",
                verdict: "refutes",
                defaultConfidence: 88,
                quantifiedImpact: "Avoid roadmap derail",
                verdictSummary:
                  "Feature gaps drive just 12% ($0.9M) of churn—do not freeze GTM to chase feature parity.",
                chartType: "bar",
                chartTitle: "Churned ARR ($M) by Exit Interview Reason",
                chartXKey: "reason",
                chartYKey: "arr_m",
                chartYLabel: "Churned ARR ($M)",
                query: `SELECT
  primary_exit_reason AS reason,
  COUNT(*) AS lost_logos,
  ROUND(SUM(arr_usd) / 1e6, 2) AS arr_m
FROM crm_churn_reason_audit
GROUP BY primary_exit_reason
ORDER BY arr_m DESC;`,
                columns: ["reason", "lost_logos", "arr_m"],
                rows: [
                  { reason: "Poor Onboarding", lost_logos: 108, arr_m: 3.1 },
                  { reason: "Low Adoption", lost_logos: 62, arr_m: 1.9 },
                  { reason: "Budget Cuts", lost_logos: 48, arr_m: 1.5 },
                  { reason: "Feature Gap", lost_logos: 31, arr_m: 0.9 },
                  { reason: "Support SLA", lost_logos: 15, arr_m: 0.4 },
                ],
              },
            },
          ],
        },
      ],
    },
    sensitivityLevers: [
      {
        id: "ss-churn-cut",
        label: "Gross Logo Churn Reduction",
        description: "Cut churn via guided 21-day onboarding pod",
        unit: " pts",
        min: 0,
        max: 12,
        step: 0.5,
        defaultValue: 7.5,
        impactPerUnit: 0.54,
        implementationCost: 1.1,
        category: "retention",
      },
      {
        id: "ss-exp-lift",
        label: "Usage-Based Expansion Capture",
        description: "Convert legacy >85% usage accounts to hybrid pricing",
        unit: " pts",
        min: 0,
        max: 14,
        step: 1,
        defaultValue: 8,
        impactPerUnit: 0.42,
        implementationCost: 0.9,
        category: "revenue",
      },
      {
        id: "ss-health-save",
        label: "Early-Warning Save Rate",
        description: "Rescue at-risk single-threaded accounts before renewal",
        unit: " pts",
        min: 0,
        max: 6,
        step: 0.5,
        defaultValue: 3,
        impactPerUnit: 0.45,
        implementationCost: 0.4,
        category: "retention",
      },
    ],
    actionMatrix: [
      { id: "ss-a1", title: "Reinstate 21-day onboarding pods for $25K+ ACV", owner: "VP CS", impact: 9.6, feasibility: 8.4, quadrant: "Quick Win", estimatedValue: "+$4.1M ARR", linkedNodeId: "ss-h1" },
      { id: "ss-a2", title: "Automated health-score alerts for WAU drop >30%", owner: "CS Ops", impact: 7.2, feasibility: 9.1, quadrant: "Quick Win", estimatedValue: "+$1.3M ARR", linkedNodeId: "ss-h3" },
      { id: "ss-a3", title: "Launch hybrid seat + workflow usage pricing tier", owner: "RevOps + Product", impact: 8.9, feasibility: 5.7, quadrant: "Big Bet", estimatedValue: "+$3.4M ARR", linkedNodeId: "ss-h2" },
      { id: "ss-a4", title: "Executive QBR multi-threading playbook", owner: "Account Execs", impact: 6.5, feasibility: 7.4, quadrant: "Quick Win", estimatedValue: "+$0.9M ARR" },
      { id: "ss-a5", title: "Full platform UI redesign for parity", owner: "Engineering", impact: 3.0, feasibility: 2.2, quadrant: "Defer", estimatedValue: "Low ROI" },
    ],
    roadmap: [
      {
        phase: "Phase 1 · Quick Wins",
        window: "Days 1–30",
        theme: "Stop Early-Cohort Churn",
        color: "teal",
        initiatives: [
          { title: "Assign dedicated onboarding specialist to every new $25K+ logo", owner: "VP CS", kpiTarget: "TTFV 47d → 24d" },
          { title: "Ship automated WAU drop alert to Slack for CSM intervention", owner: "CS Ops", kpiTarget: "100% risk flagged" },
        ],
      },
      {
        phase: "Phase 2 · Core Build",
        window: "Days 31–60",
        theme: "Unlock Expansion ARR",
        color: "slate",
        initiatives: [
          { title: "Pilot hybrid usage pricing on 50 renewals above 85% cap", owner: "RevOps", kpiTarget: "+22% uplift" },
          { title: "Embed guided in-app CRM integration wizard", owner: "Product", kpiTarget: "TTFV < 18 days" },
        ],
      },
      {
        phase: "Phase 3 · Scale",
        window: "Days 61–90",
        theme: "Restore 110%+ NRR",
        color: "amber",
        initiatives: [
          { title: "Migrate all 508 capped legacy accounts at renewal", owner: "Sales + CS", kpiTarget: "+$3.4M ARR" },
          { title: "Track cohort NRR weekly at Executive Leadership sync", owner: "CEO / CFO", kpiTarget: "NRR ≥ 112%" },
        ],
      },
    ],
    grillChallenge: {
      prompt:
        "The Board is pushing Product to freeze GTM and spend 6 months building competitor features. Which hypothesis tests whether the NRR drop is truly a product gap vs. an execution/pricing fracture?",
      partnerHint:
        "Always check WHEN in the customer lifecycle churn happens! Late-year renewal losses suggest competitors; sharp Month 2–4 drop-offs scream onboarding.",
      bestNodeIds: ["ss-h1", "ss-h4", "ss-h2"],
      nodeFeedback: {
        "ss-h1": {
          score: 100,
          verdict: "Partner-Grade",
          comment:
            "Bullseye! Cohort heatmap shows churn spiking at Month 2–4 right after onboarding CSMs were removed—proving TTFV (3.8× churn risk) is the #1 culprit.",
        },
        "ss-h4": {
          score: 92,
          verdict: "Partner-Grade",
          comment:
            "Great hypothesis-testing discipline: directly disproving the Board's assumption (feature gaps = just 12% of churn).",
        },
        "ss-h2": {
          score: 85,
          verdict: "Solid",
          comment:
            "Strong growth lens! Unlocks +8.1 pts of NRR via expansion pricing, though plug gross churn first so the bucket stops leaking.",
        },
      },
    },
  },
];
