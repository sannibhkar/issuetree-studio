"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  BarChart3,
  ArrowRight,
  Flame,
  Info,
} from "lucide-react";
import { NodeStatus, TemplateType, TreeNode, GrillChallenge } from "@/types/case";
import { FRAMEWORK_TEMPLATES } from "@/data/templates";
import { STATUS_META } from "@/lib/treeUtils";

interface Step2TreeBuilderProps {
  rootNode: TreeNode;
  activeTemplate: TemplateType;
  selectedNodeId: string | null;
  onSelectNode: (nodeId: string) => void;
  onToggleExpand: (nodeId: string) => void;
  onAddChildQuick: (parentId: string) => void;
  onApplyTemplate: (template: TemplateType) => void;
  onResetCaseTree: () => void;
  onNext: () => void;
  isGrillMode: boolean;
  grillChallenge: GrillChallenge;
  onGrillPickNode: (nodeId: string) => void;
  grillPickedIds: string[];
}

interface BranchProps {
  node: TreeNode;
  selectedNodeId: string | null;
  statusFilter: NodeStatus | "all";
  onSelectNode: (id: string) => void;
  onToggleExpand: (id: string) => void;
  onAddChildQuick: (id: string) => void;
  isGrillMode: boolean;
  grillPickedIds: string[];
  onGrillPickNode: (id: string) => void;
  grillChallenge: GrillChallenge;
}

const LEVEL_STYLES: Record<number, { label: string; width: string; cardBg: string }> = {
  0: {
    label: "Main Problem",
    width: "w-[210px]",
    cardBg: "bg-[var(--md-primary)] text-[var(--md-on-primary)] border-transparent shadow-[var(--md-elevation-2)]",
  },
  1: {
    label: "Category",
    width: "w-[205px]",
    cardBg: "bg-[var(--md-surface-lowest)] border-[var(--md-outline-variant)] shadow-[var(--md-elevation-1)]",
  },
  2: {
    label: "Driver",
    width: "w-[205px]",
    cardBg: "bg-[var(--md-surface-lowest)] border-[var(--md-outline-variant)] shadow-[var(--md-elevation-1)]",
  },
  3: {
    label: "Testable Idea",
    width: "w-[235px]",
    cardBg: "bg-[var(--md-surface-lowest)] border-[var(--md-outline-variant)] shadow-[var(--md-elevation-1)]",
  },
};

