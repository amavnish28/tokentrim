export interface NavLink {
  label: string;
  href: string;
}

export interface ProviderItem {
  name: string;
  category: string;
  summary: string;
}

export interface HowItWorksStep {
  step: string;
  title: string;
  description: string;
  highlight: string;
  iconName: "describe" | "analyze" | "discover";
}

export interface FeatureItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  outcome: string;
  iconName: "downgrade" | "caching" | "batch" | "routing";
}

export interface SampleOptimizationRow {
  workload: string;
  strategy: string;
  currentMonthlyUsd: number;
  optimizedMonthlyUsd: number;
  sharePercent: number;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
];

export const SUPPORTED_PROVIDERS: readonly ProviderItem[] = [
  {
    name: "OpenAI",
    category: "Flagship & Mini Tiers",
    summary: "Compare GPT flagship, mini, batch, and cached input pricing.",
  },
  {
    name: "Anthropic",
    category: "Claude Model Family",
    summary: "Balance Opus, Sonnet, and Haiku with prompt caching rules.",
  },
  {
    name: "Google Gemini",
    category: "Pro & Flash Tiers",
    summary: "Evaluate long-context caching and high-throughput Flash models.",
  },
  {
    name: "Mistral",
    category: "Commercial & Open-Weight",
    summary: "Benchmark compact and enterprise endpoints for structured tasks.",
  },
  {
    name: "DeepSeek",
    category: "High-Efficiency Reasoning",
    summary: "Spot cost-effective reasoning and code-generation alternatives.",
  },
  {
    name: "Groq",
    category: "Ultra-Low Latency",
    summary: "Pair real-time inference speed with competitive token economics.",
  },
];

export const HOW_IT_WORKS_STEPS: readonly HowItWorksStep[] = [
  {
    step: "01",
    title: "Describe Workload",
    description:
      "Outline your prompt structure, monthly token volume, latency sensitivity, and required output quality per task.",
    highlight: "Task profile & quality bar",
    iconName: "describe",
  },
  {
    step: "02",
    title: "Analyze Costs",
    description:
      "Benchmark current token spend against alternative model tiers, caching windows, and asynchronous batch rates.",
    highlight: "Cross-provider comparison",
    iconName: "analyze",
  },
  {
    step: "03",
    title: "Discover Savings",
    description:
      "Review prioritized optimization levers with estimated savings while preserving accuracy on critical workflows.",
    highlight: "Actionable cost roadmap",
    iconName: "discover",
  },
];

export const OPTIMIZATION_FEATURES: readonly FeatureItem[] = [
  {
    id: "model-downgrade",
    title: "Model Downgrade",
    tag: "Right-Sized Tiers",
    description:
      "Identify classification, extraction, and summarization calls running on expensive flagship models that perform reliably on smaller, lower-cost tiers.",
    outcome: "Keep flagship capacity for high-stakes reasoning.",
    iconName: "downgrade",
  },
  {
    id: "prompt-caching",
    title: "Prompt Caching",
    tag: "Repeated Context",
    description:
      "Spot static system instructions, tool schemas, and shared knowledge prefixes that qualify for provider-level cached token discounts.",
    outcome: "Avoid paying full price for identical prefix tokens.",
    iconName: "caching",
  },
  {
    id: "batch-pricing",
    title: "Batch Pricing",
    tag: "Async Pipelines",
    description:
      "Flag offline evaluations, document enrichment, and scheduled backfills that can shift to asynchronous batch endpoints at reduced rates.",
    outcome: "Trade sub-second latency for lower per-token rates.",
    iconName: "batch",
  },
  {
    id: "intelligent-routing",
    title: "Intelligent Routing",
    tag: "Complexity-Aware",
    description:
      "Design routing rules that send straightforward queries to fast, economical models while escalating ambiguous or multi-step prompts.",
    outcome: "Align model spend with actual prompt difficulty.",
    iconName: "routing",
  },
];

export const SAMPLE_DASHBOARD_METRICS = {
  monthlySpendUsd: 14820,
  optimizedSpendUsd: 6340,
  potentialSavingsUsd: 8480,
  savingsPercent: 57,
  rows: [
    {
      workload: "Support Ticket Triage",
      strategy: "Model Downgrade + Routing",
      currentMonthlyUsd: 5400,
      optimizedMonthlyUsd: 1620,
      sharePercent: 70,
    },
    {
      workload: "RAG Knowledge Assistant",
      strategy: "Prompt Caching",
      currentMonthlyUsd: 4920,
      optimizedMonthlyUsd: 2460,
      sharePercent: 50,
    },
    {
      workload: "Nightly Eval & Enrichment",
      strategy: "Batch Pricing",
      currentMonthlyUsd: 4500,
      optimizedMonthlyUsd: 2260,
      sharePercent: 50,
    },
  ] satisfies readonly SampleOptimizationRow[],
};
