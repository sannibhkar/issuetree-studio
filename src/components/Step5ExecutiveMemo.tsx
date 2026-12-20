"use client";

import { useMemo, useState } from "react";
import {
  Printer,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Target,
  ShieldCheck,
  Share2,
} from "lucide-react";
import { CaseStudy } from "@/types/case";
import { getHypothesisNodes } from "@/lib/treeUtils";

interface Step5ExecutiveMemoProps {
  caseStudy: CaseStudy;
  leverValues: Record<string, number>;
  onOpenShare: () => void;
}

export function Step5ExecutiveMemo({
  caseStudy,
  leverValues,
  onOpenShare,
}: Step5ExecutiveMemoProps) {
  const [copiedMd, setCopiedMd] = useState(false);

  const validatedHypotheses = useMemo(
    () => getHypothesisNodes(caseStudy.rootNode).filter((h) => h.status === "validated"),
    [caseStudy.rootNode]
  );

  const totalLift = useMemo(() => {
    return caseStudy.sensitivityLevers
      .reduce((acc, lever) => {
        const val = leverValues[lever.id] ?? lever.defaultValue;
        return acc + val * lever.impactPerUnit;
      }, 0)
      .toFixed(1);
  }, [caseStudy.sensitivityLevers, leverValues]);

  const unitLabel =
    caseStudy.id === "case-quick-commerce"
      ? "₹/order"
      : caseStudy.id === "case-saas-churn"
      ? "pts NRR"
      : `${caseStudy.currencySymbol}${caseStudy.currencyUnit}`;

  const handleCopyMarkdown = async () => {
    const md = `# ${caseStudy.title}
**Client:** ${caseStudy.clientLabel} | **Est. Impact:** +${totalLift} ${unitLabel}

## Main Recommendation
${caseStudy.scqa.answer}

## 3 Key Actions
${caseStudy.executivePillars.map((p, i) => `${i + 1}. **${p.title}** (${p.metric}) — ${p.detail}`).join("\n")}

## Proven Findings (${validatedHypotheses.length})
${validatedHypotheses.map((h) => `- ${h.label}`).join("\n") || "- Mark ideas as Proven in Step 2 or 3."}

---
_Built with IssueTree Studio_`;
    await navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const quadrants: {
    name: "Quick Win" | "Big Bet" | "Fill-In" | "Defer";
    subtitle: string;
    bg: string;
    badge: string;
  }[] = [
    {
      name: "Quick Win",
      subtitle: "High Impact · Easy to Start",
      bg: "bg-[var(--md-success-container)]/45 border-[var(--md-success)]/25",
      badge: "bg-[#146C2E] text-white",
    },
    {
      name: "Big Bet",
      subtitle: "High Impact · Takes Effort",
      bg: "bg-[var(--md-primary-container)]/50 border-[var(--md-primary)]/25",
      badge: "bg-[#0B57D0] text-white",
    },
    {
      name: "Fill-In",
      subtitle: "Moderate Impact · Easy",
      bg: "bg-[var(--md-warning-container)]/45 border-[#B06000]/25",
      badge: "bg-[#8F4E00] text-white",
    },
    {
      name: "Defer",
      subtitle: "Lower Impact · Hard",
      bg: "bg-[var(--md-surface-container)] border-[var(--md-outline-variant)]",
      badge: "bg-[#5F6368] text-white",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Action Bar */}
      <div className="no-print m3-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--md-on-surface)]">
            One-Page Executive Memo
          </h2>
          <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
            Automatically built from your proven findings and simulator numbers — ready to print or share.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs font-semibold text-[var(--md-on-surface)] cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" /> Share Online
          </button>
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs font-semibold cursor-pointer"
          >
            {copiedMd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copiedMd ? "Copied!" : "Copy Markdown"}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold shadow-sm cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* Document Sheet */}
      <article className="print-card m3-card overflow-hidden">
        <div className="bg-[var(--md-primary-container)]/55 px-6 sm:px-9 py-7 border-b border-[var(--md-outline-variant)] flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-semibold text-[var(--md-primary)]">
              Executive Summary · {caseStudy.clientLabel}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--md-on-surface)] leading-tight">
              {caseStudy.title}
            </h1>
            <p className="text-xs text-[var(--md-on-surface-variant)]">
              {caseStudy.region} · {caseStudy.timeframe}
            </p>
          </div>
          <div className="md:text-right shrink-0">
            <div className="text-xs font-medium text-[var(--md-on-surface-variant)]">
              Simulated Yearly Impact
            </div>
            <div className="font-display text-3xl sm:text-4xl font-bold text-[var(--md-primary)]">
              +{totalLift} <span className="text-sm font-sans font-semibold">{unitLabel}</span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-9 space-y-8">
          {/* Main Recommendation */}
          <section className="rounded-[24px] bg-[var(--md-surface-low)] p-6 border-l-4 border-l-[var(--md-primary)]">
            <div className="text-xs font-bold text-[var(--md-primary)] mb-1.5">
              Main Recommendation
            </div>
            <p className="font-display text-lg sm:text-xl font-bold text-[var(--md-on-surface)] leading-snug">
              {caseStudy.scqa.answer}
            </p>
          </section>

          {/* 3 Pillars */}
          <section className="space-y-4">
            <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)] flex items-center gap-2">
              <Target className="w-5 h-5 text-[var(--md-primary)]" />
              3 Key Moves to Make
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {caseStudy.executivePillars.map((pillar, i) => (
                <div
                  key={i}
                  className="print-card rounded-[20px] bg-[var(--md-surface-low)] p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-7 h-7 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] font-mono text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="font-mono text-xs font-bold text-[var(--md-success)]">
                      {pillar.metric}
                    </span>
                  </div>
                  <h4 className="font-display text-sm font-bold text-[var(--md-on-surface)] leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[var(--md-on-surface-variant)] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Proven Findings */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[var(--md-success)]" />
              Proven Findings ({validatedHypotheses.length})
            </h3>
            {validatedHypotheses.length === 0 ? (
              <div className="rounded-2xl bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)] p-4 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                No findings marked <strong>Proven</strong> yet — update status in Step 2 or Step 3.
              </div>
            ) : (
              <div className="space-y-2.5">
                {validatedHypotheses.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-2xl bg-[var(--md-success-container)]/40 border border-[var(--md-success)]/20 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--md-success)] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-[var(--md-on-surface)]">{h.label}</div>
                        <div className="text-[11px] text-[var(--md-on-surface-variant)] mt-0.5">
                          {h.notes || h.sqlEvidence?.verdictSummary || h.description}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold px-2.5 py-1 rounded-full bg-[var(--md-surface-lowest)] text-[var(--md-success)] shrink-0">
                      {h.confidence ?? h.sqlEvidence?.defaultConfidence ?? 85}% sure
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 2x2 Matrix */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)]">
              What to Do First (Impact vs. Effort)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {quadrants.map((q) => {
                const items = caseStudy.actionMatrix.filter((a) => a.quadrant === q.name);
                return (
                  <div key={q.name} className={`rounded-[20px] border p-4 space-y-2.5 ${q.bg}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${q.badge}`}>
                        {q.name}
                      </span>
                      <span className="text-[11px] text-[var(--md-on-surface-variant)]">
                        {q.subtitle}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {items.length === 0 ? (
                        <p className="text-xs text-[var(--md-on-surface-variant)] italic">None</p>
                      ) : (
                        items.map((item) => (
                          <div
                            key={item.id}
                            className="bg-[var(--md-surface-lowest)] rounded-xl px-3.5 py-2.5 flex items-start justify-between gap-2 shadow-2xs"
                          >
                            <div>
                              <div className="text-xs font-semibold text-[var(--md-on-surface)]">
                                {item.title}
                              </div>
                              <div className="text-[10px] text-[var(--md-on-surface-variant)] mt-0.5">
                                Owner: {item.owner}
                              </div>
                            </div>
                            <span className="font-mono text-[10px] font-bold text-[var(--md-primary)] shrink-0">
                              {item.estimatedValue}
                            </span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 90-Day Plan */}
          <section className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)] flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[var(--md-primary)]" />
              90-Day Action Plan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {caseStudy.roadmap.map((phase) => {
                const badge =
                  phase.color === "teal"
                    ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
                    : phase.color === "amber"
                    ? "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]"
                    : "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]";
                return (
                  <div
                    key={phase.phase}
                    className="print-card rounded-[20px] bg-[var(--md-surface-low)] p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--md-on-surface)]">
                        {phase.phase}
                      </span>
                      <span className={`font-mono text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${badge}`}>
                        {phase.window}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[var(--md-primary)]">
                      {phase.theme}
                    </div>
                    <ul className="space-y-2">
                      {phase.initiatives.map((init, i) => (
                        <li
                          key={i}
                          className="bg-[var(--md-surface-lowest)] rounded-xl p-3 text-xs border border-[var(--md-outline-variant)]"
                        >
                          <div className="font-medium text-[var(--md-on-surface)] leading-snug">
                            {init.title}
                          </div>
                          <div className="flex items-center justify-between mt-1.5 text-[10px] text-[var(--md-on-surface-variant)]">
                            <span>{init.owner}</span>
                            <span className="font-mono font-bold text-[var(--md-success)]">
                              {init.kpiTarget}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
