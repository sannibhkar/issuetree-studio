"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flame, Lightbulb, X, Trophy, RotateCcw } from "lucide-react";
import { GrillChallenge } from "@/types/case";

interface GrillMeBannerProps {
  challenge: GrillChallenge;
  lastPick: {
    nodeId: string;
    label: string;
    score: number;
    verdict: "Partner-Grade" | "Solid" | "Low-Yield";
    comment: string;
  } | null;
  picksCount: number;
  bestScore: number;
  onExit: () => void;
  onReset: () => void;
  onJumpToTree: () => void;
  isOnTreeStep: boolean;
}

export function GrillMeBanner({
  challenge,
  lastPick,
  picksCount,
  bestScore,
  onExit,
  onReset,
  onJumpToTree,
  isOnTreeStep,
}: GrillMeBannerProps) {
  const [showHint, setShowHint] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="no-print mb-5 rounded-[24px] bg-[var(--md-warning-container)]/75 text-[var(--md-on-warning-container)] border border-[#B06000]/25 p-5 shadow-[var(--md-elevation-1)] space-y-3"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-[#B06000] text-white flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold">Practice Mode · Partner Challenge</span>
              <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/75 dark:bg-black/30 inline-flex items-center gap-1">
                <Trophy className="w-3 h-3" /> Best {bestScore}/100 ({picksCount} tries)
              </span>
            </div>
            <p className="font-display text-sm sm:text-base font-bold mt-1 leading-snug">
              {challenge.prompt}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isOnTreeStep && (
            <button
              type="button"
              onClick={onJumpToTree}
              className="h-8 px-3.5 rounded-full bg-[#8F4E00] text-white text-xs font-semibold cursor-pointer"
            >
              Open Tree
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 h-8 px-3 rounded-full bg-white/75 dark:bg-black/30 text-xs font-semibold cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" /> {showHint ? "Hide Hint" : "Hint"}
          </button>
          <button
            type="button"
            onClick={onReset}
            className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center cursor-pointer"
            title="Reset score"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onExit}
            className="w-8 h-8 rounded-full hover:bg-black/10 flex items-center justify-center cursor-pointer"
            title="Exit Practice Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-2xl bg-white/75 dark:bg-black/30 px-4 py-2.5 text-xs">
              <strong>Hint:</strong> {challenge.partnerHint}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {lastPick && (
        <div
          className={`rounded-2xl px-4 py-3 text-xs ${
            lastPick.verdict === "Partner-Grade"
              ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
              : lastPick.verdict === "Solid"
              ? "bg-white/85 dark:bg-black/35"
              : "bg-[var(--md-error-container)] text-[var(--md-on-error-container)]"
          }`}
        >
          <span className="font-bold mr-2">
            {lastPick.verdict} · {lastPick.score}/100
          </span>
          <span className="opacity-80">(&ldquo;{lastPick.label}&rdquo;)</span>
          <p className="mt-1 leading-relaxed">{lastPick.comment}</p>
        </div>
      )}
    </motion.div>
  );
}
