"use client";

import { motion } from "framer-motion";
import {
  FileText,
  GitBranch,
  BarChart3,
  SlidersHorizontal,
  Presentation,
  Sun,
  Moon,
  Flame,
  Sparkles,
  Share2,
  LayoutGrid,
  CheckCircle2,
  Shuffle,
  Loader2,
} from "lucide-react";
import { WorkflowStep } from "@/types/case";

interface StudioHeaderProps {
  activeStep: WorkflowStep;
  onStepChange: (step: WorkflowStep) => void;
  caseTitle: string;
  caseTag: string;
  readinessScore: number;
  resolvedCount: number;
  totalHypotheses: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isGrillMode: boolean;
  onToggleGrillMode: () => void;
  hasApiKey: boolean;
  apiStatus: "idle" | "live" | "error";
  onOpenSettings: () => void;
  onOpenShare: () => void;
  onSurpriseMe: () => void;
  isSurprising: boolean;
  onShowLibrary: () => void;
  showLibrary: boolean;
}

const STEPS: {
  id: WorkflowStep;
  label: string;
  short: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 1, label: "Overview", short: "Story", icon: FileText },
  { id: 2, label: "Issue Tree", short: "Tree", icon: GitBranch },
  { id: 3, label: "Evidence Lab", short: "Proof", icon: BarChart3 },
  { id: 4, label: "Impact Sim", short: "Impact", icon: SlidersHorizontal },
  { id: 5, label: "1-Page Memo", short: "Memo", icon: Presentation },
];

