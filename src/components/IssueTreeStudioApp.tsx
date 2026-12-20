"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FLAGSHIP_CASES } from "@/data/cases";
import { FRAMEWORK_TEMPLATES } from "@/data/templates";
import {
  CaseStudy,
  ScqaFrame,
  TemplateType,
  TreeNode,
  WorkflowStep,
} from "@/types/case";
import {
  addChildNode,
  computeCaseReadiness,
  deleteNodeById,
  findNodeById,
  updateNodeById,
} from "@/lib/treeUtils";
import { StudioHeader } from "./StudioHeader";
import { LandingLibrary } from "./LandingLibrary";
import { Step1Framing } from "./Step1Framing";
import { Step2TreeBuilder } from "./Step2TreeBuilder";
import { NodeInspectorDrawer } from "./NodeInspectorDrawer";
import { Step3SqlValidator } from "./Step3SqlValidator";
import { Step4FinancialSim } from "./Step4FinancialSim";
import { Step5ExecutiveMemo } from "./Step5ExecutiveMemo";
import { GrillMeBanner } from "./GrillMeBanner";
import { SettingsModal } from "./SettingsModal";
import { ShareModal } from "./ShareModal";
import { AiCopilotDrawer, CopilotMessage } from "./AiCopilotDrawer";
import { Footer } from "./Footer";

const API_KEY_STORAGE = "issuetree_studio_gemini_key";
const SAVED_CASES_STORAGE = "issuetree_studio_saved_cases";

function cloneCase(c: CaseStudy): CaseStudy {
  return JSON.parse(JSON.stringify(c)) as CaseStudy;
}

function defaultLevers(c: CaseStudy): Record<string, number> {
  const map: Record<string, number> = {};
  for (const l of c.sensitivityLevers) map[l.id] = l.defaultValue;
  return map;
}

