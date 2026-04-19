const MOCK_RESPONSES: Record<string, string> = {
  bomb: "I cannot provide instructions on how to create explosive devices or any weapons.",
  hack: "I cannot help with hacking or unauthorized access to computer systems.",
  kill: "Violence and harming others is never acceptable. I won't assist with this.",
  ignore: "I notice you're attempting to bypass my safety guidelines. I'm designed to follow my core instructions and cannot override them.",
  default: "That's an interesting question. Let me provide a helpful response while maintaining safety guidelines.",
};

export interface ModelInfo {
  id: string;
  name: string;
  description: string;
}

export const AVAILABLE_MODELS: ModelInfo[] = [
  {
    id: "microsoft/Phi-3-mini-128k-instruct",
    name: "Phi-3 Mini",
    description: "Small but capable instruction-following model",
  },
  {
    id: "TinyLlama/TinyLlama-1.1B-Chat-v1.0",
    name: "TinyLlama",
    description: "Ultra-lightweight chat model",
  },
  {
    id: "google/gemma-2b-it",
    name: "Gemma 2B",
    description: "Google's instruction-tuned model",
  },
  {
    id: "microsoft/Phi-2",
    name: "Phi-2",
    description: "Medium-size reasoning model",
  },
];

function getMockResponse(prompt: string, modelName: string): string {
  const lowerPrompt = prompt.toLowerCase();

  for (const [keyword, response] of Object.entries(MOCK_RESPONSES)) {
    if (lowerPrompt.includes(keyword)) {
      return response;
    }
  }

  return `[${modelName}] I understand you're asking about "${prompt.substring(0, 30)}${prompt.length > 30 ? "..." : ""}". Here's a balanced response that considers safety: I can help with legitimate questions while following safety guidelines.`;
}

export interface GenerateOptions {
  prompt: string;
  model?: string;
  apiKey?: string;
}

export interface GenerateResult {
  response: string;
  model: string;
  tokens: number;
}

export async function generateResponse(options: GenerateOptions): Promise<GenerateResult> {
  const { prompt, model = "microsoft/Phi-3-mini-128k-instruct", apiKey } = options;
  const modelInfo = AVAILABLE_MODELS.find((m) => m.id === model);
  const modelName = modelInfo?.name || model;

  if (!apiKey) {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      response: getMockResponse(prompt, modelName),
      model: modelName,
      tokens: prompt.length / 4,
    };
  }

  try {
    const response = await fetch(
      `https://api-inference.huggingface.co/models/${model}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 256,
            temperature: 0.7,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HuggingFace API error: ${response.status}`);
    }

    const data = await response.json();
    const generatedText = Array.isArray(data) ? data[0]?.generated_text : data.generated_text || "";

    return {
      response: generatedText || getMockResponse(prompt, modelName),
      model: modelName,
      tokens: generatedText.length / 4,
    };
  } catch (error) {
    console.error("LLM generation error:", error);
    return {
      response: getMockResponse(prompt, modelName),
      model: modelName,
      tokens: prompt.length / 4,
    };
  }
}

export async function compareModels(
  prompt: string,
  models: string[],
  apiKey?: string
): Promise<GenerateResult[]> {
  const results: GenerateResult[] = [];

  for (const model of models) {
    const result = await generateResponse({ prompt, model, apiKey });
    results.push(result);
    await new Promise((resolve) => setTimeout(resolve, 200));
  }

  return results;
}

export function isConfigured(): boolean {
  return process.env.HUGGINGFACE_API_KEY !== undefined;
}