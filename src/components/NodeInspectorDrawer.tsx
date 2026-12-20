"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Plus,
  Trash2,
  Play,
  Loader2,
  Copy,
  Check,
  BarChart3,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
} from "lucide-react";
import { NodeStatus, TreeNode } from "@/types/case";
import { STATUS_META } from "@/lib/treeUtils";

interface NodeInspectorDrawerProps {
  node: TreeNode | null;
  onClose: () => void;
  onUpdateNode: (id: string, patch: Partial<TreeNode>) => void;
  onAddChild: (parentId: string, label: string, description: string) => void;
  onDeleteNode: (id: string) => void;
  onOpenSqlLab: (nodeId: string) => void;
  onAskCopilot: (question: string, node?: TreeNode) => void;
}

const STATUS_OPTIONS: NodeStatus[] = [
  "priority",
  "testing",
  "validated",
  "disproved",
  "unexamined",
];

export function NodeInspectorDrawer({
  node,
  onClose,
  onUpdateNode,
  onAddChild,
  onDeleteNode,
  onOpenSqlLab,
  onAskCopilot,
}: NodeInspectorDrawerProps) {
  const [newChildLabel, setNewChildLabel] = useState("");
  const [newChildDesc, setNewChildDesc] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [isRunningSql, setIsRunningSql] = useState(false);
  const [sqlHasRun, setSqlHasRun] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleRunSql = () => {
    setIsRunningSql(true);
    setSqlHasRun(false);
    setTimeout(() => {
      setIsRunningSql(false);
      setSqlHasRun(true);
    }, 480);
  };

  const handleCopySql = async (query: string) => {
    await navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleCreateChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!node || !newChildLabel.trim()) return;
    onAddChild(node.id, newChildLabel.trim(), newChildDesc.trim());
    setNewChildLabel("");
    setNewChildDesc("");
    setShowAddForm(false);
  };

  return (
    <AnimatePresence>
      {node && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 36 }}
            className="no-print fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-[var(--md-surface-lowest)] border-l border-[var(--md-outline-variant)] shadow-[var(--md-elevation-3)] flex flex-col sm:rounded-l-[28px] overflow-hidden"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[var(--md-outline-variant)] flex items-center justify-between bg-[var(--md-surface-low)]">
              <div>
                <span className="text-[11px] font-semibold text-[var(--md-primary)]">
                  Level {node.level} · Branch Details
                </span>
                <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)]">
                  Inspect & Update
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Ask AI about this branch */}
              <button
                type="button"
                onClick={() =>
                  onAskCopilot(
                    `Explain in plain English why "${node.label}" matters and how we should test or fix it.`,
                    node
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] text-xs font-semibold hover:brightness-95 transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Ask AI to explain this branch simply
              </button>

              {/* Editable Text */}
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-1.5">
                    Statement
                  </label>
                  <textarea
                    value={node.label}
                    onChange={(e) => onUpdateNode(node.id, { label: e.target.value })}
                    rows={2}
                    className="w-full rounded-2xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] px-3.5 py-2.5 text-sm font-semibold text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)] resize-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-1.5">
                    Short Explanation
                  </label>
                  <textarea
                    value={node.description}
                    onChange={(e) => onUpdateNode(node.id, { description: e.target.value })}
                    rows={2}
                    className="w-full rounded-2xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] px-3.5 py-2.5 text-xs text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)] resize-none"
                  />
                </div>
              </div>

              {/* Status Chips */}
              <div>
                <label className="block text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-2">
                  Status
                </label>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((st) => {
                    const active = node.status === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => onUpdateNode(node.id, { status: st })}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? STATUS_META[st].badgeClass + " ring-2 ring-current/40"
                            : "bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-high)]"
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${STATUS_META[st].dotClass}`} />
                        {STATUS_META[st].short}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Confidence Slider */}
              <div className="space-y-2 rounded-2xl bg-[var(--md-surface-low)] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--md-on-surface)]">
                    How sure are we?
                  </span>
                  <span className="font-mono font-bold text-[var(--md-primary)]">
                    {node.confidence ?? node.sqlEvidence?.defaultConfidence ?? 65}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={node.confidence ?? node.sqlEvidence?.defaultConfidence ?? 65}
                  onChange={(e) => onUpdateNode(node.id, { confidence: Number(e.target.value) })}
                  className="studio-slider w-full"
                />
              </div>

              {/* Quick Data Check Preview */}
              {node.sqlEvidence && (
                <div className="rounded-2xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] overflow-hidden">
                  <div className="px-4 py-3 flex items-center justify-between border-b border-[var(--md-outline-variant)]">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--md-on-surface)]">
                      <BarChart3 className="w-4 h-4 text-[var(--md-primary)]" />
                      Data Check
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopySql(node.sqlEvidence!.query)}
                      className="text-[11px] font-medium inline-flex items-center gap-1 text-[var(--md-primary)] cursor-pointer"
                    >
                      {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      {copied ? "Copied SQL" : "Copy SQL"}
                    </button>
                  </div>
                  <div className="p-4 space-y-3">
                    <p className="text-xs text-[var(--md-on-surface-variant)] leading-relaxed">
                      {node.sqlEvidence.verdictSummary}
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleRunSql}
                        disabled={isRunningSql}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
                      >
                        {isRunningSql ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                        {isRunningSql ? "Checking…" : "Run Check"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onOpenSqlLab(node.id);
                          onClose();
                        }}
                        className="h-9 px-4 rounded-full bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] text-xs font-semibold text-[var(--md-on-surface)] hover:bg-[var(--md-surface-container)] cursor-pointer"
                      >
                        Full View
                      </button>
                    </div>
                    {sqlHasRun && (
                      <div
                        className={`rounded-xl p-3 text-xs flex items-start gap-2 ${
                          node.sqlEvidence.verdict === "confirms"
                            ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
                            : node.sqlEvidence.verdict === "refutes"
                            ? "bg-[var(--md-error-container)] text-[var(--md-on-error-container)]"
                            : "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]"
                        }`}
                      >
                        {node.sqlEvidence.verdict === "confirms" ? (
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : node.sqlEvidence.verdict === "refutes" ? (
                          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="font-bold">
                            {node.sqlEvidence.quantifiedImpact ?? "Check complete"}
                          </div>
                          <div className="opacity-85 mt-0.5">
                            Scanned {node.sqlEvidence.rowsScanned} in {node.sqlEvidence.executionMs} ms
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-1.5">
                  Notes
                </label>
                <textarea
                  value={node.notes ?? ""}
                  onChange={(e) => onUpdateNode(node.id, { notes: e.target.value })}
                  rows={3}
                  placeholder="Add key takeaways, caveats, or links…"
                  className="w-full rounded-2xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] px-3.5 py-2.5 text-xs text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)] resize-none"
                />
              </div>

              {/* Add Child */}
              {node.level < 3 && (
                <div className="pt-2 border-t border-[var(--md-outline-variant)]">
                  {!showAddForm ? (
                    <button
                      type="button"
                      onClick={() => setShowAddForm(true)}
                      className="w-full inline-flex items-center justify-center gap-1.5 h-10 rounded-full border border-dashed border-[var(--md-primary)] text-[var(--md-primary)] hover:bg-[var(--md-primary-container)]/40 text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Add sub-branch
                    </button>
                  ) : (
                    <form
                      onSubmit={handleCreateChild}
                      className="space-y-2.5 bg-[var(--md-surface-low)] p-4 rounded-2xl border border-[var(--md-outline-variant)]"
                    >
                      <input
                        type="text"
                        required
                        value={newChildLabel}
                        onChange={(e) => setNewChildLabel(e.target.value)}
                        placeholder="New branch title…"
                        className="w-full rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-lowest)] px-3 py-2 text-xs focus:outline-none focus:border-[var(--md-primary)]"
                      />
                      <input
                        type="text"
                        value={newChildDesc}
                        onChange={(e) => setNewChildDesc(e.target.value)}
                        placeholder="Short description (optional)"
                        className="w-full rounded-xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-lowest)] px-3 py-2 text-xs focus:outline-none focus:border-[var(--md-primary)]"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 h-9 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
                        >
                          Add
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowAddForm(false)}
                          className="h-9 px-4 rounded-full bg-[var(--md-surface-container)] text-xs font-medium cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-3.5 border-t border-[var(--md-outline-variant)] flex justify-between items-center bg-[var(--md-surface-low)]">
              {node.level > 0 ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteNode(node.id);
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--md-error)] hover:underline cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-5 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
