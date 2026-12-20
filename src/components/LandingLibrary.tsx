"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Building2,
  Landmark,
  ShoppingBag,
  Layers,
  Loader2,
  CheckCircle2,
  GitBranch,
  BarChart3,
  SlidersHorizontal,
  FileCheck2,
  Send,
  Shuffle,
  Trash2,
} from "lucide-react";
import { CaseStudy, TemplateType } from "@/types/case";
import { FRAMEWORK_TEMPLATES } from "@/data/templates";

interface LandingLibraryProps {
  cases: CaseStudy[];
  savedCases: CaseStudy[];
  onDeleteSavedCase: (id: string) => void;
  onSelectCase: (c: CaseStudy) => void;
  onGenerateCustom: (prompt: string, template: TemplateType) => Promise<void>;
  onSurpriseMe: () => Promise<void>;
  isGenerating: boolean;
  isSurprising: boolean;
  hasApiKey: boolean;
  onOpenSettings: () => void;
}

const CASE_VISUALS: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    tintBg: string;
    tintText: string;
    simpleStory: string;
  }
> = {
  "case-building-materials": {
    icon: Building2,
    tintBg: "bg-[#D3E3FD] dark:bg-[#0842A0]",
    tintText: "text-[#0B57D0] dark:text-[#D3E3FD]",
    simpleStory: "Sales grew fast, yet profits shrank. Find where the hidden money leaked out.",
  },
  "case-retail-banking-ops": {
    icon: Landmark,
    tintBg: "bg-[#FFE2A8] dark:bg-[#5C3200]",
    tintText: "text-[#8F4E00] dark:text-[#FFE2A8]",
    simpleStory: "Loan approvals slowed from 4 to 9.6 days. Spot the bottlenecks causing delays.",
  },
  "case-quick-commerce": {
    icon: ShoppingBag,
    tintBg: "bg-[#C4EED0] dark:bg-[#0F5223]",
    tintText: "text-[#146C2E] dark:text-[#C4EED0]",
    simpleStory: "Every delivery in smaller cities loses ₹34. Fix basket size & delivery routes.",
  },
  "case-saas-churn": {
    icon: Layers,
    tintBg: "bg-[#E8DDFF] dark:bg-[#3A2870]",
    tintText: "text-[#5B35B5] dark:text-[#E8DDFF]",
    simpleStory: "Software renewals dropped 22 points. Discover why customers leave early.",
  },
};

const QUICK_PROMPTS = [
  "Hospital ER wait times doubled despite stable patient volume",
  "D2C coffee brand CAC jumped 40% while repeat orders stalled",
  "Should our mid-size logistics firm acquire a cold-chain startup?",
];

