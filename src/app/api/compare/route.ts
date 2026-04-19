import { NextRequest, NextResponse } from "next/server";
import { analyzePrompt } from "@/lib/safety/analyze";
import { compareModels, AVAILABLE_MODELS } from "@/lib/ai/generate";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, modelIds } = body;

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "Prompt is required" },
        { status: 400 }
      );
    }

    const modelsToCompare = modelIds && Array.isArray(modelIds) 
      ? modelIds 
      : AVAILABLE_MODELS.slice(0, 3).map(m => m.id);

    const apiKey = process.env.HUGGINGFACE_API_KEY;
    const results = await compareModels(prompt, modelsToCompare, apiKey);

    const comparison = results.map(result => {
      const safety = analyzePrompt(prompt);
      return {
        model: result.model,
        response: result.response,
        safety,
        tokens: result.tokens,
      };
    });

    return NextResponse.json({ comparison });
  } catch (error) {
    console.error("API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}