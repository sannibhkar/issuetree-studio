export type NodeStatus =
  | "unexamined"
  | "priority"
  | "testing"
  | "validated"
  | "disproved";

export type TemplateType =
  | "profitability"
  | "market_entry"
  | "ma"
  | "pricing"
  | "operations";

export type WorkflowStep = 1 | 2 | 3 | 4 | 5;

export interface ChartDatum {
  name: string;
  value: number;
  secondary?: number;
  target?: number;
  color?: string;
}

export interface SqlEvidence {
  tableName: string;
  query: string;
  executionMs: number;
  rowsScanned: string;
  columns: string[];
  rows: Record<string, string | number>[];
  chartType: "bar" | "line" | "area" | "composed";
  chartTitle: string;
  chartXKey: string;
  chartYKey: string;
  chartYLabel: string;
  chartSecondaryKey?: string;
  chartSecondaryLabel?: string;
  verdict: "confirms" | "refutes" | "mixed";
  verdictSummary: string;
  defaultConfidence: number;
  quantifiedImpact?: string;
}

export interface TreeNode {
  id: string;
  label: string;
  description: string;
  level: 0 | 1 | 2 | 3;
  status: NodeStatus;
  impactWeight: number; // 1-10 for sizing & Grill Me scoring
  owner?: string;
  metricTag?: string;
  isExpanded?: boolean;
  confidence?: number;
  notes?: string;
  sqlEvidence?: SqlEvidence;
  grillFeedback?: string;
  children?: TreeNode[];
}

export interface KpiCard {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down" | "neutral";
  positiveIsGood?: boolean;
  benchmark?: string;
}

export interface ScqaFrame {
  situation: string;
  complication: string;
  question: string;
  answer: string;
}

export interface SensitivityLever {
  id: string;
  label: string;
  description: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  impactPerUnit: number; // In currencyUnit (e.g. ₹ Cr or $M) per 1 unit
  implementationCost: number; // One-time cost in currencyUnit
  category: "revenue" | "cost" | "margin" | "retention";
}

export interface ActionMatrixItem {
  id: string;
  title: string;
  owner: string;
  impact: number; // 1-10
  feasibility: number; // 1-10
  quadrant: "Quick Win" | "Big Bet" | "Fill-In" | "Defer";
  estimatedValue: string;
  linkedNodeId?: string;
}

export interface RoadmapPhase {
  phase: string;
  window: string;
  theme: string;
  color: "teal" | "slate" | "amber";
  initiatives: {
    title: string;
    owner: string;
    kpiTarget: string;
  }[];
}

export interface GrillChallenge {
  prompt: string;
  partnerHint: string;
  bestNodeIds: string[];
  nodeFeedback: Record<
    string,
    { score: number; verdict: "Partner-Grade" | "Solid" | "Low-Yield"; comment: string }
  >;
}

export interface CaseDiagnosticData {
  kind: "funnel_waterfall" | "pareto_rework" | "cac_ltv" | "cohort_heatmap";
  primaryTitle: string;
  primarySubtitle: string;
  secondaryTitle: string;
  secondarySubtitle: string;
  primaryData: Record<string, string | number>[];
  secondaryData: Record<string, string | number>[];
  cohortRows?: {
    cohort: string;
    customers: number;
    m0: number;
    m1: number;
    m2: number;
    m3: number;
    m4: number;
    m5: number;
  }[];
}

export interface CaseStudy {
  id: string;
  slug: string;
  tag: string;
  industry: string;
  template: TemplateType;
  headline: string;
  title: string;
  subtitle: string;
  clientLabel: string;
  region: string;
  timeframe: string;
  currencySymbol: string;
  currencyUnit: string;
  baselineMetricLabel: string;
  baselineMetricValue: number; // e.g., EBITDA in ₹ Cr or NRR %
  baselineMetricUnit: string;
  targetMetricValue: number;
  accentColor: "teal" | "amber" | "slate" | "navy";
  kpis: KpiCard[];
  scqa: ScqaFrame;
  rootNode: TreeNode;
  sensitivityLevers: SensitivityLever[];
  actionMatrix: ActionMatrixItem[];
  roadmap: RoadmapPhase[];
  grillChallenge: GrillChallenge;
  diagnostic: CaseDiagnosticData;
  executivePillars: {
    title: string;
    detail: string;
    metric: string;
    linkedNodeIds: string[];
  }[];
}
