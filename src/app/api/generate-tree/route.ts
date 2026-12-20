import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { generateLocalCaseStudy } from "@/lib/localGenerator";
import { CaseStudy, TemplateType } from "@/types/case";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      prompt?: string;
      template?: TemplateType;
      apiKey?: string;
    };

    const prompt = (body.prompt ?? "").trim();
    const template = body.template;

    if (!prompt || prompt.length < 6) {
      return NextResponse.json(
        { error: "Please provide a clear business problem statement (at least 6 characters)." },
        { status: 400 }
      );
    }

    const baseCase = generateLocalCaseStudy(prompt, template);
    const activeKey = (body.apiKey ?? "").trim() || process.env.GEMINI_API_KEY?.trim();

    if (!activeKey) {
      return NextResponse.json({
        caseStudy: baseCase,
        source: "local",
        message: "Structured with IssueTree Studio's Smart Local Engine. Add a free Gemini API key anytime for live AI generation.",
      });
    }

    try {
      const ai = new GoogleGenAI({ apiKey: activeKey });
      const systemPrompt = `You are a McKinsey Senior Partner. Given a business problem, return ONLY valid JSON (no markdown fences) that upgrades the case study so both executives (non-technical) and analysts love it.

Return JSON with this exact shape:
{
  "title": "concise 5-8 word title",
  "subtitle": "1-sentence plain-English summary",
  "industry": "sector name",
  "clientLabel": "realistic fictional company name",
  "region": "region or market scope",
  "kpis": [
    { "label": "short KPI", "value": "formatted value", "delta": "vs baseline", "trend": "up" | "down", "positiveIsGood": true | false, "benchmark": "target" }
  ],
  "scqa": {
    "situation": "clear plain-English baseline",
    "complication": "sharp quantified tension",
    "question": "governing question",
    "answer": "hypothesis-driven Day-1 answer"
  },
  "executivePillars": [
    { "title": "...", "detail": "plain-English action + evidence", "metric": "+$X.XM / yr" }
  ],
  "branches": [
    {
      "label": "Level 1 MECE Bucket",
      "description": "plain-English explanation",
      "driverLabel": "Level 2 Driver",
      "driverDesc": "...",
      "hypothesis": "Specific testable Level 3 hypothesis",
      "metricTag": "short KPI tag",
      "sql": "SELECT ... realistic SQL query with CTE or aggregation ...",
      "verdict": "confirms" | "refutes" | "mixed",
      "verdictSummary": "Plain-English 1-sentence takeaway anyone can understand",
      "quantifiedImpact": "+$X.XM / yr"
    }
  ]
}

Provide 4 kpis, 3 executivePillars, and 3 MECE branches. Use realistic numbers.
Problem: "${prompt}"
Framework template: "${baseCase.template}"`;

      let response;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: systemPrompt,
            config: {
              temperature: 0.4,
              responseMimeType: "application/json",
            },
          });
          break;
        } catch (retryErr) {
          if (attempt === 1) throw retryErr;
          await new Promise((r) => setTimeout(r, 900));
        }
      }
      if (!response) throw new Error("Empty Gemini response");

      const rawText = (response.text ?? "").trim();
      const cleaned = rawText
        .replace(/^```json\s*/i, "")
        .replace(/^```\s*/i, "")
        .replace(/\s*```$/, "");

      const parsed = JSON.parse(cleaned) as {
        title?: string;
        subtitle?: string;
        industry?: string;
        clientLabel?: string;
        region?: string;
        kpis?: CaseStudy["kpis"];
        scqa?: Partial<CaseStudy["scqa"]>;
        executivePillars?: { title: string; detail: string; metric: string }[];
        branches?: {
          label: string;
          description: string;
          driverLabel: string;
          driverDesc: string;
          hypothesis: string;
          metricTag?: string;
          sql?: string;
          verdict?: "confirms" | "refutes" | "mixed";
          verdictSummary?: string;
          quantifiedImpact?: string;
        }[];
      };

      const upgraded: CaseStudy = {
        ...baseCase,
        tag: `Gemini AI · ${baseCase.tag.replace(/^Custom · /, "")}`,
        title: parsed.title || baseCase.title,
        subtitle: parsed.subtitle || baseCase.subtitle,
        industry: parsed.industry || baseCase.industry,
        clientLabel: parsed.clientLabel || baseCase.clientLabel,
        region: parsed.region || baseCase.region,
        kpis: parsed.kpis && parsed.kpis.length >= 4 ? parsed.kpis.slice(0, 4) : baseCase.kpis,
        scqa: {
          situation: parsed.scqa?.situation || baseCase.scqa.situation,
          complication: parsed.scqa?.complication || baseCase.scqa.complication,
          question: parsed.scqa?.question || baseCase.scqa.question,
          answer: parsed.scqa?.answer || baseCase.scqa.answer,
        },
        executivePillars:
          parsed.executivePillars && parsed.executivePillars.length >= 2
            ? parsed.executivePillars.slice(0, 3).map((p, idx) => ({
                title: p.title,
                detail: p.detail,
                metric: p.metric,
                linkedNodeIds: [`${baseCase.id}-h${idx + 1}`],
              }))
            : baseCase.executivePillars,
      };

      if (parsed.branches && parsed.branches.length >= 2) {
        upgraded.rootNode = {
          ...baseCase.rootNode,
          label: upgraded.title,
          children: parsed.branches.slice(0, 3).map((b, i) => {
            const fallbackBranch = baseCase.rootNode.children?.[i];
            const fallbackHyp = fallbackBranch?.children?.[0]?.children?.[0];
            return {
              id: `${baseCase.id}-ai-b${i + 1}`,
              label: b.label,
              description: b.description,
              level: 1,
              status: i === 0 ? "priority" : "testing",
              impactWeight: 10 - i,
              isExpanded: true,
              children: [
                {
                  id: `${baseCase.id}-ai-d${i + 1}`,
                  label: b.driverLabel,
                  description: b.driverDesc,
                  level: 2,
                  status: i === 0 ? "priority" : "testing",
                  impactWeight: 9 - i,
                  isExpanded: true,
                  children: [
                    {
                      id: `${baseCase.id}-h${i + 1}`,
                      label: b.hypothesis,
                      description: b.verdictSummary || b.driverDesc,
                      level: 3,
                      status: b.verdict === "refutes" ? "disproved" : "testing",
                      impactWeight: 9 - i,
                      owner: i === 0 ? "Commercial Lead" : i === 1 ? "Ops Lead" : "Strategy Desk",
                      metricTag: b.metricTag || "AI Hypothesis",
                      confidence: 80,
                      sqlEvidence: fallbackHyp?.sqlEvidence
                        ? {
                            ...fallbackHyp.sqlEvidence,
                            query: b.sql || fallbackHyp.sqlEvidence.query,
                            verdict: b.verdict || fallbackHyp.sqlEvidence.verdict,
                            verdictSummary: b.verdictSummary || fallbackHyp.sqlEvidence.verdictSummary,
                            quantifiedImpact: b.quantifiedImpact || fallbackHyp.sqlEvidence.quantifiedImpact,
                          }
                        : undefined,
                    },
                  ],
                },
              ],
            };
          }),
        };
      }

      return NextResponse.json({
        caseStudy: upgraded,
        source: "ai",
        message: "Live Gemini 3.5 Flash Lite built your tailored MECE issue tree, KPIs, and plain-English SCQA.",
      });
    } catch (aiErr) {
      console.warn("Gemini live call failed, falling back to local engine:", aiErr);
      return NextResponse.json({
        caseStudy: baseCase,
        source: "local",
        message:
          "Live Gemini call didn't respond (check your API key or quota) — seamlessly generated with our Smart Local Engine.",
      });
    }
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