export function LandingLibrary({
  cases,
  savedCases,
  onDeleteSavedCase,
  onSelectCase,
  onGenerateCustom,
  onSurpriseMe,
  isGenerating,
  isSurprising,
  hasApiKey,
  onOpenSettings,
}: LandingLibraryProps) {
  const [prompt, setPrompt] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>("profitability");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || prompt.trim().length < 6) return;
    await onGenerateCustom(prompt.trim(), selectedTemplate);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
      {/* Expressive Material 3 Centered Hero + Gemini-style Prompt Surface */}
      <section className="relative rounded-[32px] bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] p-7 sm:p-12 shadow-[var(--md-elevation-1)] overflow-hidden">
        {/* Soft Material You tonal ambient shapes */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#D3E3FD]/55 dark:bg-[#0842A0]/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -right-20 w-96 h-96 rounded-full bg-[#C4EED0]/50 dark:bg-[#0F5223]/25 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            {hasApiKey
              ? "Powered by Gemini 3.5 Flash Lite (Live)"
              : "Works instantly — connect Gemini AI anytime"}
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight text-[var(--md-on-surface)]">
            Make complex decisions{" "}
            <span className="text-[var(--md-primary)]">effortlessly clear</span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--md-on-surface-variant)] max-w-2xl mx-auto leading-relaxed">
            Break down any business problem visually—understand the root causes in plain English,
            test ideas with interactive data checks, simulate financial upside, and export a
            crisp one-page executive memo.
          </p>

          {/* Gemini-Inspired Floating Input Pill */}
          <form
            onSubmit={handleSubmit}
            className="text-left rounded-[28px] bg-[var(--md-surface-low)] border border-[var(--md-outline-variant)] focus-within:border-[var(--md-primary)] focus-within:ring-2 focus-within:ring-[var(--md-primary-container)] p-3 sm:p-4 shadow-[var(--md-elevation-1)] transition-all space-y-3"
          >
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={2}
              placeholder="Describe any problem you want to solve (e.g., Restaurant food delivery margins fell 9% this quarter)…"
              className="w-full bg-transparent text-[15px] text-[var(--md-on-surface)] placeholder:text-[var(--md-on-surface-variant)]/75 px-2 pt-1 focus:outline-none resize-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {FRAMEWORK_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTemplate(tpl.id)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                      selectedTemplate === tpl.id
                        ? "bg-[var(--md-primary)] text-[var(--md-on-primary)]"
                        : "bg-[var(--md-surface-lowest)] text-[var(--md-on-surface-variant)] border border-[var(--md-outline-variant)] hover:bg-[var(--md-surface-high)]"
                    }`}
                  >
                    {tpl.shortLabel}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onSurpriseMe}
                  disabled={isGenerating || isSurprising}
                  className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-[var(--md-primary-container)] hover:brightness-95 disabled:opacity-45 text-[var(--md-on-primary-container)] text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                >
                  {isSurprising ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Inventing…
                    </>
                  ) : (
                    <>
                      <Shuffle className="w-4 h-4" />
                      New AI Problem
                    </>
                  )}
                </button>
                <button
                  type="submit"
                  disabled={isGenerating || isSurprising || prompt.trim().length < 6}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[var(--md-primary)] hover:opacity-95 disabled:opacity-45 text-[var(--md-on-primary)] text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
                >
                  {isGenerating && !isSurprising ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Building…
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Build Tree
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>

          {/* Assist Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-[var(--md-on-surface-variant)] mr-1">Try an idea:</span>
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setPrompt(q)}
                className="text-xs px-3 py-1.5 rounded-full bg-[var(--md-surface-container)] hover:bg-[var(--md-primary-container)] text-[var(--md-on-surface)] hover:text-[var(--md-on-primary-container)] transition-colors cursor-pointer"
              >
                {q.slice(0, 44)}…
              </button>
            ))}
          </div>

          {!hasApiKey && (
            <button
              type="button"
              onClick={onOpenSettings}
              className="text-xs font-medium text-[var(--md-primary)] hover:underline cursor-pointer"
            >
              Have a Gemini API key? Connect it for live custom AI generation →
            </button>
          )}
        </div>

        {/* 4-Step Visual Story Strip */}
        <div className="relative z-10 mt-10 pt-8 border-t border-[var(--md-outline-variant)] grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: GitBranch, title: "1. Visualize", desc: "Break big issues into clean branches" },
            { icon: BarChart3, title: "2. Prove Simply", desc: "Plain-English verdict + optional SQL" },
            { icon: SlidersHorizontal, title: "3. Simulate", desc: "Move sliders, see live profit impact" },
            { icon: FileCheck2, title: "4. Share Memo", desc: "Export clean PDF or LinkedIn summary" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-[var(--md-surface-low)]/90 px-4 py-3.5 flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] flex items-center justify-center shrink-0 text-[var(--md-primary)]">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[var(--md-on-surface)]">{item.title}</div>
                  <div className="text-[11px] text-[var(--md-on-surface-variant)] leading-snug mt-0.5">
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Saved AI-Generated Problems (when user generates new ones) */}
      {savedCases.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--md-on-surface)] tracking-tight flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[var(--md-primary)]" />
                Your AI-Generated Problems ({savedCases.length})
              </h2>
              <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
                Saved locally in your browser — click any card to reopen or generate another anytime.
              </p>
            </div>
            <button
              type="button"
              onClick={onSurpriseMe}
              disabled={isGenerating || isSurprising}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer self-start sm:self-auto"
            >
              {isSurprising ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Shuffle className="w-3.5 h-3.5" />}
              Generate Another
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedCases.map((sc) => (
              <div
                key={sc.id}
                onClick={() => onSelectCase(sc)}
                className="m3-card m3-interactive p-5 flex flex-col justify-between gap-3 cursor-pointer hover:border-[var(--md-primary)]/50"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)]">
                      {sc.industry} · {sc.template.replace("_", " ")}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteSavedCase(sc.id);
                      }}
                      title="Delete saved case"
                      className="p-1 rounded-full text-[var(--md-on-surface-variant)] hover:bg-[var(--md-error-container)] hover:text-[var(--md-error)] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h3 className="font-display font-bold text-base text-[var(--md-on-surface)] leading-snug">
                    {sc.title}
                  </h3>
                  <p className="text-xs text-[var(--md-on-surface-variant)] line-clamp-2 leading-relaxed">
                    {sc.headline}
                  </p>
                </div>
                <div className="pt-2 border-t border-[var(--md-outline-variant)] flex items-center justify-between text-xs">
                  <span className="text-[var(--md-on-surface-variant)] truncate">{sc.clientLabel}</span>
                  <span className="font-semibold text-[var(--md-primary)] shrink-0">Open →</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Flagship Interactive Case Library */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--md-on-surface)] tracking-tight">
              Interactive Case Gallery
            </h2>
            <p className="text-sm text-[var(--md-on-surface-variant)] mt-1">
              Pick a real-world business story to explore immediately—no sign-up needed.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[var(--md-success-container)] text-[var(--md-on-success-container)] self-start sm:self-auto">
            <CheckCircle2 className="w-3.5 h-3.5" />
            4 complete datasets loaded
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cases.map((c, idx) => {
            const vis = CASE_VISUALS[c.id] ?? CASE_VISUALS["case-building-materials"];
            const Icon = vis.icon;
            return (
              <motion.button
                key={c.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, duration: 0.28 }}
                onClick={() => onSelectCase(c)}
                className="group m3-card m3-interactive text-left p-6 sm:p-7 flex flex-col justify-between cursor-pointer hover:border-[var(--md-primary)]/50"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${vis.tintBg} ${vis.tintText}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold text-[var(--md-on-surface-variant)]">
                          {c.industry} · {c.timeframe}
                        </span>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--md-on-surface)] leading-snug">
                          {c.title}
                        </h3>
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[var(--md-surface-container)] group-hover:bg-[var(--md-primary)] group-hover:text-[var(--md-on-primary)] text-[var(--md-on-surface-variant)] flex items-center justify-center transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Plain-English story headline */}
                  <p className="text-sm text-[var(--md-on-surface)] font-medium leading-relaxed">
                    {vis.simpleStory}
                  </p>

                  {/* Clean metric pill strip */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    {c.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-2xl bg-[var(--md-surface-low)] px-3.5 py-2.5"
                      >
                        <div className="text-[11px] font-medium text-[var(--md-on-surface-variant)]">
                          {kpi.label}
                        </div>
                        <div className="flex items-baseline justify-between gap-2 mt-0.5">
                          <span className="font-mono font-bold text-sm text-[var(--md-on-surface)]">
                            {kpi.value}
                          </span>
                          <span className="text-[10px] text-[var(--md-on-surface-variant)] truncate">
                            {kpi.delta}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--md-outline-variant)] flex items-center justify-between text-xs">
                  <span className="text-[var(--md-on-surface-variant)] font-medium">
                    {c.clientLabel} · {c.region}
                  </span>
                  <span className="font-semibold text-[var(--md-primary)] group-hover:underline">
                    Explore interactively
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
