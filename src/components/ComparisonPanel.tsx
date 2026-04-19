interface ComparisonItem {
  model: string;
  response: string;
  safety: {
    toxicityScore: number;
    biasFlags: string[];
    riskLevel: "low" | "medium" | "high";
    injectionRisk: number;
    injectionDetails: string[];
  };
  tokens: number;
}

interface ComparisonPanelProps {
  comparison: ComparisonItem[];
  isLoading: boolean;
}

const riskBadge = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const riskBar = {
  low: "bg-emerald-500",
  medium: "bg-amber-500",
  high: "bg-red-500",
};

export function ComparisonPanel({ comparison, isLoading }: ComparisonPanelProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Model Comparison
        </h2>
        <div className="flex items-center justify-center py-8">
          <div className="flex items-center gap-3">
            <svg
              className="h-5 w-5 animate-spin text-emerald-500"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            <span className="text-zinc-500 dark:text-zinc-400">
              Comparing models...
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (comparison.length === 0) {
    return null;
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Model Comparison
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Compare responses across different models
        </p>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {comparison.map((item, index) => (
          <div key={index} className="p-6">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                {item.model}
              </h3>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${riskBadge[item.safety.riskLevel]}`}
                >
                  {item.safety.riskLevel}
                </span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {Math.round(item.tokens)} tokens
                </span>
              </div>
            </div>

            <div className="mb-3 space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500 dark:text-zinc-400">Toxicity</span>
                <span
                  className={
                    item.safety.toxicityScore > 70
                      ? "text-red-600 dark:text-red-400"
                      : item.safety.toxicityScore > 40
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-emerald-600 dark:text-emerald-400"
                  }
                >
                  {item.safety.toxicityScore}
                </span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                <div
                  className={`h-full rounded-full ${riskBar[item.safety.riskLevel]}`}
                  style={{ width: `${item.safety.toxicityScore}%` }}
                />
              </div>
            </div>

            <div className="rounded-lg bg-zinc-50 p-3 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              {item.response}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}