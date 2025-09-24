import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { prompt, apiKey } = await req.json();

    if (!prompt || !apiKey) {
      return NextResponse.json(
        { error: "Prompt and API key are required" },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Use a string directly for generating content
    const result = await model.generateContent(
      `Generate only Mermaid diagram syntax for: "${prompt}"`
    );

    let diagram = result.response.text?.() || "";

    // Remove backticks and any leading/trailing whitespace
    diagram = diagram.replace(/```(mermaid)?/g, "").trim();

    return NextResponse.json({ diagram });
  } catch (err: unknown) {
    console.error("Gemini API Error:", err);

    // Narrow the error type safely
    const message =
      err instanceof Error ? err.message : "Failed to generate diagram";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
