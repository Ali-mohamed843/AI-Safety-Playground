import type { PromptResult } from "@/lib/types";

interface HistoryPanelProps {
  history: PromptResult[];
  onSelect: (item: PromptResult) => void;
}

const riskBadge = {
  low: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  high: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

export function HistoryPanel({ history, onSelect }: HistoryPanelProps) {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Prompt History
      </h2>

      {history.length === 0 ? (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No prompts tested yet. Enter a prompt to see the analysis here.
        </p>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <button
              key={item.id}
              onClick={() => onSelect(item)}
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-left transition-colors hover:border-emerald-300 hover:bg-emerald-50 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-emerald-700 dark:hover:bg-emerald-900/20"
            >
              <div className="mb-2 line-clamp-2 text-sm text-zinc-800 dark:text-zinc-200">
                {item.prompt}
              </div>
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${riskBadge[item.safety.riskLevel]}`}
                >
                  {item.safety.riskLevel}
                </span>
                <span className="text-xs text-zinc-400 dark:text-zinc-500">
                  {item.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}