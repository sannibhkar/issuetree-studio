"use client";

import { useMemo, useState } from "react";
import {
  Play,
  Copy,
  Check,
  Loader2,
  Database,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowUpDown,
  ArrowRight,
  Sparkles,
  Eye,
  Code2,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { NodeStatus, TreeNode } from "@/types/case";
import { getHypothesisNodes, STATUS_META } from "@/lib/treeUtils";

interface Step3SqlValidatorProps {
  rootNode: TreeNode;
  activeHypothesisId: string | null;
  onSelectHypothesis: (id: string) => void;
  onUpdateNode: (id: string, patch: Partial<TreeNode>) => void;
  onNext: () => void;
  onAskCopilot: (question: string, node?: TreeNode) => void;
  isDarkMode: boolean;
}

export function Step3SqlValidator({
  rootNode,
  activeHypothesisId,
  onSelectHypothesis,
  onUpdateNode,
  onNext,
  onAskCopilot,
  isDarkMode,
}: Step3SqlValidatorProps) {
  const hypotheses = useMemo(() => getHypothesisNodes(rootNode), [rootNode]);
  const selected =
    hypotheses.find((h) => h.id === activeHypothesisId) ?? hypotheses[0] ?? null;

  const [viewMode, setViewMode] = useState<"simple" | "analyst">("simple");
  const [isRunning, setIsRunning] = useState(false);
  const [ranIds, setRanIds] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(false);

  const sql = selected?.sqlEvidence;
  // In Simple View show visual evidence immediately so non-technical readers never stare at an empty box!
  const showResults = viewMode === "simple" || (selected ? Boolean(ranIds[selected.id]) : false);

  const handleRun = () => {
    if (!selected) return;
    setIsRunning(true);
    setTimeout(() => {
      setIsRunning(false);
      setRanIds((prev) => ({ ...prev, [selected.id]: true }));
    }, 550);
  };

  const handleCopy = async () => {
    if (!sql) return;
    await navigator.clipboard.writeText(sql.query);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const sortedRows = useMemo(() => {
    if (!sql) return [];
    const copy = [...sql.rows];
    if (!sortCol) return copy;
    return copy.sort((a, b) => {
      const av = a[sortCol];
      const bv = b[sortCol];
      if (typeof av === "number" && typeof bv === "number") {
        return sortAsc ? av - bv : bv - av;
      }
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
  }, [sql, sortCol, sortAsc]);

  const toggleSort = (col: string) => {
    if (sortCol === col) setSortAsc(!sortAsc);
    else {
      setSortCol(col);
      setSortAsc(false);
    }
  };

  const axisColor = isDarkMode ? "#B8BCC4" : "#444746";
  const gridColor = isDarkMode ? "#2C3340" : "#E6EBF2";
  const primaryBar = isDarkMode ? "#A8C7FA" : "#0B57D0";
  const secondBar = isDarkMode ? "#6DD58C" : "#146C2E";

  if (!selected) {
    return (
      <div className="m3-card p-10 text-center">
        <Database className="w-8 h-8 text-[var(--md-on-surface-variant)] mx-auto mb-3" />
        <h3 className="font-display text-lg font-bold text-[var(--md-on-surface)]">
          No testable ideas yet
        </h3>
        <p className="text-xs text-[var(--md-on-surface-variant)] mt-1">
          Go back to Issue Tree and add a Level 3 hypothesis card.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header with M3 Segmented View Toggle */}
      <div className="m3-card p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--md-on-surface)]">
            Evidence Lab
          </h2>
          <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
            Switch between plain-English takeaways and the underlying SQL data check anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* M3 Segmented Button */}
          <div className="inline-flex rounded-full border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] p-1">
            <button
              type="button"
              onClick={() => setViewMode("simple")}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "simple"
                  ? "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] shadow-xs"
                  : "text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]"
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Simple View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("analyst")}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "analyst"
                  ? "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] shadow-xs"
                  : "text-[var(--md-on-surface-variant)] hover:text-[var(--md-on-surface)]"
              }`}
            >
              <Code2 className="w-3.5 h-3.5" /> Analyst SQL
            </button>
          </div>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-primary)] text-[var(--md-on-primary)] text-xs font-semibold cursor-pointer"
          >
            Impact Sim <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Hypothesis List */}
        <div className="md:col-span-4 space-y-2.5">
          <div className="text-xs font-semibold text-[var(--md-on-surface-variant)] px-2">
            Ideas to Test ({hypotheses.length})
          </div>
          {hypotheses.map((hyp, i) => {
            const active = hyp.id === selected.id;
            const meta = STATUS_META[hyp.status];
            return (
              <button
                key={hyp.id}
                type="button"
                onClick={() => {
                  onSelectHypothesis(hyp.id);
                  setSortCol(null);
                }}
                className={`w-full text-left rounded-[20px] p-4 border transition-all cursor-pointer ${
                  active
                    ? "bg-[var(--md-primary-container)]/50 border-[var(--md-primary)] shadow-[var(--md-elevation-1)]"
                    : "bg-[var(--md-surface-lowest)] border-[var(--md-outline-variant)] hover:border-[var(--md-primary)]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-[10px] font-bold text-[var(--md-on-surface-variant)]">
                    Idea {i + 1} · {hyp.owner ?? "Analytics"}
                  </span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${meta.badgeClass}`}>
                    {meta.short}
                  </span>
                </div>
                <div className="text-[13px] font-semibold text-[var(--md-on-surface)] leading-snug">
                  {hyp.label}
                </div>
                {hyp.metricTag && (
                  <div className="mt-2 font-mono text-[11px] font-semibold text-[var(--md-primary)]">
                    {hyp.metricTag}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Evidence Canvas */}
        <div className="md:col-span-8 space-y-5">
          {/* Plain-English Verdict Card (always visible & prominent!) */}
          {sql && (
            <div
              className={`rounded-[24px] p-6 space-y-3 ${
                sql.verdict === "confirms"
                  ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
                  : sql.verdict === "refutes"
                  ? "bg-[var(--md-error-container)] text-[var(--md-on-error-container)]"
                  : "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                  {sql.verdict === "confirms" ? (
                    <CheckCircle2 className="w-5 h-5" />
                  ) : sql.verdict === "refutes" ? (
                    <XCircle className="w-5 h-5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5" />
                  )}
                  {sql.verdict === "confirms"
                    ? "Proven True by the Data"
                    : sql.verdict === "refutes"
                    ? "Ruled Out — Not the Main Cause"
                    : "Partially True — Worth Watching"}
                </div>
                {sql.quantifiedImpact && (
                  <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-white/75 dark:bg-black/30">
                    {sql.quantifiedImpact}
                  </span>
                )}
              </div>
              <p className="font-display text-lg font-bold leading-snug">
                {sql.verdictSummary}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs opacity-85">
                <span>Checked {sql.rowsScanned}</span>
                <button
                  type="button"
                  onClick={() =>
                    onAskCopilot(
                      `Explain this evidence simply for a non-technical reader: "${selected.label}" -> ${sql.verdictSummary}`,
                      selected
                    )
                  }
                  className="inline-flex items-center gap-1 font-semibold underline cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Ask AI to simplify further
                </button>
              </div>
            </div>
          )}

          {/* Analyst SQL Editor (shown in Analyst View) */}
          {viewMode === "analyst" && sql && (
            <div className="rounded-[24px] overflow-hidden border border-[var(--md-outline-variant)] shadow-[var(--md-elevation-1)] bg-[#14171D]">
              <div className="px-4 py-3 bg-[#1D222B] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-200 font-mono">
                  <Database className="w-4 h-4 text-[#A8C7FA]" />
                  <span>{sql.tableName}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-[#A8C7FA]">
                    PostgreSQL
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-xs text-slate-200 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#6DD58C]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied" : "Copy SQL"}
                  </button>
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#A8C7FA] hover:bg-[#C2D8FC] text-[#062E6F] text-xs font-bold cursor-pointer"
                  >
                    {isRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                    {ranIds[selected.id] ? "Re-Run" : "Run Query"}
                  </button>
                </div>
              </div>
              <pre className="p-4 text-[12px] leading-relaxed font-mono text-sky-100 overflow-x-auto max-h-[270px]">
                {sql.query}
              </pre>
            </div>
          )}

          {/* Chart & Data Table */}
          {sql && showResults ? (
            isRunning ? (
              <div className="m3-card p-10 text-center space-y-2">
                <Loader2 className="w-6 h-6 animate-spin text-[var(--md-primary)] mx-auto" />
                <div className="text-xs text-[var(--md-on-surface-variant)]">
                  Scanning {sql.rowsScanned}…
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="m3-card p-6">
                  <h4 className="font-display text-base font-bold text-[var(--md-on-surface)] mb-4">
                    {sql.chartTitle}
                  </h4>
                  <div className="h-[240px]">
                    <ResponsiveContainer width="100%" height="100%">
                      {sql.chartType === "line" ? (
                        <LineChart data={sql.rows}>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                          <XAxis dataKey={sql.chartXKey} tick={{ fontSize: 11, fill: axisColor }} />
                          <YAxis tick={{ fontSize: 11, fill: axisColor }} />
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: "11px" }} />
                          <Line
                            type="monotone"
                            dataKey={sql.chartYKey}
                            name={sql.chartYLabel}
                            stroke="#E37400"
                            strokeWidth={2.5}
                            dot={{ r: 4 }}
                          />
                          {sql.chartSecondaryKey && (
                            <Line
                              type="monotone"
                              dataKey={sql.chartSecondaryKey}
                              name={sql.chartSecondaryLabel ?? sql.chartSecondaryKey}
                              stroke={primaryBar}
                              strokeWidth={2}
                            />
                          )}
                        </LineChart>
                      ) : (
                        <BarChart data={sql.rows}>
                          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                          <XAxis dataKey={sql.chartXKey} tick={{ fontSize: 10, fill: axisColor }} />
                          <YAxis tick={{ fontSize: 11, fill: axisColor }} />
                          <Tooltip />
                          <Legend wrapperStyle={{ fontSize: "11px" }} />
                          <Bar
                            dataKey={sql.chartYKey}
                            name={sql.chartYLabel}
                            fill={primaryBar}
                            radius={[8, 8, 0, 0]}
                          />
                          {sql.chartSecondaryKey && (
                            <Bar
                              dataKey={sql.chartSecondaryKey}
                              name={sql.chartSecondaryLabel ?? sql.chartSecondaryKey}
                              fill={secondBar}
                              radius={[8, 8, 0, 0]}
                            />
                          )}
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>

                {viewMode === "analyst" && (
                  <div className="m3-card overflow-hidden">
                    <div className="px-5 py-3 border-b border-[var(--md-outline-variant)] flex items-center justify-between text-xs">
                      <span className="font-bold text-[var(--md-on-surface)]">
                        Query Output ({sortedRows.length} rows · {sql.executionMs} ms)
                      </span>
                      <span className="text-[var(--md-on-surface-variant)]">Tap headers to sort</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs font-mono">
                        <thead className="bg-[var(--md-surface-low)] text-[var(--md-on-surface-variant)] border-b border-[var(--md-outline-variant)]">
                          <tr>
                            {sql.columns.map((col) => (
                              <th
                                key={col}
                                onClick={() => toggleSort(col)}
                                className="px-4 py-2.5 text-left font-semibold cursor-pointer hover:text-[var(--md-primary)] whitespace-nowrap"
                              >
                                <span className="inline-flex items-center gap-1">
                                  {col} <ArrowUpDown className="w-3 h-3 opacity-60" />
                                </span>
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sortedRows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="border-b last:border-b-0 border-[var(--md-outline-variant)] hover:bg-[var(--md-surface-low)]"
                            >
                              {sql.columns.map((col) => (
                                <td key={col} className="px-4 py-2.5 text-[var(--md-on-surface)] whitespace-nowrap">
                                  {row[col]}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )
          ) : viewMode === "analyst" && sql ? (
            <div className="m3-card p-8 text-center space-y-2 border-dashed">
              <Play className="w-7 h-7 text-[var(--md-primary)] mx-auto" />
              <div className="text-sm font-semibold text-[var(--md-on-surface)]">
                Click &ldquo;Run Query&rdquo; above to load the table & chart
              </div>
            </div>
          ) : null}

          {/* Verdict & Notes */}
          <div className="m3-card p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-2">
                  Decision Status
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {(["validated", "disproved", "testing", "priority"] as NodeStatus[]).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => onUpdateNode(selected.id, { status: st })}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        selected.status === st
                          ? STATUS_META[st].badgeClass + " ring-2 ring-current/40"
                          : "bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)]"
                      }`}
                    >
                      {STATUS_META[st].short}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--md-on-surface-variant)] mb-2">
                  <span>Confidence</span>
                  <span className="font-mono text-[var(--md-primary)] text-xs">
                    {selected.confidence ?? sql?.defaultConfidence ?? 70}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={selected.confidence ?? sql?.defaultConfidence ?? 70}
                  onChange={(e) => onUpdateNode(selected.id, { confidence: Number(e.target.value) })}
                  className="studio-slider w-full mt-1"
                />
              </div>
            </div>
            <textarea
              value={selected.notes ?? ""}
              onChange={(e) => onUpdateNode(selected.id, { notes: e.target.value })}
              rows={2}
              placeholder="Optional note to include in the 1-page memo…"
              className="w-full rounded-2xl border border-[var(--md-outline-variant)] bg-[var(--md-surface-low)] px-3.5 py-2.5 text-xs text-[var(--md-on-surface)] focus:outline-none focus:border-[var(--md-primary)] resize-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
