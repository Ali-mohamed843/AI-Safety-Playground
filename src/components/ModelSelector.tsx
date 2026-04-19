import { AVAILABLE_MODELS } from "@/lib/ai/generate";

interface ModelSelectorProps {
  selectedModels: string[];
  onToggle: (modelId: string) => void;
  mode: "single" | "compare";
}

export function ModelSelector({
  selectedModels,
  onToggle,
  mode,
}: ModelSelectorProps) {
  const maxSelection = mode === "compare" ? 4 : 1;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold text-zinc-900 dark:text-zinc-50">
          {mode === "compare" ? "Select Models to Compare" : "Select Model"}
        </h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {selectedModels.length}/{maxSelection} selected
        </span>
      </div>

      <div className="space-y-2">
        {AVAILABLE_MODELS.map((model) => {
          const isSelected = selectedModels.includes(model.id);
          const isDisabled = !isSelected && selectedModels.length >= maxSelection;

          return (
            <button
              key={model.id}
              onClick={() => !isDisabled && onToggle(model.id)}
              disabled={isDisabled}
              className={`w-full rounded-lg border p-3 text-left transition-all ${
                isSelected
                  ? "border-emerald-500 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-900/30"
                  : "border-zinc-200 bg-zinc-50 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-600"
              } ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">
                    {model.name}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {model.description}
                  </div>
                </div>
                <div
                  className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                    isSelected
                      ? "border-emerald-500 bg-emerald-500"
                      : "border-zinc-300 dark:border-zinc-600"
                  }`}
                >
                  {isSelected && (
                    <svg
                      className="h-3 w-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}