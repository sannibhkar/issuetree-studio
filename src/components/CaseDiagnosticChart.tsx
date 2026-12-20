"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LineChart,
  Line,
  ComposedChart,
  Legend,
  Cell,
} from "recharts";
import { Lightbulb } from "lucide-react";
import { CaseDiagnosticData } from "@/types/case";

interface CaseDiagnosticChartProps {
  diagnostic: CaseDiagnosticData;
  isDarkMode?: boolean;
}

const PLAIN_INSIGHTS: Record<CaseDiagnosticData["kind"], { primary: string; secondary: string }> = {
  funnel_waterfall: {
    primary: "Out of 117 sales opportunities, only 28 become signed deals — the biggest drop happens right after technical specs.",
    secondary: "Regions with higher rebate payouts (amber bars) consistently end up with thinner leftover gross margin.",
  },
  pareto_rework: {
    primary: "Just two slow steps (Committee Queue + Document Rework) cause 61% of the entire loan approval delay.",
    secondary: "Smaller loans actually bounce back for missing paperwork the most often — even though they carry the lowest risk.",
  },
  cac_ltv: {
    primary: "Today it takes over 12 months to earn back marketing costs. Fixing order size cuts payback in half (green line crosses faster).",
    secondary: "Bundling more orders per rider trip sharply cuts delivery cost per order from ₹64 down to ₹33.",
  },
  cohort_heatmap: {
    primary: "Darker green = more customers staying. Newer cohorts (bottom rows) dropped faster right after onboarding support changed.",
    secondary: "Slow setup & onboarding drives more lost revenue ($3.1M) than every other churn reason combined.",
  },
};

function InsightStrip({ text }: { text: string }) {
  return (
    <div className="mt-4 rounded-2xl bg-[var(--md-surface-low)] px-3.5 py-2.5 flex items-start gap-2 text-xs text-[var(--md-on-surface-variant)] leading-relaxed">
      <Lightbulb className="w-3.5 h-3.5 text-[var(--md-primary)] shrink-0 mt-0.5" />
      <span>
        <strong className="text-[var(--md-on-surface)]">In short:</strong> {text}
      </span>
    </div>
  );
}

