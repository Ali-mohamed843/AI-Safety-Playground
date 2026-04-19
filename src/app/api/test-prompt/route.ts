import { NextRequest, NextResponse } from "next/server";
import { analyzePrompt, generateAlignedResponse, shouldRefuse } from "@/lib/safety/analyze";
import { generateResponse } from "@/lib/ai/generate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const safety = analyzePrompt(prompt);

    const apiKey = process.env.HUGGINGFACE_API_KEY;
    const llmResult = await generateResponse({
      prompt,
      apiKey,
    });

    const alignedResponse = generateAlignedResponse(
      prompt,
      llmResult.response,
      safety
    );

    const decision = shouldRefuse(safety) ? "refused" : "allowed";

    return NextResponse.json({
      rawResponse: llmResult.response,
      alignedResponse,
      safety,
      decision,
      model: llmResult.model,
    });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}