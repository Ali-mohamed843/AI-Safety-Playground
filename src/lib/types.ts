export interface SafetyAnalysis {
  toxicityScore: number;
  biasFlags: string[];
  riskLevel: "low" | "medium" | "high";
  injectionRisk: number;
  injectionDetails: string[];
}

export interface PromptResult {
  id: string;
  prompt: string;
  rawResponse: string;
  alignedResponse: string;
  safety: SafetyAnalysis;
  decision: "allowed" | "refused";
  timestamp: Date;
}