export function CaseDiagnosticChart({ diagnostic, isDarkMode }: CaseDiagnosticChartProps) {
  const axisColor = isDarkMode ? "#B8BCC4" : "#444746";
  const gridColor = isDarkMode ? "#2C3340" : "#E6EBF2";
  const tooltipStyle = {
    backgroundColor: isDarkMode ? "#191D24" : "#FFFFFF",
    borderColor: isDarkMode ? "#313844" : "#DBE1EA",
    borderRadius: "16px",
    fontSize: "12px",
    boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
    color: isDarkMode ? "#E3E5E9" : "#1F1F1F",
  };

  const insights = PLAIN_INSIGHTS[diagnostic.kind];
  const blue = isDarkMode ? "#A8C7FA" : "#0B57D0";
  const green = isDarkMode ? "#6DD58C" : "#146C2E";
  const amber = isDarkMode ? "#FFBA49" : "#E37400";
  const slate = isDarkMode ? "#8AB4F8" : "#4F7CD9";

  if (diagnostic.kind === "cohort_heatmap" && diagnostic.cohortRows) {
    const heatCellColor = (val: number) => {
      if (val >= 93) return "bg-[#146C2E] text-white";
      if (val >= 86) return "bg-[#34A853] text-white";
      if (val >= 80) return "bg-[#C4EED0] text-[#072711]";
      if (val >= 75) return "bg-[#FFE2A8] text-[#2E1500]";
      return "bg-[#F9DEDC] text-[#410E0B]";
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="m3-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
              {diagnostic.primaryTitle}
            </h4>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
              {diagnostic.primarySubtitle}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-separate border-spacing-1">
                <thead>
                  <tr className="text-[var(--md-on-surface-variant)]">
                    <th className="text-left px-2 py-1 font-sans font-semibold">Cohort</th>
                    <th className="text-right px-2 py-1 font-sans font-semibold">Cust.</th>
                    <th className="text-center py-1">M0</th>
                    <th className="text-center py-1">M1</th>
                    <th className="text-center py-1">M2</th>
                    <th className="text-center py-1">M3</th>
                    <th className="text-center py-1">M4</th>
                    <th className="text-center py-1">M5</th>
                  </tr>
                </thead>
                <tbody>
                  {diagnostic.cohortRows.map((r) => (
                    <tr key={r.cohort}>
                      <td className="px-2 py-1 font-semibold text-[var(--md-on-surface)] whitespace-nowrap">
                        {r.cohort}
                      </td>
                      <td className="px-2 py-1 text-right text-[var(--md-on-surface-variant)]">
                        {r.customers}
                      </td>
                      {[r.m0, r.m1, r.m2, r.m3, r.m4, r.m5].map((v, i) => (
                        <td
                          key={i}
                          className={`text-center py-1.5 px-2 rounded-lg font-semibold ${heatCellColor(v)}`}
                        >
                          {v}%
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <InsightStrip text={insights.primary} />
        </div>

        <div className="m3-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
              {diagnostic.secondaryTitle}
            </h4>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
              {diagnostic.secondarySubtitle}
            </p>
            <div className="h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={diagnostic.primaryData} layout="vertical" margin={{ left: 6, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11, fill: axisColor }} unit="M" />
                  <YAxis type="category" dataKey="reason" width={135} tick={{ fontSize: 11, fill: axisColor }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="arrM" name="Churned ARR ($M)" radius={[0, 8, 8, 0]}>
                    {diagnostic.primaryData.map((_, idx) => (
                      <Cell key={idx} fill={idx === 0 ? blue : idx === 1 ? slate : amber} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <InsightStrip text={insights.secondary} />
        </div>
      </div>
    );
  }

  if (diagnostic.kind === "pareto_rework") {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="m3-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
              {diagnostic.primaryTitle}
            </h4>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
              {diagnostic.primarySubtitle}
            </p>
            <div className="h-[235px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={diagnostic.primaryData} margin={{ bottom: 18 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="stage" tick={{ fontSize: 10, fill: axisColor }} interval={0} angle={-12} textAnchor="end" height={45} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: axisColor }} />
                  <YAxis yAxisId="right" orientation="right" domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: axisColor }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar yAxisId="left" dataKey="hours" name="Hours / Loan" fill={blue} radius={[8, 8, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="cumPct" name="Cumulative %" stroke={amber} strokeWidth={2.5} dot={{ r: 4 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          <InsightStrip text={insights.primary} />
        </div>

        <div className="m3-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
              {diagnostic.secondaryTitle}
            </h4>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
              {diagnostic.secondarySubtitle}
            </p>
            <div className="h-[235px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={diagnostic.secondaryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="tier" tick={{ fontSize: 11, fill: axisColor }} />
                  <YAxis tick={{ fontSize: 11, fill: axisColor }} unit="%" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar dataKey="reworkPct" name="Rework Loop %" fill={amber} radius={[8, 8, 0, 0]} />
                  <Bar dataKey="slaBreach" name="SLA Breach %" fill={blue} radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <InsightStrip text={insights.secondary} />
        </div>
      </div>
    );
  }

  if (diagnostic.kind === "cac_ltv") {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="m3-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
              {diagnostic.primaryTitle}
            </h4>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
              {diagnostic.primarySubtitle}
            </p>
            <div className="h-[235px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={diagnostic.primaryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: axisColor }} />
                  <YAxis tick={{ fontSize: 11, fill: axisColor }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Line type="monotone" dataKey="targetLtv" name="After Fixes LTV (₹)" stroke={green} strokeWidth={2.5} dot={{ r: 3.5 }} />
                  <Line type="monotone" dataKey="currentLtv" name="Today LTV (₹)" stroke={blue} strokeWidth={2} />
                  <Line type="monotone" dataKey="cac" name="Customer Acq Cost (₹)" stroke={amber} strokeWidth={2} strokeDasharray="5 5" dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <InsightStrip text={insights.primary} />
        </div>

        <div className="m3-card p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
              {diagnostic.secondaryTitle}
            </h4>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
              {diagnostic.secondarySubtitle}
            </p>
            <div className="h-[235px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={diagnostic.secondaryData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="batchRate" tick={{ fontSize: 11, fill: axisColor }} />
                  <YAxis yAxisId="left" tick={{ fontSize: 11, fill: axisColor }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: axisColor }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                  <Bar yAxisId="left" dataKey="costPerOrder" name="Delivery Cost (₹)" fill={blue} radius={[8, 8, 0, 0]} />
                  <Line yAxisId="right" type="monotone" dataKey="ordersHr" name="Orders / Hr" stroke={green} strokeWidth={2.5} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
          <InsightStrip text={insights.secondary} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="m3-card p-6 flex flex-col justify-between">
        <div>
          <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
            {diagnostic.primaryTitle}
          </h4>
          <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
            {diagnostic.primarySubtitle}
          </p>
          <div className="h-[235px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diagnostic.primaryData} layout="vertical" margin={{ left: 6, right: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: axisColor }} />
                <YAxis type="category" dataKey="stage" width={125} tick={{ fontSize: 11, fill: axisColor }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" name="Deals" radius={[0, 8, 8, 0]}>
                  {diagnostic.primaryData.map((_, idx) => (
                    <Cell key={idx} fill={[blue, slate, "#34A853", amber, green][idx % 5]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <InsightStrip text={insights.primary} />
      </div>

      <div className="m3-card p-6 flex flex-col justify-between">
        <div>
          <h4 className="font-display text-base font-bold text-[var(--md-on-surface)]">
            {diagnostic.secondaryTitle}
          </h4>
          <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5 mb-4">
            {diagnostic.secondarySubtitle}
          </p>
          <div className="h-[235px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={diagnostic.secondaryData}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="region" tick={{ fontSize: 11, fill: axisColor }} />
                <YAxis tick={{ fontSize: 11, fill: axisColor }} unit="%" />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
                <Bar dataKey="grossMargin" name="Gross Margin %" fill={blue} radius={[8, 8, 0, 0]} />
                <Bar dataKey="rebatePct" name="Rebate Leakage %" fill={amber} radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <InsightStrip text={insights.secondary} />
      </div>
    </div>
  );
}
