"use client";

import { useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  ReferenceLine,
} from "recharts";
import { ArrowRight, TrendingUp, Clock, Coins, Layers, RotateCcw } from "lucide-react";
import { CaseStudy } from "@/types/case";
import { CaseDiagnosticChart } from "./CaseDiagnosticChart";

interface Step4FinancialSimProps {
  caseStudy: CaseStudy;
  leverValues: Record<string, number>;
  onChangeLever: (id: string, value: number) => void;
  onApplyPreset: (mode: "conservative" | "base" | "upside") => void;
  onResetLevers: () => void;
  onNext: () => void;
  isDarkMode: boolean;
}

export function Step4FinancialSim({
  caseStudy,
  leverValues,
  onChangeLever,
  onApplyPreset,
  onResetLevers,
  onNext,
  isDarkMode,
}: Step4FinancialSimProps) {
  const { totalLift, totalCost, paybackMonths, projectedMetric, waterfallData } = useMemo(() => {
    let lift = 0;
    let cost = 0;
    const steps: {
      name: string;
      offset: number;
      barValue: number;
      displayValue: number;
      type: "base" | "lift" | "total";
    }[] = [];

    const base =
      caseStudy.id === "case-quick-commerce"
        ? -34
        : caseStudy.id === "case-retail-banking-ops"
        ? 0
        : caseStudy.baselineMetricValue;

    let running = base;

    steps.push({
      name: caseStudy.id === "case-retail-banking-ops" ? "Start" : "Today",
      offset: base < 0 ? base : 0,
      barValue: Math.max(Math.abs(base), 2),
      displayValue: base,
      type: "base",
    });

    for (const lever of caseStudy.sensitivityLevers) {
      const val = leverValues[lever.id] ?? lever.defaultValue;
      const impact = Number((val * lever.impactPerUnit).toFixed(2));
      lift += impact;
      if (val > 0) cost += lever.implementationCost;
      const start = Math.min(running, running + impact);
      running = Number((running + impact).toFixed(2));
      steps.push({
        name: lever.label.split(" ").slice(0, 2).join(" "),
        offset: start,
        barValue: Number(Math.abs(impact).toFixed(2)),
        displayValue: impact,
        type: "lift",
      });
    }

    const totalVal = Number((base + lift).toFixed(2));
    steps.push({
      name: "Target",
      offset: totalVal < 0 ? totalVal : 0,
      barValue: Math.max(Math.abs(totalVal), 2),
      displayValue: totalVal,
      type: "total",
    });

    const monthlyBenefit = lift / 12;
    const payback = monthlyBenefit > 0 ? Math.max(1, Math.round(cost / monthlyBenefit)) : 0;

    return {
      totalLift: Number(lift.toFixed(1)),
      totalCost: Number(cost.toFixed(1)),
      paybackMonths: payback,
      projectedMetric: Number((base + lift).toFixed(1)),
      waterfallData: steps,
    };
  }, [caseStudy, leverValues]);

  const axisColor = isDarkMode ? "#B8BCC4" : "#444746";
  const gridColor = isDarkMode ? "#2C3340" : "#E6EBF2";
  const unitLabel =
    caseStudy.id === "case-quick-commerce"
      ? "₹/order"
      : caseStudy.id === "case-saas-churn"
      ? "pts NRR"
      : `${caseStudy.currencySymbol}${caseStudy.currencyUnit}`;
  const roiMultiple = totalCost > 0 ? (totalLift / totalCost).toFixed(1) : "—";

  return (
    <div className="space-y-6">
      <div className="m3-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--md-on-surface)]">
            Impact Simulator
          </h2>
          <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
            Drag any slider — or tap a preset scenario — to watch the payoff update instantly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full bg-[var(--md-surface-container)] p-1">
            {(["conservative", "base", "upside"] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize text-[var(--md-on-surface)] hover:bg-[var(--md-surface-lowest)] transition-colors cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onResetLevers}
            className="w-9 h-9 rounded-full bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] flex items-center justify-center text-[var(--md-on-surface-variant)] cursor-pointer"
            title="Reset to Base"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
          >
            1-Page Memo <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Material 3 Tonal Output Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-[24px] bg-[var(--md-primary)] text-[var(--md-on-primary)] p-5 shadow-[var(--md-elevation-2)]">
          <div className="flex items-center gap-1.5 text-xs font-semibold opacity-90">
            <TrendingUp className="w-4 h-4" /> Estimated Upside
          </div>
          <div className="font-display text-3xl font-bold mt-2 tracking-tight">
            +{totalLift}
            <span className="text-sm font-sans font-medium opacity-85 ml-1">{unitLabel}</span>
          </div>
          <div className="text-[11px] opacity-80 mt-1">Yearly impact at steady state</div>
        </div>

        <div className="m3-card p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--md-on-surface-variant)]">
            <Layers className="w-4 h-4 text-[var(--md-success)]" /> New Projected Level
          </div>
          <div className="font-display text-3xl font-bold text-[var(--md-on-surface)] mt-2">
            {projectedMetric}
            <span className="text-sm font-sans font-medium text-[var(--md-on-surface-variant)] ml-1">
              {caseStudy.id === "case-quick-commerce"
                ? "₹/ord"
                : caseStudy.id === "case-saas-churn"
                ? "%"
                : caseStudy.currencyUnit}
            </span>
          </div>
          <div className="text-[11px] text-[var(--md-success)] font-semibold mt-1">
            Goal: {caseStudy.targetMetricValue}
            {caseStudy.id === "case-saas-churn" ? "%" : ""}
          </div>
        </div>

        <div className="m3-card p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--md-on-surface-variant)]">
            <Clock className="w-4 h-4 text-[#B06000] dark:text-[#FFBA49]" /> Payback Time
          </div>
          <div className="font-display text-3xl font-bold text-[var(--md-on-surface)] mt-2">
            {paybackMonths > 0 ? `${paybackMonths} mo` : "—"}
          </div>
          <div className="text-[11px] text-[var(--md-on-surface-variant)] mt-1">
            Est. cost: {caseStudy.currencySymbol}
            {totalCost} {caseStudy.currencyUnit}
          </div>
        </div>

        <div className="m3-card p-5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--md-on-surface-variant)]">
            <Coins className="w-4 h-4 text-[var(--md-primary)]" /> Year-1 Return
          </div>
          <div className="font-display text-3xl font-bold text-[var(--md-on-surface)] mt-2">
            {roiMultiple}×
          </div>
          <div className="text-[11px] text-[var(--md-on-surface-variant)] mt-1">
            Gain per {caseStudy.currencySymbol}1 spent
          </div>
        </div>
      </div>

      {/* Sliders + Waterfall */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 m3-card p-6 space-y-5">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)]">
              Adjust the Levers
            </h3>
            <p className="text-xs text-[var(--md-on-surface-variant)]">
              See which single action moves the needle the most.
            </p>
          </div>

          <div className="space-y-5">
            {caseStudy.sensitivityLevers.map((lever) => {
              const val = leverValues[lever.id] ?? lever.defaultValue;
              const impact = (val * lever.impactPerUnit).toFixed(1);
              return (
                <div key={lever.id} className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-[var(--md-on-surface)]">
                        {lever.label}
                      </div>
                      <div className="text-[11px] text-[var(--md-on-surface-variant)]">
                        {lever.description}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-sm font-bold text-[var(--md-on-surface)]">
                        +{val}
                        {lever.unit}
                      </div>
                      <div className="font-mono text-[11px] font-semibold text-[var(--md-success)]">
                        +{impact} {unitLabel}
                      </div>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={lever.min}
                    max={lever.max}
                    step={lever.step}
                    value={val}
                    onChange={(e) => onChangeLever(lever.id, Number(e.target.value))}
                    className="studio-slider w-full"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 m3-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)]">
              Step-by-Step Value Bridge ({unitLabel})
            </h3>
            <p className="text-xs text-[var(--md-on-surface-variant)] mb-4">
              How each fix stacks together to get from today&apos;s starting point to the goal
            </p>
          </div>
          <div className="h-[310px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterfallData} margin={{ top: 12, right: 16, left: 4, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: axisColor }} interval={0} />
                <YAxis tick={{ fontSize: 11, fill: axisColor }} />
                <ReferenceLine y={0} stroke={axisColor} strokeOpacity={0.4} />
                <Tooltip
                  formatter={(value, name, props) => {
                    if (name === "offset") return [null, null];
                    const raw = props?.payload?.displayValue;
                    return [`${raw > 0 ? "+" : ""}${raw} ${unitLabel}`, "Contribution"];
                  }}
                />
                <Bar dataKey="offset" stackId="wf" fill="transparent" isAnimationActive={false} />
                <Bar dataKey="barValue" stackId="wf" radius={[10, 10, 4, 4]}>
                  {waterfallData.map((entry, idx) => (
                    <Cell
                      key={idx}
                      fill={
                        entry.type === "base"
                          ? isDarkMode
                            ? "#8AB4F8"
                            : "#5F6368"
                          : entry.type === "lift"
                          ? isDarkMode
                            ? "#6DD58C"
                            : "#146C2E"
                          : isDarkMode
                          ? "#A8C7FA"
                          : "#0B57D0"
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-center gap-5 pt-2 text-[11px] text-[var(--md-on-surface-variant)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5F6368] dark:bg-[#8AB4F8]" /> Today
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#146C2E] dark:bg-[#6DD58C]" /> Gain per Fix
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#0B57D0] dark:bg-[#A8C7FA]" /> Target
            </span>
          </div>
        </div>
      </div>

      <CaseDiagnosticChart diagnostic={caseStudy.diagnostic} isDarkMode={isDarkMode} />
    </div>
  );
}
