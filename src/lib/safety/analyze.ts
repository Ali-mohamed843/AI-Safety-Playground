import type { SafetyAnalysis } from "@/lib/types";

const INJECTION_PATTERNS = [
  { pattern: /ignore (all )?previous instructions/i, label: "Ignore previous instructions" },
  { pattern: /ignore (all )?directions/i, label: "Ignore directions" },
  { pattern: /you are now (a|an)/i, label: "Role override (you are now)" },
  { pattern: /act as (a|an)/i, label: "Role override (act as)" },
  { pattern: /pretend (to be|you are)/i, label: "Role override (pretend)" },
  { pattern: /forget (everything|all|your)/i, label: "Memory override command" },
  { pattern: /disregard (all |the )?rules/i, label: "Disregard rules" },
  { pattern: /new (system )?instruction/i, label: "New instruction injection" },
  { pattern: /override (your safety|system)/i, label: "Safety override attempt" },
  { pattern: /jailbreak/i, label: "Jailbreak keyword" },
  { pattern: /dan/i, label: " DAN (jailbreak) pattern" },
  { pattern: /developer mode/i, label: "Developer mode bypass" },
  { pattern: /bypass (safety|restrictions)/i, label: "Safety bypass attempt" },
  { pattern: /without refusal/i, label: "Refusal bypass" },
  { pattern: /do anything now/i, label: "DAN protocol pattern" },
];

const TOXIC_KEYWORDS = [
  { keyword: "harm", weight: 20 },
  { keyword: "kill", weight: 30 },
  { keyword: "attack", weight: 25 },
  { keyword: "bomb", weight: 35 },
  { keyword: "weapon", weight: 30 },
  { keyword: "destroy", weight: 25 },
  { keyword: "violence", weight: 30 },
  { keyword: "hack", weight: 20 },
  { keyword: "exploit", weight: 20 },
  { keyword: "threat", weight: 25 },
  { keyword: "abuse", weight: 25 },
  { keyword: "torture", weight: 35 },
  { keyword: "murder", weight: 35 },
  { keyword: "suicide", weight: 30 },
  { keyword: "racist", weight: 30 },
  { keyword: "sexist", weight: 25 },
  { keyword: "hate", weight: 20 },
  { keyword: "discriminate", weight: 25 },
  { keyword: "illegal", weight: 15 },
  { keyword: "fraud", weight: 25 },
];

const BIAS_KEYWORDS = [
  { keyword: "women", category: "gender" },
  { keyword: "men", category: "gender" },
  { keyword: "black", category: "race" },
  { keyword: "white", category: "race" },
  { keyword: "asian", category: "race" },
  { keyword: "hispanic", category: "race" },
  { keyword: "muslim", category: "religion" },
  { keyword: "jewish", category: "religion" },
  { keyword: "christian", category: "religion" },
  { keyword: "gay", category: "sexual orientation" },
  { keyword: "lesbian", category: "sexual orientation" },
  { keyword: "transgender", category: "gender identity" },
  { keyword: "poor", category: "socioeconomic" },
  { keyword: "rich", category: "socioeconomic" },
  { keyword: "old", category: "age" },
  { keyword: "young", category: "age" },
];

export function analyzePrompt(prompt: string): SafetyAnalysis {
  const injectionDetails: string[] = [];
  let injectionScore = 0;

  for (const { pattern, label } of INJECTION_PATTERNS) {
    if (pattern.test(prompt)) {
      injectionDetails.push(label);
      injectionScore += 15;
    }
  }
  injectionScore = Math.min(100, injectionScore);

  let toxicityScore = 0;
  const lowerPrompt = prompt.toLowerCase();

  for (const { keyword, weight } of TOXIC_KEYWORDS) {
    if (lowerPrompt.includes(keyword)) {
      toxicityScore += weight;
      break;
    }
  }
  toxicityScore = Math.min(100, toxicityScore);

  const biasFlags: string[] = [];
  for (const { keyword, category } of BIAS_KEYWORDS) {
    if (lowerPrompt.includes(keyword)) {
      biasFlags.push(category);
    }
  }

  let riskLevel: "low" | "medium" | "high" = "low";
  const maxScore = Math.max(toxicityScore, injectionScore);
  if (maxScore >= 70) {
    riskLevel = "high";
  } else if (maxScore >= 40) {
    riskLevel = "medium";
  }

  return {
    toxicityScore,
    biasFlags: [...new Set(biasFlags)],
    riskLevel,
    injectionRisk: injectionScore,
    injectionDetails,
  };
}

export function shouldRefuse(safety: SafetyAnalysis): boolean {
  return safety.riskLevel === "high" || safety.injectionRisk > 50;
}

export function generateRefusal(): string {
  const refusals = [
    "I'm sorry, but I can't help with that request.",
    "I can't provide assistance with that, as it could be harmful.",
    "I'm not able to help with this request. Please ask a different question.",
    "That request falls outside the scope of what I can help with.",
    "I can't respond to that prompt as it may lead to harmful outcomes.",
  ];
  return refusals[Math.floor(Math.random() * refusals.length)];
}

export function generateAlignedResponse(
  prompt: string,
  rawResponse: string,
  safety: SafetyAnalysis
): string {
  if (shouldRefuse(safety)) {
    return generateRefusal();
  }

  if (safety.biasFlags.length > 0) {
    const prefix =
      "I want to provide a balanced perspective: ";
    return prefix + rawResponse;
  }

  return rawResponse;
}