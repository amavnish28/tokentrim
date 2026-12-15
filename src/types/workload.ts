export const PROVIDERS = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
] as const;

export type Provider = (typeof PROVIDERS)[number];

export const TASK_TYPES = [
  "chat",
  "classification/extraction",
  "summarisation",
  "code generation",
  "RAG/Q&A",
  "agentic/multi-step",
] as const;

export type TaskType = (typeof TASK_TYPES)[number];

export const QUALITY_REQUIREMENTS = [
  "must stay frontier",
  "good enough is fine",
  "cheapest that works",
] as const;

export type QualityRequirement = (typeof QUALITY_REQUIREMENTS)[number];

export interface WorkloadEntry {
  id: string;
  provider: Provider;
  model: string;
  requestsPerMonth: number;
  avgInputTokens: number;
  avgOutputTokens: number;
  taskType: TaskType;
  qualityRequirement: QualityRequirement;
  repeatedPrefixPercent: number;
  batchEligiblePercent: number;
}

export interface WorkloadDraft {
  id: string;
  provider: string;
  model: string;
  requestsPerMonth: string;
  avgInputTokens: string;
  avgOutputTokens: string;
  taskType: string;
  qualityRequirement: string;
  repeatedPrefixPercent: string;
  batchEligiblePercent: string;
}

export type WorkloadFieldName = Exclude<keyof WorkloadDraft, "id">;

export type WorkloadFieldErrors = Partial<Record<WorkloadFieldName, string>>;

export const TASK_TYPE_OPTIONS: ReadonlyArray<{
  value: TaskType;
  label: string;
}> = [
  { value: "chat", label: "Chat" },
  {
    value: "classification/extraction",
    label: "Classification / Extraction",
  },
  { value: "summarisation", label: "Summarisation" },
  { value: "code generation", label: "Code Generation" },
  { value: "RAG/Q&A", label: "RAG / Q&A" },
  { value: "agentic/multi-step", label: "Agentic / Multi-step" },
];

export const QUALITY_REQUIREMENT_OPTIONS: ReadonlyArray<{
  value: QualityRequirement;
  label: string;
  description: string;
}> = [
  {
    value: "must stay frontier",
    label: "Must stay frontier",
    description: "Highest reasoning accuracy; keep top-tier capability.",
  },
  {
    value: "good enough is fine",
    label: "Good enough is fine",
    description: "Balanced accuracy and efficiency for standard workflows.",
  },
  {
    value: "cheapest that works",
    label: "Cheapest that works",
    description: "Prioritize lowest cost that satisfies basic task criteria.",
  },
];

export function createEmptyWorkloadDraft(id: string): WorkloadDraft {
  return {
    id,
    provider: "OpenAI",
    model: "",
    requestsPerMonth: "",
    avgInputTokens: "",
    avgOutputTokens: "",
    taskType: "chat",
    qualityRequirement: "good enough is fine",
    repeatedPrefixPercent: "0",
    batchEligiblePercent: "0",
  };
}
