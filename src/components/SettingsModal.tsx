"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Eye,
  EyeOff,
  ShieldCheck,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveApiKey: (key: string, verifiedStatus?: "idle" | "live" | "error") => void;
}

export function SettingsModal({
  isOpen,
  onClose,
  apiKey,
  onSaveApiKey,
}: SettingsModalProps) {
  const [draft, setDraft] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    setDraft(apiKey);
    setTestResult(null);
  }, [apiKey, isOpen]);

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/test-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: draft.trim() }),
      });
      const data = (await res.json()) as { ok: boolean; message: string };
      setTestResult(data);
    } catch {
      setTestResult({ ok: false, message: "Could not reach /api/test-key." });
    } finally {
      setTesting(false);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    onSaveApiKey(cleaned, testResult ? (testResult.ok ? "live" : "error") : cleaned ? "idle" : "idle");
    onClose();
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
            <form
              onSubmit={handleSave}
              className="pointer-events-auto w-full max-w-md rounded-[28px] bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] shadow-[var(--md-elevation-3)] overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[var(--md-outline-variant)] flex items-center justify-between bg-[var(--md-surface-low)]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[var(--md-primary-container)] text-[var(--md-primary)] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--md-on-surface)]">
                      Connect Gemini AI
                    </h3>
                    <p className="text-[11px] text-[var(--md-on-surface-variant)]">
                      Powers live Issue Trees & Copilot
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

              <div className="p-6 space-y-4">
                <div className="text-xs text-[var(--md-on-surface-variant)] leading-relaxed flex flex-col gap-1.5">
                  <p>
                    Enter your free Google Gemini API key to unlock live custom tree building, plain-English explanations, and interactive AI coaching.
                  </p>
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--md-primary)] hover:underline w-fit"
                  >
                    Get a free key at Google AI Studio <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-1.5">
                    Gemini API Key
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        type={showKey ? "text" : "password"}
                        value={draft}
                        onChange={(e) => {
                          setDraft(e.target.value);
                          setTestResult(null);
                        }}
                        placeholder="AIzaSy..."
                        className="w-full rounded-full border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] pl-4 pr-10 py-2.5 text-sm font-mono text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowKey((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--md-on-surface-variant)] cursor-pointer"
                      >
                        {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={handleTest}
                      disabled={testing}
                      className="shrink-0 h-10 px-4 rounded-full bg-[var(--md-surface-container)] hover:bg-[var(--md-surface-high)] text-xs font-semibold text-[var(--md-on-surface)] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {testing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                      Test
                    </button>
                  </div>
                </div>

                {testResult && (
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs flex items-start gap-2 ${
                      testResult.ok
                        ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
                        : "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]"
                    }`}
                  >
                    {testResult.ok ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{testResult.message}</span>
                  </div>
                )}

                <div className="rounded-2xl bg-[var(--md-surface-low)] px-3.5 py-2.5 text-[11px] text-[var(--md-on-surface-variant)] flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[var(--md-success)]" />
                  <span>
                    Saved strictly in your browser&apos;s <code className="font-mono">localStorage</code>.
                    When deploying on Vercel, you can also set <code className="font-mono">GEMINI_API_KEY</code> in Project Environment Variables so visitors get live AI automatically.
                  </span>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] flex items-center justify-between gap-2">
                {apiKey ? (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft("");
                      onSaveApiKey("", "idle");
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--md-error)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Clear Key
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="h-9 px-4 rounded-full bg-[var(--md-surface-container)] text-xs font-semibold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-9 px-5 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
