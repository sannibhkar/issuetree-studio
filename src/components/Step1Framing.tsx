"use client";

import { useState } from "react";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Minus,
  Loader2,
  MapPin,
  Calendar,
  Building2,
  MessageSquareText,
} from "lucide-react";
import { CaseStudy, ScqaFrame, TemplateType } from "@/types/case";
import { FRAMEWORK_TEMPLATES } from "@/data/templates";
import { CaseDiagnosticChart } from "./CaseDiagnosticChart";

interface Step1FramingProps {
  caseStudy: CaseStudy;
  onUpdateScqa: (scqa: ScqaFrame) => void;
  onGenerateCustom: (prompt: string, template: TemplateType) => Promise<void>;
  isGenerating: boolean;
  generationBanner: { source: "ai" | "local"; message: string } | null;
  onNext: () => void;
  onAskCopilot: (question: string) => void;
  isDarkMode: boolean;
}

const SCQA_FIELDS: {
  key: keyof ScqaFrame;
  letter: string;
  title: string;
  simpleLabel: string;
  tint: string;
}[] = [
  {
    key: "situation",
    letter: "S",
    title: "Situation",
    simpleLabel: "What everyone already agrees is true today",
    tint: "bg-[var(--md-surface-container)] text-[var(--md-on-surface)]",
  },
  {
    key: "complication",
    letter: "C",
    title: "Complication",
    simpleLabel: "What changed or went wrong that needs action",
    tint: "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]",
  },
  {
    key: "question",
    letter: "Q",
    title: "Key Question",
    simpleLabel: "The single decision we need to answer",
    tint: "bg-[var(--md-info-container)] text-[var(--md-on-info-container)]",
  },
  {
    key: "answer",
    letter: "A",
    title: "Day-1 Answer",
    simpleLabel: "Our best current hypothesis in one clear breath",
    tint: "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]",
  },
];

