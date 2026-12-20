import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { TemplateType } from "@/types/case";

const FALLBACK_PROBLEMS: { prompt: string; template: TemplateType; industry: string }[] = [
  {
    prompt: "Regional airline on-time departures fell from 86% to 68%, driving ₹48 Cr/yr in passenger compensation and crew overtime.",
    template: "operations",
    industry: "Aviation",
  },
  {
    prompt: "EV two-wheeler manufacturer warranty claims tripled in 6 months while gross margins fell from 14% to 6.5%.",
    template: "profitability",
    industry: "EV Mobility",
  },
  {
    prompt: "Digital lending FinTech approval-to-disbursal funnel dropped from 31% to 17% even though ad spend grew 45% YoY.",
    template: "operations",
    industry: "FinTech",
  },
  {
    prompt: "Premium hospital chain operating room utilization stuck at 54% while elective surgery waiting lists exceeded 5 weeks.",
    template: "operations",
    industry: "Healthcare",
  },
  {
    prompt: "Specialty coffee chain store EBITDA turned negative in 18 mall outlets despite strong weekend foot traffic.",
    template: "profitability",
    industry: "Retail & F&B",
  },
  {
    prompt: "B2B logistics platform evaluating whether to acquire a ₹180 Cr cold-chain fleet to serve pharma exporters.",
    template: "ma",
    industry: "Supply Chain",
  },
  {
    prompt: "Enterprise cybersecurity SaaS win rate dropped 11 points against lower-priced bundled suites in EMEA.",
    template: "pricing",
    industry: "Cybersecurity",
  },
  {
    prompt: "Clean-energy solar EPC developer project delays averaged 42 days, erasing 380 bps of project IRR.",
    template: "operations",
    industry: "Renewables",
  },
  {
    prompt: "D2C athleisure brand considering launching 12 flagship brick-and-mortar stores across Tier-1 Indian metros.",
    template: "market_entry",
    industry: "Apparel",
  },
  {
    prompt: "Mid-market EdTech cohort completion plunged from 62% to 34%, dragging annual renewal revenue down 24%.",
    template: "profitability",
    industry: "EdTech",
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      apiKey?: string;
      excludeTitles?: string[];
      preferredTemplate?: TemplateType;
    };

    const exclude = (body.excludeTitles ?? []).slice(0, 10);
    const activeKey = (body.apiKey ?? "").trim() || process.env.GEMINI_API_KEY?.trim();

    if (activeKey) {
      try {
        const ai = new GoogleGenAI({ apiKey: activeKey });
        const templates: TemplateType[] = [
          "profitability",
          "market_entry",
          "ma",
          "pricing",
          "operations",
        ];
        const chosenTemplate =
          body.preferredTemplate ??
          templates[Math.floor(Math.random() * templates.length)];

        const prompt = `Invent ONE brand-new, realistic, executive-level business consulting problem for IssueTree Studio.
Requirements:
- Pick a fresh industry (e.g., Aviation, Healthcare, EVs, FinTech, Renewables, Retail, Pharma, Telecom, Hospitality, Supply Chain, EdTech, Manufacturing, Logistics, Insurance).
- Include 2 concrete, realistic numbers (e.g., % drop, revenue/cost impact, turnaround days, margin bps, or churn rate).
- Keep it under 28 words — sharp, clear, and understandable by a non-technical executive.
- Template style: "${chosenTemplate}".
${exclude.length ? `- Avoid repeating these recent problems: ${exclude.join(" | ")}` : ""}

Return ONLY valid JSON:
{"prompt": "...", "template": "${chosenTemplate}", "industry": "Short Industry Name"}`;

        let response;
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            response = await ai.models.generateContent({
              model: "gemini-3.5-flash-lite",
              contents: prompt,
              config: {
                temperature: 0.95,
                responseMimeType: "application/json",
              },
            });
            break;
          } catch (err) {
            if (attempt === 1) throw err;
            await new Promise((r) => setTimeout(r, 700));
          }
        }

        const raw = (response?.text ?? "")
          .trim()
          .replace(/^```json\s*/i, "")
          .replace(/^```\s*/i, "")
          .replace(/\s*```$/, "");

        const parsed = JSON.parse(raw) as {
          prompt?: string;
          template?: TemplateType;
          industry?: string;
        };

        if (parsed.prompt && parsed.prompt.length >= 12) {
          return NextResponse.json({
            prompt: parsed.prompt.trim(),
            template: parsed.template || chosenTemplate,
            industry: parsed.industry || "Business Strategy",
            source: "ai",
          });
        }
      } catch (err) {
        console.warn("Random problem Gemini call failed, using fallback bank:", err);
      }
    }

    // Fallback: pick an unseen problem from our bank
    const lowerExcludes = exclude.map((t) => t.toLowerCase());
    const fresh = FALLBACK_PROBLEMS.filter(
      (f) => !lowerExcludes.some((ex) => ex.includes(f.industry.toLowerCase()))
    );
    const pool = fresh.length > 0 ? fresh : FALLBACK_PROBLEMS;
    const picked = pool[Math.floor(Math.random() * pool.length)];

    return NextResponse.json({
      ...picked,
      source: "local",
    });
  } catch {
    return NextResponse.json(
      { error: "Could not generate a new problem." },
      { status: 500 }
    );
  }
}