export function StudioHeader({
  activeStep,
  onStepChange,
  caseTitle,
  caseTag,
  readinessScore,
  resolvedCount,
  totalHypotheses,
  isDarkMode,
  onToggleDarkMode,
  isGrillMode,
  onToggleGrillMode,
  hasApiKey,
  apiStatus,
  onOpenSettings,
  onOpenShare,
  onSurpriseMe,
  isSurprising,
  onShowLibrary,
  showLibrary,
}: StudioHeaderProps) {
  const radius = 13;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (readinessScore / 100) * circumference;

  return (
    <header className="no-print sticky top-0 z-40 bg-[var(--md-surface-lowest)]/92 backdrop-blur-lg border-b border-[var(--md-outline-variant)]">
      {/* Main M3 Top App Bar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Product Mark + Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onShowLibrary}
            className="flex items-center gap-2.5 group shrink-0 cursor-pointer"
            title="Back to Case Library"
          >
            <div className="w-10 h-10 rounded-2xl bg-[var(--md-primary-container)] text-[var(--md-primary)] flex items-center justify-center group-hover:scale-105 transition-transform">
              <GitBranch className="w-5 h-5" />
            </div>
            <div className="text-left leading-tight">
              <div className="font-display font-bold text-[17px] tracking-tight text-[var(--md-on-surface)] flex items-center gap-1.5">
                IssueTree
                <span className="font-sans text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)]">
                  Studio
                </span>
              </div>
              <p className="text-[11px] text-[var(--md-on-surface-variant)] hidden sm:block">
                Structured Problem-Solving
              </p>
            </div>
          </button>

          {!showLibrary && (
            <>
              <div className="h-6 w-px bg-[var(--md-outline-variant)] hidden md:block" />
              <div className="hidden md:flex flex-col min-w-0">
                <span className="text-[11px] font-medium text-[var(--md-primary)] truncate">
                  {caseTag}
                </span>
                <span className="text-xs font-semibold text-[var(--md-on-surface)] truncate max-w-[260px] lg:max-w-[340px]">
                  {caseTitle}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Center/Right: M3 Action Pills */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {!showLibrary && (
            <div
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--md-surface-container)]"
              title={`${resolvedCount} of ${totalHypotheses} key hypotheses checked`}
            >
              <div className="relative w-7 h-7 flex items-center justify-center">
                <svg className="w-7 h-7 -rotate-90" viewBox="0 0 32 32">
                  <circle
                    cx="16"
                    cy="16"
                    r={radius}
                    fill="none"
                    stroke="var(--md-outline-variant)"
                    strokeWidth="3"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r={radius}
                    fill="none"
                    stroke={readinessScore === 100 ? "var(--md-success)" : "var(--md-primary)"}
                    strokeWidth="3"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                </svg>
                <span className="absolute font-mono text-[9px] font-bold text-[var(--md-on-surface)]">
                  {readinessScore}
                </span>
              </div>
              <span className="text-xs font-medium text-[var(--md-on-surface)] flex items-center gap-1 pr-0.5">
                {resolvedCount}/{totalHypotheses} checked
                {readinessScore === 100 && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--md-success)]" />
                )}
              </span>
            </div>
          )}

          {!showLibrary && (
            <button
              type="button"
              onClick={onShowLibrary}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-medium text-[var(--md-on-surface)] bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Library</span>
            </button>
          )}

          {!showLibrary && (
            <button
              type="button"
              onClick={onToggleGrillMode}
              className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                isGrillMode
                  ? "bg-[#B06000] text-white shadow-sm"
                  : "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)] hover:brightness-95"
              }`}
              title="Case Interview Practice Mode"
            >
              <Flame className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isGrillMode ? "Exit Practice" : "Practice"}</span>
            </button>
          )}

          {/* One-click New AI Problem Pill */}
          <button
            type="button"
            onClick={onSurpriseMe}
            disabled={isSurprising}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold bg-[var(--md-secondary-container)] text-[var(--md-on-secondary-container)] hover:bg-[var(--md-surface-high)] disabled:opacity-50 transition-colors cursor-pointer"
            title="Auto-generate a brand-new complex business problem using Gemini AI"
          >
            {isSurprising ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Shuffle className="w-3.5 h-3.5" />
            )}
            <span className="hidden lg:inline">{isSurprising ? "Inventing…" : "New Problem"}</span>
          </button>

          {/* Share & Publish Pill */}
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold bg-[var(--md-surface-container)] text-[var(--md-on-surface)] hover:bg-[var(--md-surface-high)] transition-colors cursor-pointer"
            title="Share link, copy LinkedIn post, or deploy to Vercel"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Share</span>
          </button>

          {/* Gemini AI Key Status Pill */}
          <button
            type="button"
            onClick={onOpenSettings}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              hasApiKey && apiStatus !== "error"
                ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
                : "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] hover:brightness-95"
            }`}
            title="Manage Gemini AI API Key"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">
              {hasApiKey && apiStatus !== "error" ? "Gemini Live" : "Connect AI"}
            </span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleDarkMode}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-high)] hover:text-[var(--md-on-surface)] transition-colors cursor-pointer"
            title={isDarkMode ? "Switch to Light Theme" : "Switch to Dark Theme"}
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* M3 Pill Navigation Bar (inside active case) */}
      {!showLibrary && (
        <div className="border-t border-[var(--md-outline-variant)] bg-[var(--md-surface-low)]/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-2 py-2 overflow-x-auto no-scrollbar">
            <nav className="flex items-center gap-1.5">
              {STEPS.map((step) => {
                const Icon = step.icon;
                const isActive = activeStep === step.id;
                const isPast = activeStep > step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => onStepChange(step.id)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? "text-[var(--md-on-primary-container)]"
                        : isPast
                        ? "text-[var(--md-primary)] hover:bg-[var(--md-surface-container)]"
                        : "text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="m3NavIndicator"
                        className="absolute inset-0 rounded-full bg-[var(--md-primary-container)]"
                        transition={{ type: "spring", stiffness: 460, damping: 34 }}
                      />
                    )}
                    <Icon className="relative z-10 w-4 h-4" />
                    <span className="relative z-10 hidden sm:inline">
                      {step.id}. {step.label}
                    </span>
                    <span className="relative z-10 sm:hidden">{step.short}</span>
                  </button>
                );
              })}
            </nav>

            <span className="hidden xl:inline text-[11px] text-[var(--md-on-surface-variant)]">
              Tip: Click <strong>Ask Copilot</strong> bottom-right to explain anything simply
            </span>
          </div>
        </div>
      )}
    </header>
  );
}