export function Step1Framing({
  caseStudy,
  onUpdateScqa,
  onGenerateCustom,
  isGenerating,
  generationBanner,
  onNext,
  onAskCopilot,
  isDarkMode,
}: Step1FramingProps) {
  const [customPrompt, setCustomPrompt] = useState("");
  const [template, setTemplate] = useState<TemplateType>(caseStudy.template);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customPrompt.trim() || customPrompt.trim().length < 6) return;
    await onGenerateCustom(customPrompt.trim(), template);
    setCustomPrompt("");
  };

  return (
    <div className="space-y-6">
      {/* Expressive M3 Overview Hero */}
      <div className="m3-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-3 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full font-semibold bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
              {caseStudy.tag}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--md-on-surface-variant)]">
              <Building2 className="w-3.5 h-3.5" /> {caseStudy.clientLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--md-on-surface-variant)]">
              <MapPin className="w-3.5 h-3.5" /> {caseStudy.region}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--md-on-surface-variant)]">
              <Calendar className="w-3.5 h-3.5" /> {caseStudy.timeframe}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[var(--md-on-surface)] leading-tight tracking-tight">
            {caseStudy.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-[var(--md-on-surface-variant)] leading-relaxed">
            {caseStudy.headline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onAskCopilot("Explain this entire case in super simple plain English.")}
            className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-[var(--md-on-surface)] text-xs font-semibold transition-colors cursor-pointer"
          >
            <MessageSquareText className="w-4 h-4 text-[var(--md-primary)]" />
            Explain Simply
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[var(--md-primary)] hover:opacity-95 text-[var(--md-on-primary)] text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            Explore Tree <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {generationBanner && (
        <div
          className={`px-4 py-3 rounded-2xl text-xs font-medium flex items-center gap-2.5 ${
            generationBanner.source === "ai"
              ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
              : "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]"
          }`}
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          {generationBanner.message}
        </div>
      )}

      {/* Clean M3 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {caseStudy.kpis.map((kpi) => {
          const isGood =
            kpi.trend === "neutral"
              ? null
              : kpi.positiveIsGood
              ? kpi.trend === "up"
              : kpi.trend === "down";
          return (
            <div key={kpi.label} className="m3-card p-5 space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--md-on-surface-variant)]">
                <span className="truncate">{kpi.label}</span>
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    isGood === true
                      ? "bg-[var(--md-success-container)] text-[var(--md-success)]"
                      : isGood === false
                      ? "bg-[var(--md-error-container)] text-[var(--md-error)]"
                      : "bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)]"
                  }`}
                >
                  {kpi.trend === "up" ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : kpi.trend === "down" ? (
                    <TrendingDown className="w-3.5 h-3.5" />
                  ) : (
                    <Minus className="w-3.5 h-3.5" />
                  )}
                </span>
              </div>
              <div className="font-display text-2xl sm:text-3xl font-bold text-[var(--md-on-surface)] tracking-tight">
                {kpi.value}
              </div>
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="text-[var(--md-on-surface-variant)] truncate">{kpi.delta}</span>
                {kpi.benchmark && (
                  <span className="font-mono text-[10px] font-medium px-2 py-0.5 rounded-full bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] shrink-0">
                    {kpi.benchmark}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Plain-English SCQA Storyline */}
      <div className="m3-card p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--md-on-surface)]">
              The Story at a Glance (SCQA)
            </h2>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
              Four short boxes that let anyone understand the whole problem in under 30 seconds — click to edit.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onAskCopilot("Draft a crisp 30-second CEO elevator pitch for this case.")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] hover:brightness-95 transition-all cursor-pointer self-start sm:self-auto"
          >
            <Sparkles className="w-3.5 h-3.5" /> Turn into 30s pitch
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SCQA_FIELDS.map((field) => (
            <div
              key={field.key}
              className="rounded-2xl bg-[var(--md-surface-low)] border border-[var(--md-outline-variant)] p-4 space-y-2.5 focus-within:border-[var(--md-primary)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-8 h-8 rounded-full font-display font-bold text-sm flex items-center justify-center shrink-0 ${field.tint}`}
                >
                  {field.letter}
                </span>
                <div>
                  <div className="text-sm font-bold text-[var(--md-on-surface)]">{field.title}</div>
                  <div className="text-[11px] text-[var(--md-on-surface-variant)]">
                    {field.simpleLabel}
                  </div>
                </div>
              </div>
              <textarea
                value={caseStudy.scqa[field.key]}
                onChange={(e) =>
                  onUpdateScqa({ ...caseStudy.scqa, [field.key]: e.target.value })
                }
                rows={4}
                className="w-full text-[13px] leading-relaxed bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] rounded-xl px-3.5 py-2.5 text-[var(--md-on-surface)] focus:outline-none focus:ring-2 focus:ring-[var(--md-primary-container)] focus:border-[var(--md-primary)] resize-y"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Visual Snapshot with Plain-English Captions */}
      <div className="space-y-3">
        <div className="px-1">
          <h3 className="font-display text-xl font-bold text-[var(--md-on-surface)]">
            Visual Fact Base
          </h3>
          <p className="text-xs text-[var(--md-on-surface-variant)]">
            Each chart includes a plain-English takeaway below so no technical background is needed.
          </p>
        </div>
        <CaseDiagnosticChart diagnostic={caseStudy.diagnostic} isDarkMode={isDarkMode} />
      </div>

      {/* Try Your Own Problem (Tonal M3 Card) */}
      <form
        onSubmit={handleGenerate}
        className="m3-card-tonal p-5 flex flex-col lg:flex-row items-stretch lg:items-center gap-3"
      >
        <div className="lg:w-48 shrink-0">
          <div className="text-xs font-bold text-[var(--md-on-surface)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[var(--md-primary)]" /> Swap Problem
          </div>
          <div className="text-[11px] text-[var(--md-on-surface-variant)]">
            Try your own scenario live
          </div>
        </div>
        <input
          type="text"
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="Describe another business problem to map out..."
          className="flex-1 rounded-full bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] px-4 py-2.5 text-sm text-[var(--md-on-surface)] placeholder:text-[var(--md-on-surface-variant)]/70 focus:outline-none focus:border-[var(--md-primary)]"
        />
        <select
          value={template}
          onChange={(e) => setTemplate(e.target.value as TemplateType)}
          className="rounded-full bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] px-4 py-2.5 text-xs font-medium text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)]"
        >
          {FRAMEWORK_TEMPLATES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={isGenerating || customPrompt.trim().length < 6}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--md-primary)] hover:opacity-95 disabled:opacity-45 text-[var(--md-on-primary)] font-semibold text-xs transition-all cursor-pointer"
        >
          {isGenerating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          Generate
        </button>
      </form>
    </div>
  );
}