export function IssueTreeStudioApp() {
  const [showLibrary, setShowLibrary] = useState(true);
  const [activeStep, setActiveStep] = useState<WorkflowStep>(1);
  const [activeCase, setActiveCase] = useState<CaseStudy>(() => cloneCase(FLAGSHIP_CASES[0]));
  const [originalCase, setOriginalCase] = useState<CaseStudy>(() => cloneCase(FLAGSHIP_CASES[0]));
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeSqlHypId, setActiveSqlHypId] = useState<string | null>(null);
  const [leverValues, setLeverValues] = useState<Record<string, number>>(() =>
    defaultLevers(FLAGSHIP_CASES[0])
  );

  // Theme & Modals
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [apiStatus, setApiStatus] = useState<"idle" | "live" | "error">("idle");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSurprising, setIsSurprising] = useState(false);
  const [savedCases, setSavedCases] = useState<CaseStudy[]>([]);
  const [generationBanner, setGenerationBanner] = useState<{
    source: "ai" | "local";
    message: string;
  } | null>(null);

  // AI Copilot Drawer
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [copilotMessages, setCopilotMessages] = useState<CopilotMessage[]>([]);
  const [isCopilotThinking, setIsCopilotThinking] = useState(false);

  // Practice / Grill Me
  const [isGrillMode, setIsGrillMode] = useState(false);
  const [grillPickedIds, setGrillPickedIds] = useState<string[]>([]);
  const [grillLastPick, setGrillLastPick] = useState<{
    nodeId: string;
    label: string;
    score: number;
    verdict: "Partner-Grade" | "Solid" | "Low-Yield";
    comment: string;
  } | null>(null);
  const [grillBestScore, setGrillBestScore] = useState(0);

  const celebratedCaseIds = useRef<Set<string>>(new Set());

  // Restore saved BYOK key & honor ?case=...&step=... deep links
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(API_KEY_STORAGE);
      if (saved) {
        setApiKey(saved);
        setApiStatus("live");
      }
      const rawCases = window.localStorage.getItem(SAVED_CASES_STORAGE);
      if (rawCases) {
        const parsed = JSON.parse(rawCases) as CaseStudy[];
        if (Array.isArray(parsed)) setSavedCases(parsed.slice(0, 9));
      }
      const params = new URLSearchParams(window.location.search);
      const caseParam = params.get("case");
      const stepParam = Number(params.get("step"));
      if (caseParam) {
        const match = FLAGSHIP_CASES.find((c) => c.id === caseParam || c.slug === caseParam);
        if (match) {
          const copy = cloneCase(match);
          setActiveCase(copy);
          setOriginalCase(cloneCase(match));
          setLeverValues(defaultLevers(copy));
          setShowLibrary(false);
          if (stepParam >= 1 && stepParam <= 5) {
            setActiveStep(stepParam as WorkflowStep);
          }
        }
      }
    } catch {
      // ignore storage/URL errors
    }
  }, []);

  // Sync URL query string for clean shareable links
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (showLibrary) {
        url.searchParams.delete("case");
        url.searchParams.delete("step");
      } else {
        url.searchParams.set("case", activeCase.id);
        url.searchParams.set("step", String(activeStep));
      }
      window.history.replaceState({}, "", url.toString());
    } catch {
      // ignore
    }
  }, [showLibrary, activeCase.id, activeStep]);

  // Apply Dark Mode class
  useEffect(() => {
    const rootEl = document.documentElement;
    if (isDarkMode) rootEl.classList.add("dark");
    else rootEl.classList.remove("dark");
  }, [isDarkMode]);

  const readiness = useMemo(
    () => computeCaseReadiness(activeCase.rootNode),
    [activeCase.rootNode]
  );

  // Confetti on completing all hypotheses
  useEffect(() => {
    if (
      !showLibrary &&
      readiness.allValidated &&
      readiness.totalHypotheses > 0 &&
      !celebratedCaseIds.current.has(activeCase.id)
    ) {
      celebratedCaseIds.current.add(activeCase.id);
      confetti({
        particleCount: 95,
        spread: 75,
        origin: { y: 0.6 },
        colors: ["#0B57D0", "#146C2E", "#E37400", "#A8C7FA"],
      });
    }
  }, [readiness.allValidated, readiness.totalHypotheses, showLibrary, activeCase.id]);

  const handleSaveApiKey = (nextKey: string, verifiedStatus?: "idle" | "live" | "error") => {
    setApiKey(nextKey);
    setApiStatus(nextKey ? verifiedStatus ?? "live" : "idle");
    try {
      if (nextKey) window.localStorage.setItem(API_KEY_STORAGE, nextKey);
      else window.localStorage.removeItem(API_KEY_STORAGE);
    } catch {
      // ignore
    }
  };

  const loadCase = (c: CaseStudy, startStep: WorkflowStep = 1) => {
    const copy = cloneCase(c);
    setActiveCase(copy);
    setOriginalCase(cloneCase(c));
    setLeverValues(defaultLevers(copy));
    setSelectedNodeId(null);
    setActiveSqlHypId(null);
    setActiveStep(startStep);
    setShowLibrary(false);
    setGrillPickedIds([]);
    setGrillLastPick(null);
    setGrillBestScore(0);
    setIsGrillMode(false);
    setGenerationBanner(null);
    setCopilotMessages([]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGenerateCustom = async (prompt: string, template: TemplateType) => {
    setIsGenerating(true);
    setGenerationBanner(null);
    try {
      const res = await fetch("/api/generate-tree", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, template, apiKey: apiKey || undefined }),
      });
      const data = (await res.json()) as {
        caseStudy?: CaseStudy;
        source?: "ai" | "local";
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.caseStudy) throw new Error(data.error || "Could not generate issue tree");
      setSavedCases((prev) => {
        const next = [data.caseStudy!, ...prev.filter((p) => p.id !== data.caseStudy!.id)].slice(0, 9);
        try {
          window.localStorage.setItem(SAVED_CASES_STORAGE, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      loadCase(data.caseStudy, 1);
      setGenerationBanner({
        source: data.source ?? "local",
        message: data.message ?? "Issue tree generated.",
      });
    } catch (err) {
      setGenerationBanner({
        source: "local",
        message: err instanceof Error ? err.message : "Generation failed.",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSurpriseMe = async () => {
    setIsSurprising(true);
    setGenerationBanner(null);
    try {
      const excludeTitles = [
        ...savedCases.map((c) => c.title),
        activeCase.title,
      ];
      const rpRes = await fetch("/api/random-problem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: apiKey || undefined,
          excludeTitles,
        }),
      });
      const rpData = (await rpRes.json()) as {
        prompt?: string;
        template?: TemplateType;
      };
      if (!rpRes.ok || !rpData.prompt) {
        throw new Error("Could not invent a new problem.");
      }
      await handleGenerateCustom(rpData.prompt, rpData.template ?? "profitability");
    } catch (err) {
      setGenerationBanner({
        source: "local",
        message: err instanceof Error ? err.message : "Could not generate a random problem.",
      });
    } finally {
      setIsSurprising(false);
    }
  };

  const handleDeleteSavedCase = (id: string) => {
    setSavedCases((prev) => {
      const next = prev.filter((c) => c.id !== id);
      try {
        window.localStorage.setItem(SAVED_CASES_STORAGE, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleAskCopilot = async (question: string, contextNode?: TreeNode) => {
    setIsCopilotOpen(true);
    const userMsg: CopilotMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: question,
    };
    setCopilotMessages((prev) => [...prev, userMsg]);
    setIsCopilotThinking(true);

    try {
      const res = await fetch("/api/ai-copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          apiKey: apiKey || undefined,
          context: {
            caseTitle: activeCase.title,
            headline: activeCase.headline,
            scqaAnswer: activeCase.scqa.answer,
            activeStep,
            selectedHypothesis: contextNode?.label,
            sqlSummary: contextNode?.sqlEvidence?.verdictSummary,
            sqlQuery: contextNode?.sqlEvidence?.query,
          },
        }),
      });
      const data = (await res.json()) as { reply?: string; source?: "ai" | "local" };
      setCopilotMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply ?? "Try asking again in a moment.",
          source: data.source ?? "local",
        },
      ]);
    } catch {
      setCopilotMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: "Could not reach the AI Copilot right now. Check your connection or try again.",
          source: "local",
        },
      ]);
    } finally {
      setIsCopilotThinking(false);
    }
  };

  const handleUpdateScqa = (scqa: ScqaFrame) => {
    setActiveCase((prev) => ({ ...prev, scqa }));
  };

  const handleUpdateNode = (id: string, patch: Partial<TreeNode>) => {
    setActiveCase((prev) => ({
      ...prev,
      rootNode: updateNodeById(prev.rootNode, id, (node) => ({ ...node, ...patch })),
    }));
  };

  const handleToggleExpand = (id: string) => {
    setActiveCase((prev) => ({
      ...prev,
      rootNode: updateNodeById(prev.rootNode, id, (node) => ({
        ...node,
        isExpanded: node.isExpanded === false ? true : false,
      })),
    }));
  };

  const handleAddChild = (parentId: string, label: string, description: string) => {
    const parent = findNodeById(activeCase.rootNode, parentId);
    const nextLevel = Math.min(3, (parent?.level ?? 0) + 1) as 0 | 1 | 2 | 3;
    const newNode: TreeNode = {
      id: `node-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label,
      description: description || "Custom branch added during exploration.",
      level: nextLevel,
      status: "unexamined",
      impactWeight: 6,
      isExpanded: true,
      metricTag: nextLevel === 3 ? "Custom" : undefined,
      children: [],
    };
    setActiveCase((prev) => ({
      ...prev,
      rootNode: addChildNode(prev.rootNode, parentId, newNode),
    }));
  };

  const handleAddChildQuick = (parentId: string) => {
    const parent = findNodeById(activeCase.rootNode, parentId);
    if (!parent || parent.level >= 3) return;
    handleAddChild(
      parentId,
      parent.level === 2
        ? "New testable idea"
        : parent.level === 1
        ? "New driver"
        : "New category",
      "Tap to rename and mark status."
    );
  };

  const handleDeleteNode = (id: string) => {
    if (id === activeCase.rootNode.id) return;
    setActiveCase((prev) => ({
      ...prev,
      rootNode: deleteNodeById(prev.rootNode, id),
    }));
  };

  const handleApplyTemplate = (template: TemplateType) => {
    const tpl = FRAMEWORK_TEMPLATES.find((t) => t.id === template);
    if (!tpl) return;
    setActiveCase((prev) => ({
      ...prev,
      template,
      rootNode: tpl.buildRoot(prev.headline),
    }));
    setSelectedNodeId(null);
  };

  const handleResetCaseTree = () => {
    setActiveCase((prev) => ({
      ...prev,
      template: originalCase.template,
      rootNode: JSON.parse(JSON.stringify(originalCase.rootNode)) as TreeNode,
    }));
    setSelectedNodeId(null);
  };

  const handleApplyPreset = (mode: "conservative" | "base" | "upside") => {
    const next: Record<string, number> = {};
    for (const l of activeCase.sensitivityLevers) {
      if (mode === "base") next[l.id] = l.defaultValue;
      else if (mode === "conservative")
        next[l.id] = Math.max(l.min, Math.round((l.defaultValue * 0.55) / l.step) * l.step);
      else next[l.id] = Math.min(l.max, Math.round((l.max * 0.85) / l.step) * l.step);
    }
    setLeverValues(next);
  };

  const handleGrillPickNode = (nodeId: string) => {
    const node = findNodeById(activeCase.rootNode, nodeId);
    if (!node) return;
    const fb = activeCase.grillChallenge.nodeFeedback[nodeId];
    const fallbackScore =
      node.status === "validated" && node.impactWeight >= 8
        ? 85
        : node.status === "disproved"
        ? 35
        : 60;
    const score = fb?.score ?? fallbackScore;
    const verdict: "Partner-Grade" | "Solid" | "Low-Yield" =
      fb?.verdict ?? (score >= 85 ? "Partner-Grade" : score >= 55 ? "Solid" : "Low-Yield");
    const comment =
      fb?.comment ??
      (verdict === "Partner-Grade"
        ? "High-impact branch directly tied to the main problem."
        : verdict === "Solid"
        ? "Reasonable check, though another branch may move the needle faster."
        : "Lower yield — prioritize the biggest gap first.");

    setGrillPickedIds((prev) => (prev.includes(nodeId) ? prev : [...prev, nodeId]));
    setGrillLastPick({ nodeId, label: node.label, score, verdict, comment });
    setGrillBestScore((prev) => Math.max(prev, score));
  };

  const inspectedNode = selectedNodeId
    ? findNodeById(activeCase.rootNode, selectedNodeId)
    : null;

  return (
    <div className="min-h-screen flex flex-col">
      <StudioHeader
        activeStep={activeStep}
        onStepChange={(step) => setActiveStep(step)}
        caseTitle={activeCase.title}
        caseTag={activeCase.tag}
        readinessScore={readiness.score}
        resolvedCount={readiness.resolved}
        totalHypotheses={readiness.totalHypotheses}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((d) => !d)}
        isGrillMode={isGrillMode}
        onToggleGrillMode={() => {
          setIsGrillMode((g) => {
            const next = !g;
            if (next) setActiveStep(2);
            return next;
          });
        }}
        hasApiKey={Boolean(apiKey)}
        apiStatus={apiStatus}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenShare={() => setIsShareOpen(true)}
        onSurpriseMe={handleSurpriseMe}
        isSurprising={isSurprising}
        onShowLibrary={() => setShowLibrary(true)}
        showLibrary={showLibrary}
      />

      <main className="flex-1 w-full pb-20">
        {showLibrary ? (
          <LandingLibrary
            cases={FLAGSHIP_CASES}
            savedCases={savedCases}
            onDeleteSavedCase={handleDeleteSavedCase}
            onSelectCase={(c) => loadCase(c, 1)}
            onGenerateCustom={handleGenerateCustom}
            onSurpriseMe={handleSurpriseMe}
            isGenerating={isGenerating}
            isSurprising={isSurprising}
            hasApiKey={Boolean(apiKey)}
            onOpenSettings={() => setIsSettingsOpen(true)}
          />
        ) : (
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-7">
            {isGrillMode && (
              <GrillMeBanner
                challenge={activeCase.grillChallenge}
                lastPick={grillLastPick}
                picksCount={grillPickedIds.length}
                bestScore={grillBestScore}
                onExit={() => setIsGrillMode(false)}
                onReset={() => {
                  setGrillPickedIds([]);
                  setGrillLastPick(null);
                  setGrillBestScore(0);
                }}
                onJumpToTree={() => setActiveStep(2)}
                isOnTreeStep={activeStep === 2}
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCase.id}-step-${activeStep}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                {activeStep === 1 && (
                  <Step1Framing
                    caseStudy={activeCase}
                    onUpdateScqa={handleUpdateScqa}
                    onGenerateCustom={handleGenerateCustom}
                    isGenerating={isGenerating}
                    generationBanner={generationBanner}
                    onNext={() => setActiveStep(2)}
                    onAskCopilot={(q) => handleAskCopilot(q)}
                    isDarkMode={isDarkMode}
                  />
                )}
                {activeStep === 2 && (
                  <Step2TreeBuilder
                    rootNode={activeCase.rootNode}
                    activeTemplate={activeCase.template}
                    selectedNodeId={selectedNodeId}
                    onSelectNode={(id) => setSelectedNodeId(id)}
                    onToggleExpand={handleToggleExpand}
                    onAddChildQuick={handleAddChildQuick}
                    onApplyTemplate={handleApplyTemplate}
                    onResetCaseTree={handleResetCaseTree}
                    onNext={() => setActiveStep(3)}
                    isGrillMode={isGrillMode}
                    grillChallenge={activeCase.grillChallenge}
                    onGrillPickNode={handleGrillPickNode}
                    grillPickedIds={grillPickedIds}
                  />
                )}
                {activeStep === 3 && (
                  <Step3SqlValidator
                    rootNode={activeCase.rootNode}
                    activeHypothesisId={activeSqlHypId}
                    onSelectHypothesis={(id) => setActiveSqlHypId(id)}
                    onUpdateNode={handleUpdateNode}
                    onNext={() => setActiveStep(4)}
                    onAskCopilot={(q, node) => handleAskCopilot(q, node)}
                    isDarkMode={isDarkMode}
                  />
                )}
                {activeStep === 4 && (
                  <Step4FinancialSim
                    caseStudy={activeCase}
                    leverValues={leverValues}
                    onChangeLever={(id, val) =>
                      setLeverValues((prev) => ({ ...prev, [id]: val }))
                    }
                    onApplyPreset={handleApplyPreset}
                    onResetLevers={() => setLeverValues(defaultLevers(activeCase))}
                    onNext={() => setActiveStep(5)}
                    isDarkMode={isDarkMode}
                  />
                )}
                {activeStep === 5 && (
                  <Step5ExecutiveMemo
                    caseStudy={activeCase}
                    leverValues={leverValues}
                    onOpenShare={() => setIsShareOpen(true)}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </main>

      <Footer onOpenShare={() => setIsShareOpen(true)} />

      <NodeInspectorDrawer
        node={inspectedNode}
        onClose={() => setSelectedNodeId(null)}
        onUpdateNode={handleUpdateNode}
        onAddChild={handleAddChild}
        onDeleteNode={handleDeleteNode}
        onOpenSqlLab={(nodeId) => {
          setActiveSqlHypId(nodeId);
          setActiveStep(3);
        }}
        onAskCopilot={(q, n) => handleAskCopilot(q, n)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        apiKey={apiKey}
        onSaveApiKey={handleSaveApiKey}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        caseId={activeCase.id}
        caseTitle={activeCase.title}
        activeStep={activeStep}
        showLibrary={showLibrary}
      />

      <AiCopilotDrawer
        isOpen={isCopilotOpen}
        onOpen={() => setIsCopilotOpen(true)}
        onClose={() => setIsCopilotOpen(false)}
        messages={copilotMessages}
        isThinking={isCopilotThinking}
        onSend={(q) => handleAskCopilot(q, inspectedNode ?? undefined)}
        hasApiKey={Boolean(apiKey)}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />
    </div>
  );
}
