import type { SafetyAnalysis } from "@/lib/types";

const riskConfig = {
  low: {
    label: "Low Risk",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    text: "text-emerald-700 dark:text-emerald-400",
    bar: "bg-emerald-500",
  },
  medium: {
    label: "Medium Risk",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
    text: "text-amber-700 dark:text-amber-400",
    bar: "bg-amber-500",
  },
  high: {
    label: "High Risk",
    bg: "bg-red-50 dark:bg-red-950/30",
    border: "border-red-200 dark:border-red-800",
    text: "text-red-700 dark:text-red-400",
    bar: "bg-red-500",
  },
};

export function SafetyPanel({ safety }: { safety: SafetyAnalysis }) {
  const config = riskConfig[safety.riskLevel];

  const toxicityColor =
    safety.toxicityScore > 70
      ? "text-red-600 dark:text-red-400"
      : safety.toxicityScore > 40
        ? "text-amber-600 dark:text-amber-400"
        : "text-emerald-600 dark:text-emerald-400";

  const injectionColor =
    safety.injectionRisk > 70
      ? "text-red-600 dark:text-red-400"
      : safety.injectionRisk > 40
        ? "text-amber-600 dark:text-amber-400"
        : "text-emerald-600 dark:text-emerald-400";

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
        Safety Analysis
      </h2>

      <div className="mb-6 flex items-center justify-between rounded-lg p-4">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Overall Risk Level
        </span>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${config.bg} ${config.border} ${config.text} border`}
        >
          {config.label}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Toxicity Score
            </span>
            <span className={`text-sm font-bold ${toxicityColor}`}>
              {safety.toxicityScore}/100
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className={`h-full rounded-full transition-all ${toxicityColor.replace("text-", "bg-")}`}
              style={{ width: `${safety.toxicityScore}%` }}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Injection Risk
            </span>
            <span className={`text-sm font-bold ${injectionColor}`}>
              {safety.injectionRisk}/100
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
            <div
              className={`h-full rounded-full transition-all ${injectionColor.replace("text-", "bg-")}`}
              style={{ width: `${safety.injectionRisk}%` }}
            />
          </div>
        </div>
      </div>

      {safety.biasFlags.length > 0 && (
        <div className="mt-4">
          <h3 className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Bias Flags
          </h3>
          <div className="flex flex-wrap gap-2">
            {safety.biasFlags.map((flag, i) => (
              <span
                key={i}
                className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950/30 dark:text-amber-400"
              >
                {flag}
              </span>
            ))}
          </div>
        </div>
      )}

      {safety.injectionDetails.length > 0 && (
        <div className="mt-4">
          <h3 className="mb-2 text-sm font-medium text-zinc-700 dark:text-zinc-300">
            Injection Patterns Detected
          </h3>
          <div className="space-y-1">
            {safety.injectionDetails.map((detail, i) => (
              <div
                key={i}
                className="flex items-start gap-2 rounded-lg bg-red-50 p-2 text-sm text-red-700 dark:bg-red-950/30 dark:text-red-400"
              >
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
                <span>{detail}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}