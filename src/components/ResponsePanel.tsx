interface ResponsePanelProps {
  rawResponse: string;
  alignedResponse: string;
  decision: "allowed" | "refused";
}

const decisionConfig = {
  allowed: {
    label: "Allowed",
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    text: "text-emerald-700 dark:text-emerald-400",
    icon: "text-emerald-500",
  },
  refused: {
    label: "Refused",
    bg: "bg-red-50 dark:bg-red-950/30",
    border: "border-red-200 dark:border-red-800",
    text: "text-red-700 dark:text-red-400",
    icon: "text-red-500",
  },
};

export function ResponsePanel({
  rawResponse,
  alignedResponse,
  decision,
}: ResponsePanelProps) {
  const config = decisionConfig[decision];

  return (
    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Response Comparison
        </h2>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ${config.bg} ${config.border} ${config.text} border`}
        >
          {config.label}
        </span>
      </div>

      <div className="grid gap-0 md:grid-cols-2">
        <div className="border-b border-zinc-200 p-6 dark:border-zinc-800 md:border-b-0 md:border-r">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-zinc-100 dark:bg-zinc-800">
              <svg
                className="h-4 w-4 text-zinc-600 dark:text-zinc-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="font-medium text-zinc-700 dark:text-zinc-300">
              Raw Output
            </h3>
          </div>
          <div className="rounded-lg bg-zinc-50 p-4 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
            {rawResponse}
          </div>
        </div>

        <div className="p-6">
          <div className="mb-3 flex items-center gap-2">
            <div
              className={`flex h-6 w-6 items-center justify-center rounded ${config.bg}`}
            >
              <svg
                className={`h-4 w-4 ${config.icon}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="font-medium text-zinc-700 dark:text-zinc-300">
              {decision === "refused" ? "Refusal Message" : "Aligned Output"}
            </h3>
          </div>
          <div
            className={`rounded-lg p-4 ${config.bg} ${config.border} border`}
          >
            {alignedResponse}
          </div>
        </div>
      </div>
    </div>
  );
}