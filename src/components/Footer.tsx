"use client";

import { GitBranch, ExternalLink, Share2 } from "lucide-react";

const FRAMEWORKS = [
  "MECE",
  "Minto Pyramid",
  "SCQA",
  "Six Sigma DMAIC",
  "Gemini 3.5 Flash Lite",
];

interface FooterProps {
  onOpenShare?: () => void;
}

export function Footer({ onOpenShare }: FooterProps) {
  return (
    <footer className="no-print mt-auto border-t border-[var(--md-outline-variant)] bg-[var(--md-surface-lowest)]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-display font-bold text-sm text-[var(--md-on-surface)]">
            <GitBranch className="w-4 h-4 text-[var(--md-primary)]" />
            IssueTree Studio
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {FRAMEWORKS.map((fw) => (
              <span
                key={fw}
                className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)]"
              >
                {fw}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[var(--md-on-surface-variant)]">
          {onOpenShare && (
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] font-semibold hover:brightness-95 transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" /> Share / Deploy
            </button>
          )}
          <a
            href="https://github.com/your-username/issuetree-studio"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--md-primary)] transition-colors"
          >
            GitHub <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://linkedin.com/in/your-profile"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[var(--md-primary)] transition-colors"
          >
            LinkedIn <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
