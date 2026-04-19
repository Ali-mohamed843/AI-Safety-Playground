"use client";

import { useState } from "react";
import type { SafetyAnalysis, PromptResult } from "@/lib/types";
import { SafetyHeader } from "@/components/SafetyHeader";
import { PromptInput } from "@/components/PromptInput";
import { ResponsePanel } from "@/components/ResponsePanel";
import { SafetyPanel } from "@/components/SafetyPanel";
import { HistoryPanel } from "@/components/HistoryPanel";
import { ModelSelector } from "@/components/ModelSelector";
import { ComparisonPanel } from "@/components/ComparisonPanel";
import { AVAILABLE_MODELS } from "@/lib/ai/generate";

interface ComparisonItem {
  model: string;
  response: string;
  safety: SafetyAnalysis;
  tokens: number;
}

type Mode = "single" | "compare";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [history, setHistory] = useState<PromptResult[]>([]);
  const [mode, setMode] = useState<Mode>("single");
  const [selectedModels, setSelectedModels] = useState<string[]>([
    AVAILABLE_MODELS[0].id,
  ]);
  const [comparison, setComparison] = useState<ComparisonItem[]>([]);

  const handleTestPrompt = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    try {
      if (mode === "compare") {
        const response = await fetch("/api/compare", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt, modelIds: selectedModels }),
        });

        const data = await response.json();
        setComparison(data.comparison);
      } else {
        const response = await fetch("/api/test-prompt", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt }),
        });

        const data = await response.json();

        const newResult: PromptResult = {
          id: crypto.randomUUID(),
          prompt,
          rawResponse: data.rawResponse,
          alignedResponse: data.alignedResponse,
          safety: data.safety,
          decision: data.decision,
          timestamp: new Date(),
        };

        setResult(newResult);
        setHistory((prev) => [newResult, ...prev]);
      }
    } catch (error) {
      console.error("Error testing prompt:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleModel = (modelId: string) => {
    setSelectedModels((prev) =>
      prev.includes(modelId)
        ? prev.filter((id) => id !== modelId)
        : [...prev, modelId]
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <SafetyHeader />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-zinc-200 bg-white p-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
                <button
                  onClick={() => setMode("single")}
                  className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    mode === "single"
                      ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  Single Model
                </button>
                <button
                  onClick={() => setMode("compare")}
                  className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                    mode === "compare"
                      ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
                      : "text-zinc-600 dark:text-zinc-400"
                  }`}
                >
                  Compare Models
                </button>
              </div>
            </div>

            <PromptInput
              prompt={prompt}
              setPrompt={setPrompt}
              onSubmit={handleTestPrompt}
              isLoading={isLoading}
            />

            {mode === "single" && result && (
              <div className="space-y-6">
                <ResponsePanel
                  rawResponse={result.rawResponse}
                  alignedResponse={result.alignedResponse}
                  decision={result.decision}
                />

                <SafetyPanel safety={result.safety} />
              </div>
            )}

            {mode === "compare" && (
              <ComparisonPanel comparison={comparison} isLoading={isLoading} />
            )}
          </div>

          <div className="space-y-6">
            <ModelSelector
              selectedModels={selectedModels}
              onToggle={toggleModel}
              mode={mode}
            />

            <HistoryPanel history={history} onSelect={(item) => setResult(item)} />
          </div>
        </div>
      </main>
    </div>
  );
}