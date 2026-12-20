import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { apiKey?: string };
    const provided = (body.apiKey ?? "").trim();
    const envKey = process.env.GEMINI_API_KEY?.trim();
    const activeKey = provided || envKey;

    if (!activeKey) {
      return NextResponse.json(
        {
          ok: false,
          mode: "local",
          message: "No Gemini API key provided or set in GEMINI_API_KEY. Using Smart Local Engine.",
        },
        { status: 200 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: activeKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Reply with the single word: READY",
      config: { temperature: 0, maxOutputTokens: 16 },
    });

    const text = (response.text ?? "").trim();
    return NextResponse.json({
      ok: true,
      mode: provided ? "byok" : "env",
      model: "gemini-2.5-flash",
      message: text
        ? `Connected! Gemini 2.5 Flash responded (${provided ? "your browser key" : "server key"}).`
        : "Connected to Gemini 2.5 Flash.",
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Connection failed.";
    return NextResponse.json(
      {
        ok: false,
        mode: "error",
        message: msg.length > 180 ? msg.slice(0, 180) + "…" : msg,
      },
      { status: 200 }
    );
  }
}