function TreeBranch({
  node,
  selectedNodeId,
  statusFilter,
  onSelectNode,
  onToggleExpand,
  onAddChildQuick,
  isGrillMode,
  grillPickedIds,
  onGrillPickNode,
  grillChallenge,
}: BranchProps) {
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const isExpanded = node.isExpanded !== false;
  const isSelected = selectedNodeId === node.id;
  const style = LEVEL_STYLES[node.level] ?? LEVEL_STYLES[3];
  const meta = STATUS_META[node.status];
  const isRoot = node.level === 0;

  const isDimmed =
    !isGrillMode && statusFilter !== "all" && !isRoot && node.status !== statusFilter;

  const isGrillPicked = grillPickedIds.includes(node.id);
  const grillFeedback = grillChallenge.nodeFeedback[node.id];

  const handleCardClick = () => {
    if (isGrillMode && !isRoot) {
      onGrillPickNode(node.id);
    } else {
      onSelectNode(node.id);
    }
  };

  return (
    <div className="flex items-center">
      <div className="relative flex items-center shrink-0">
        <motion.div
          layout
          whileTap={{ scale: 0.985 }}
          onClick={handleCardClick}
          className={`${style.width} rounded-[20px] border p-3.5 transition-all cursor-pointer select-none ${
            style.cardBg
          } ${!isRoot && !isGrillMode ? meta.borderClass : ""} ${
            isSelected && !isGrillMode
              ? "ring-2 ring-[var(--md-primary)] shadow-[var(--md-elevation-2)]"
              : "hover:shadow-[var(--md-elevation-2)] hover:border-[var(--md-primary)]/50"
          } ${isDimmed ? "opacity-30" : "opacity-100"} ${
            isGrillMode && isGrillPicked
              ? grillFeedback?.verdict === "Partner-Grade"
                ? "ring-2 ring-[var(--md-success)]"
                : grillFeedback?.verdict === "Solid"
                ? "ring-2 ring-[#B06000]"
                : "ring-2 ring-[var(--md-error)]"
              : ""
          }`}
        >
          <div className="flex items-center justify-between gap-1.5 mb-1.5">
            <span
              className={`text-[10px] font-semibold tracking-wide ${
                isRoot ? "text-white/80" : "text-[var(--md-on-surface-variant)]"
              }`}
            >
              {style.label}
            </span>

            {!isRoot && !isGrillMode && (
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${meta.badgeClass}`}
              >
                {meta.short}
              </span>
            )}

            {isGrillMode && !isRoot && (
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                  isGrillPicked
                    ? grillFeedback?.verdict === "Partner-Grade"
                      ? "bg-[var(--md-success-container)] text-[var(--md-on-success-container)]"
                      : grillFeedback?.verdict === "Solid"
                      ? "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]"
                      : "bg-[var(--md-error-container)] text-[var(--md-on-error-container)]"
                    : "bg-[var(--md-warning-container)] text-[var(--md-on-warning-container)]"
                }`}
              >
                {isGrillPicked ? `${grillFeedback?.score ?? 65}/100` : "Pick Me?"}
              </span>
            )}
          </div>

          <div
            className={`text-xs font-semibold leading-snug ${
              isRoot ? "text-white font-display text-[13px]" : "text-[var(--md-on-surface)]"
            }`}
          >
            {node.label}
          </div>

          <div
            className={`flex items-center justify-between gap-1.5 mt-2.5 pt-2 border-t ${
              isRoot ? "border-white/20" : "border-[var(--md-outline-variant)]"
            }`}
          >
            <div className="flex items-center gap-1.5 min-w-0">
              {node.sqlEvidence && !isGrillMode && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--md-primary)]">
                  <BarChart3 className="w-3 h-3" /> Data Check
                </span>
              )}
              {node.metricTag && !isGrillMode && (
                <span className="text-[10px] font-mono text-[var(--md-on-surface-variant)] truncate">
                  {node.metricTag}
                </span>
              )}
              {isGrillMode && !isRoot && (
                <span className="text-[10px] font-semibold text-[#8F4E00] dark:text-[#FFBA49]">
                  Tap to pitch first
                </span>
              )}
              {isRoot && (
                <span className="text-[10px] text-white/75">Tap to edit</span>
              )}
            </div>

            {!isGrillMode && node.level < 3 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddChildQuick(node.id);
                }}
                title="Add branch"
                className={`p-1 rounded-full transition-colors cursor-pointer ${
                  isRoot
                    ? "text-white/90 hover:bg-white/20"
                    : "text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)] hover:text-[var(--md-on-surface)]"
                }`}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </motion.div>

        {hasChildren && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(node.id);
            }}
            className="ml-1.5 z-10 w-6 h-6 rounded-full bg-[var(--md-surface-lowest)] border border-[var(--md-outline-variant)] hover:border-[var(--md-primary)] text-[var(--md-on-surface-variant)] flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0"
            title={isExpanded ? "Collapse branch" : "Expand branch"}
          >
            {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      <AnimatePresence initial={false}>
        {hasChildren && isExpanded && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
            className="flex items-center"
          >
            <div className="w-5 h-[1.5px] bg-[var(--md-outline)]/45 shrink-0" />
            <div className="flex flex-col">
              {node.children!.map((child, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === node.children!.length - 1;
                const isOnly = node.children!.length === 1;
                return (
                  <div key={child.id} className="relative flex items-center py-2.5">
                    {!isOnly && (
                      <div
                        className={`absolute left-0 w-[1.5px] bg-[var(--md-outline)]/45 ${
                          isFirst ? "top-1/2 bottom-0" : isLast ? "top-0 bottom-1/2" : "top-0 bottom-0"
                        }`}
                      />
                    )}
                    <div className="w-5 h-[1.5px] bg-[var(--md-outline)]/45 shrink-0" />
                    <TreeBranch
                      node={child}
                      selectedNodeId={selectedNodeId}
                      statusFilter={statusFilter}
                      onSelectNode={onSelectNode}
                      onToggleExpand={onToggleExpand}
                      onAddChildQuick={onAddChildQuick}
                      isGrillMode={isGrillMode}
                      grillPickedIds={grillPickedIds}
                      onGrillPickNode={onGrillPickNode}
                      grillChallenge={grillChallenge}
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Step2TreeBuilder({
  rootNode,
  activeTemplate,
  selectedNodeId,
  onSelectNode,
  onToggleExpand,
  onAddChildQuick,
  onApplyTemplate,
  onResetCaseTree,
  onNext,
  isGrillMode,
  grillChallenge,
  onGrillPickNode,
  grillPickedIds,
}: Step2TreeBuilderProps) {
  const [zoom, setZoom] = useState(0.84);
  const [statusFilter, setStatusFilter] = useState<NodeStatus | "all">("all");
  const activeTemplateMeta = FRAMEWORK_TEMPLATES.find((t) => t.id === activeTemplate);

  return (
    <div className="space-y-4">
      <div className="m3-card p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--md-on-surface)] flex items-center gap-2">
              Visual Problem Map
              {isGrillMode && (
                <span className="text-xs font-sans font-semibold px-2.5 py-0.5 rounded-full bg-[#B06000] text-white inline-flex items-center gap-1">
                  <Flame className="w-3 h-3" /> Practice Mode
                </span>
              )}
            </h2>
            <p className="text-xs text-[var(--md-on-surface-variant)] mt-0.5">
              Tap any card to edit, mark status, add sub-ideas, or inspect the data check behind it.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FRAMEWORK_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onApplyTemplate(tpl.id)}
                className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer ${
                  activeTemplate === tpl.id
                    ? "bg-[var(--md-primary)] text-[var(--md-on-primary)] font-semibold"
                    : "bg-[var(--md-surface-container)] text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-high)]"
                }`}
              >
                {tpl.shortLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={onResetCaseTree}
              className="text-xs font-medium px-3 py-1.5 rounded-full border border-[var(--md-outline-variant)] text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)] inline-flex items-center gap-1 cursor-pointer"
              title="Restore flagship case tree"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-3 border-t border-[var(--md-outline-variant)]">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["all", "priority", "testing", "validated", "disproved"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`text-xs font-medium px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  statusFilter === st
                    ? "bg-[var(--md-primary-container)] text-[var(--md-on-primary-container)] font-semibold"
                    : "bg-[var(--md-surface-low)] text-[var(--md-on-surface-variant)] hover:bg-[var(--md-surface-container)]"
                }`}
              >
                {st === "all" ? "All" : STATUS_META[st].short}
              </button>
            ))}
            {activeTemplateMeta && (
              <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--md-on-surface-variant)] ml-2">
                <Info className="w-3.5 h-3.5 text-[var(--md-primary)]" /> {activeTemplateMeta.formula}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-[var(--md-surface-container)] p-0.5">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.1).toFixed(2)))}
                className="p-1.5 rounded-full hover:bg-[var(--md-surface-high)] cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 font-mono text-[11px] font-semibold min-w-[44px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.2, +(z + 0.1).toFixed(2)))}
                className="p-1.5 rounded-full hover:bg-[var(--md-surface-high)] cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[var(--md-primary)] hover:opacity-95 text-[var(--md-on-primary)] text-xs font-semibold transition-all cursor-pointer"
            >
              Evidence Lab <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Tree Canvas */}
      <div className="tree-canvas-bg rounded-[28px] border border-[var(--md-outline-variant)] overflow-auto min-h-[460px] max-h-[68vh] p-6 sm:p-8 shadow-inner">
        <div
          className="inline-block origin-top-left transition-transform duration-150"
          style={{ transform: `scale(${zoom})` }}
        >
          <TreeBranch
            node={rootNode}
            selectedNodeId={selectedNodeId}
            statusFilter={statusFilter}
            onSelectNode={onSelectNode}
            onToggleExpand={onToggleExpand}
            onAddChildQuick={onAddChildQuick}
            isGrillMode={isGrillMode}
            grillPickedIds={grillPickedIds}
            onGrillPickNode={onGrillPickNode}
            grillChallenge={grillChallenge}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--md-on-surface-variant)] px-2">
        <div className="flex flex-wrap items-center gap-3">
          {(["priority", "testing", "validated", "disproved", "unexamined"] as NodeStatus[]).map(
            (st) => (
              <span key={st} className="inline-flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${STATUS_META[st].dotClass}`} />
                {STATUS_META[st].short}
              </span>
            )
          )}
        </div>
        <span>Colors show status at a glance — green means proven by data</span>
      </div>
    </div>
  );
}
