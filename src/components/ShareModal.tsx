"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Share2,
  Copy,
  Check,
  ExternalLink,
  Rocket,
  Globe,
  Terminal,
} from "lucide-react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseId: string;
  caseTitle: string;
  activeStep: number;
  showLibrary: boolean;
}

export function ShareModal({
  isOpen,
  onClose,
  caseId,
  caseTitle,
  activeStep,
  showLibrary,
}: ShareModalProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const shareUrl =
    typeof window !== "undefined"
      ? showLibrary
        ? window.location.origin
        : `${window.location.origin}/?case=${encodeURIComponent(caseId)}&step=${activeStep}`
      : "https://your-issuetree-studio.vercel.app";

  const linkedInPost = `Excited to share IssueTree Studio — an interactive AI-powered problem-solving workbench I built!

It turns messy business problems into crystal-clear decisions anyone can follow:
✅ SCQA story framing (plain English)
✅ Interactive visual MECE issue trees
✅ Simple View + full SQL evidence checks
✅ Live sensitivity & waterfall bridge simulator
✅ One-click PDF executive memo + Gemini AI Copilot

Built with Next.js, TypeScript, Tailwind CSS, Recharts, Framer Motion & Google Gemini 3.5 Flash Lite — designed with Material Design 3.

Try it live: ${shareUrl}
Source code: https://github.com/your-username/issuetree-studio

#ProductManagement #Consulting #Analytics #AI #NextJS #Portfolio`;

  const gitCommands = `git remote add origin https://github.com/<your-username>/issuetree-studio.git
git branch -M main
git push -u origin main`;

  const copyText = async (key: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            className="no-print fixed z-50 inset-0 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-lg max-h-[88vh] rounded-[28px] bg-white dark:bg-[#191D24] border border-[var(--md-outline-variant)] shadow-[var(--md-elevation-3)] flex flex-col overflow-hidden">
              {/* Header */}
              <div className="px-6 py-5 border-b border-[var(--md-outline-variant)] flex items-center justify-between bg-[var(--md-surface-low)]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--md-primary-container)] text-[var(--md-primary)] flex items-center justify-center">
                    <Share2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--md-on-surface)]">
                      Share & Publish Online
                    </h3>
                    <p className="text-[11px] text-[var(--md-on-surface-variant)]">
                      GitHub · Vercel (Free) · LinkedIn
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[var(--md-surface-container)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-5">
                {/* Direct View Link */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--md-on-surface)]">
                    Direct Link to {showLibrary ? "Library" : caseTitle}
                  </label>
                  <div className="flex gap-2">
                    <input
                      readOnly
                      value={shareUrl}
                      className="flex-1 rounded-full bg-[var(--md-surface-low)] border border-[var(--md-outline-variant)] px-4 py-2 text-xs font-mono text-[var(--md-on-surface-variant)]"
                    />
                    <button
                      type="button"
                      onClick={() => copyText("url", shareUrl)}
                      className="shrink-0 h-9 px-4 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedKey === "url" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedKey === "url" ? "Copied" : "Copy"}
                    </button>
                  </div>
                </div>

                {/* Publish to GitHub + Vercel */}
                <div className="rounded-[20px] bg-[var(--md-surface-low)] p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--md-on-surface)]">
                    <Rocket className="w-4 h-4 text-[var(--md-primary)]" />
                    Put it live for everyone (takes ~2 min)
                  </div>
                  <ol className="text-xs text-[var(--md-on-surface-variant)] space-y-2 list-decimal list-inside leading-relaxed">
                    <li>
                      Create a new empty repo named <code className="font-mono text-[var(--md-on-surface)]">issuetree-studio</code> on{" "}
                      <a
                        href="https://github.com/new"
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--md-primary)] font-semibold hover:underline inline-flex items-center gap-0.5"
                      >
                        GitHub <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                    <li>Push this local folder with the commands below:</li>
                  </ol>
                  <div className="relative rounded-xl bg-[#14171D] text-sky-100 p-3 pr-20 font-mono text-[11px] overflow-x-auto">
                    <pre className="whitespace-pre-wrap break-all">{gitCommands}</pre>
                    <button
                      type="button"
                      onClick={() => copyText("git", gitCommands)}
                      className="absolute top-2 right-2 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-[10px] font-sans font-semibold text-white inline-flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === "git" ? <Check className="w-3 h-3" /> : <Terminal className="w-3 h-3" />}
                      {copiedKey === "git" ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <p className="text-xs text-[var(--md-on-surface-variant)] leading-relaxed">
                    3. Import that repo on{" "}
                    <a
                      href="https://vercel.com/new"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--md-primary)] font-semibold hover:underline inline-flex items-center gap-0.5"
                    >
                      Vercel (Free) <ExternalLink className="w-3 h-3" />
                    </a>
                    , optionally add <code className="font-mono">GEMINI_API_KEY</code> under Environment Variables, and click <strong>Deploy</strong>!
                  </p>
                </div>

                {/* LinkedIn Post Copy */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--md-on-surface)]">
                      <Globe className="w-4 h-4 text-[#0B57D0]" />
                      Ready-to-Post LinkedIn Caption
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText("li", linkedInPost)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--md-primary)] cursor-pointer"
                    >
                      {copiedKey === "li" ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedKey === "li" ? "Copied!" : "Copy Post"}
                    </button>
                  </div>
                  <textarea
                    readOnly
                    rows={5}
                    value={linkedInPost}
                    className="w-full rounded-2xl bg-[var(--md-surface-low)] border border-[var(--md-outline-variant)] p-3 text-[11px] leading-relaxed text-[var(--md-on-surface-variant)] resize-none"
                  />
                </div>
              </div>

              <div className="px-6 py-3.5 border-t border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 px-5 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
