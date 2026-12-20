import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

interface CopilotRequest {
  question?: string;
  apiKey?: string;
  context?: {
    caseTitle?: string;
    headline?: string;
    scqaAnswer?: string;
    activeStep?: number;
    selectedHypothesis?: string;
    sqlSummary?: string;
    sqlQuery?: string;
  };
}

function buildSmartLocalReply(question: string, ctx: CopilotRequest["context"]): string {
  const q = question.toLowerCase();
  const title = ctx?.caseTitle ?? "this case";
  const answer =
    ctx?.scqaAnswer ??
    "Focus on the highest-impact controllable driver first, verify with data, and sequence quick wins ahead of heavy CapEx.";

  if (q.includes("pitch") || q.includes("30") || q.includes("ceo") || q.includes("elevator")) {
    return `**30-Second Executive Pitch — ${title}**\n\n• **The Problem:** ${ctx?.headline ?? "Performance drifted sharply from plan."}\n• **The Real Cause:** ${answer}\n• **The Ask:** Prioritize the top quick-win branch first so we show measurable progress inside 30 days—before committing to large budget or headcount changes.\n\n_Tip: Add a free Gemini API key in Settings to tailor this live to your exact wording._`;
  }

  if (q.includes("simple") || q.includes("plain") || q.includes("eli5") || q.includes("non-technical") || q.includes("explain")) {
    if (ctx?.selectedHypothesis || ctx?.sqlSummary) {
      return `**In Plain English:**\n\nWe asked whether **“${ctx.selectedHypothesis ?? "this suspected issue"}”** is really causing the problem.\n\n**What the data showed:** ${ctx.sqlSummary ?? "The numbers show a clear gap concentrated in just a couple of areas rather than across the whole business."}\n\n**Why it matters:** Instead of fixing everything at once, leadership can target just those specific leak points first for the fastest payback.`;
    }
    return `**In Plain English — ${title}**\n\nThink of this workbench like a medical checkup:\n1. **SCQA** names the symptom clearly.\n2. **Issue Tree** lists every possible cause without overlap.\n3. **Data Check** proves which cause is actually guilty (and rules out false alarms).\n4. **Financial Sim** estimates how much money we recover.\n5. **Memo** turns it into a simple 90-day plan.\n\nBottom line: ${answer}`;
  }

  if (q.includes("risk") || q.includes("challenge") || q.includes("pushback") || q.includes("blind")) {
    return `**Partner Challenge — Stress-Test Your Thinking**\n\n1. **What could prove you wrong?** Check whether external market forces or competitor pricing moves explain part of the gap.\n2. **Execution risk:** Quick wins often hit resistance from frontline incentives—make sure sales/ops KPIs reward net margin or quality, not raw volume.\n3. **Data caveat:** Verify sample bias before presenting a single number to the board (are recent months skewed by seasonality?).`;
  }

  if (q.includes("sql") || q.includes("query") || q.includes("data")) {
    return `**How to Strengthen the Data Check**\n\n• Segment by **quartile or cohort** rather than averages—averages hide where the real leakage lives.\n• Compare **last 4 quarters vs. prior year** to control for seasonality.\n• Add a **control group** (e.g., top-performing region or hub) to show the target is realistic internally.`;
  }

  return `**Partner Perspective on ${title}**\n\n${answer}\n\n**Recommended next move:** Focus on testing your highest-impact hypothesis in Step 3, drag the sliders in Step 4 to show a conservative vs. upside range, and open Step 5 to share a clean 1-page summary.\n\n_Connect a Gemini API key in Settings for live, conversational AI coaching._`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CopilotRequest;
    const question = (body.question ?? "").trim();
    if (!question) {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }

    const activeKey = (body.apiKey ?? "").trim() || process.env.GEMINI_API_KEY?.trim();
    if (!activeKey) {
      return NextResponse.json({
        reply: buildSmartLocalReply(question, body.context),
        source: "local",
      });
    }

    try {
      const ai = new GoogleGenAI({ apiKey: activeKey });
      const ctx = body.context ?? {};
      const prompt = `You are a friendly, sharp management consulting Partner and data storyteller inside IssueTree Studio.
Write clearly so even a non-technical executive immediately understands you.
Use short bullet points, bold lead-ins, and concrete numbers when provided. Keep replies under 170 words.

Context:
- Case: ${ctx.caseTitle ?? "Custom business case"}
- Headline: ${ctx.headline ?? "N/A"}
- Day-1 Answer: ${ctx.scqaAnswer ?? "N/A"}
- Active Step: ${ctx.activeStep ?? 1}
${ctx.selectedHypothesis ? `- Hypothesis: ${ctx.selectedHypothesis}` : ""}
${ctx.sqlSummary ? `- Data Evidence: ${ctx.sqlSummary}` : ""}
${ctx.sqlQuery ? `- SQL:\n${ctx.sqlQuery.slice(0, 600)}` : ""}

User asks: ${question}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: { temperature: 0.45, maxOutputTokens: 380 },
      });

      const reply = (response.text ?? "").trim();
      if (!reply) {
        return NextResponse.json({
          reply: buildSmartLocalReply(question, body.context),
          source: "local",
        });
      }

      return NextResponse.json({ reply, source: "ai" });
    } catch {
      return NextResponse.json({
        reply: buildSmartLocalReply(question, body.context),
        source: "local",
      });
    }
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
