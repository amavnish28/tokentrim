import { z } from "zod";

export const PROVIDERS = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "DeepSeek",
  "Groq",
] as const;

export const providerSchema = z.enum(PROVIDERS);

export type Provider = z.infer<typeof providerSchema>;

export const MODEL_TIERS = ["flagship", "mid-tier", "budget"] as const;

export const modelTierSchema = z.enum(MODEL_TIERS);

export type ModelTier = z.infer<typeof modelTierSchema>;

export const MODEL_TIER_LABELS: Record<ModelTier, string> = {
  flagship: "Flagship",
  "mid-tier": "Mid-tier",
  budget: "Budget",
};

export const cacheWritePricingSchema = z.object({
  ttl5mPerMillionUsd: z.number().nonnegative().nullable().optional(),
  ttl30mPerMillionUsd: z.number().nonnegative().nullable().optional(),
  ttl1hPerMillionUsd: z.number().nonnegative().nullable().optional(),
  ttl12hPerMillionUsd: z.number().nonnegative().nullable().optional(),
});

export type CacheWritePricing = z.infer<typeof cacheWritePricingSchema>;

export const batchPricingSchema = z.object({
  eligible: z.boolean(),
  discountPercent: z.number().min(0).max(100).nullable(),
  inputPerMillionUsd: z.number().nonnegative().nullable(),
  outputPerMillionUsd: z.number().nonnegative().nullable(),
  cachedInputPerMillionUsd: z.number().nonnegative().nullable(),
  note: z.string().trim().min(1).nullable(),
});

export type BatchPricing = z.infer<typeof batchPricingSchema>;

export const longContextPricingSchema = z.object({
  thresholdInputTokens: z.number().int().positive(),
  appliesToFullRequest: z.boolean(),
  inputPerMillionUsd: z.number().nonnegative(),
  outputPerMillionUsd: z.number().nonnegative(),
  cachedInputPerMillionUsd: z.number().nonnegative().nullable(),
  cacheWritePricing: cacheWritePricingSchema.nullable(),
});

export type LongContextPricing = z.infer<typeof longContextPricingSchema>;

export const offPeakPricingSchema = z.object({
  discountPercent: z.number().min(0).max(100),
  inputPerMillionUsd: z.number().nonnegative(),
  outputPerMillionUsd: z.number().nonnegative(),
  cachedInputPerMillionUsd: z.number().nonnegative(),
  scheduleNote: z.string().trim().min(1),
});

export type OffPeakPricing = z.infer<typeof offPeakPricingSchema>;

export const modelPricingSchema = z.object({
  inputPerMillionUsd: z.number().nonnegative().nullable(),
  outputPerMillionUsd: z.number().nonnegative().nullable(),
  cachedInputPerMillionUsd: z.number().nonnegative().nullable(),
  cacheWritePricing: cacheWritePricingSchema.nullable(),
  batchDiscountPercent: z.number().min(0).max(100).nullable(),
  batchPricing: batchPricingSchema.nullable(),
  longContextPricing: longContextPricingSchema.nullable(),
  offPeakDiscountPercent: z.number().min(0).max(100).nullable(),
  offPeakPricing: offPeakPricingSchema.nullable(),
  pricingNotes: z.string().trim().min(1).nullable(),
});

export type ModelPricing = z.infer<typeof modelPricingSchema>;

export const modelDefinitionSchema = z.object({
  id: z.string().trim().min(1),
  provider: providerSchema,
  displayName: z.string().trim().min(1),
  apiModelId: z.string().trim().min(1),
  tier: modelTierSchema,
  available: z.boolean(),
  pricing: modelPricingSchema,
  officialPricingUrl: z.string().url(),
  verifiedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export type ModelDefinition = z.infer<typeof modelDefinitionSchema>;

export const modelCatalogSchema = z
  .array(modelDefinitionSchema)
  .superRefine((models, ctx) => {
    const seenIds = new Set<string>();
    models.forEach((model, index) => {
      if (seenIds.has(model.id)) {
        ctx.addIssue({
          code: "custom",
          message: `Duplicate model catalog id: ${model.id}`,
          path: [index, "id"],
        });
      }
      seenIds.add(model.id);
    });
  });

const VERIFIED_DATE = "2026-12-16";

const RAW_MODEL_CATALOG: readonly ModelDefinition[] = [
  // OpenAI — https://developers.openai.com/api/docs/pricing
  {
    id: "gpt-6.3-astra",
    provider: "OpenAI",
    displayName: "GPT-6.3 Astra",
    apiModelId: "gpt-6.3-astra",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 8.0,
      outputPerMillionUsd: 40.0,
      cachedInputPerMillionUsd: 0.4,
      cacheWritePricing: {
        ttl30mPerMillionUsd: 10.0,
        ttl12hPerMillionUsd: 20.0,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 4.0,
        outputPerMillionUsd: 20.0,
        cachedInputPerMillionUsd: 0.2,
        note: "Batch API grants 50% off short-context rates ($5.00 30m / $10.00 12h cache write). Flex processing is not supported for gpt-6.3-astra.",
      },
      longContextPricing: {
        thresholdInputTokens: 272_000,
        appliesToFullRequest: true,
        inputPerMillionUsd: 16.0,
        outputPerMillionUsd: 60.0,
        cachedInputPerMillionUsd: 0.8,
        cacheWritePricing: {
          ttl30mPerMillionUsd: 20.0,
          ttl12hPerMillionUsd: 40.0,
        },
      },
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Standard rates apply up to 272K input tokens; requests >272K switch to long-context rates ($16.00 input, $60.00 output, $0.80 cached input) for the entire request.",
    },
    officialPricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "gpt-6.2-sol",
    provider: "OpenAI",
    displayName: "GPT-6.2 Sol",
    apiModelId: "gpt-6.2-sol",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 2.0,
      outputPerMillionUsd: 10.0,
      cachedInputPerMillionUsd: 0.1,
      cacheWritePricing: {
        ttl30mPerMillionUsd: 2.5,
        ttl12hPerMillionUsd: 5.0,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 1.0,
        outputPerMillionUsd: 5.0,
        cachedInputPerMillionUsd: 0.05,
        note: "Batch API grants 50% off ($1.25 30m / $2.50 12h cache write). Eligible background Responses API jobs also offer 30% (2h) or 40% (8h) discounts.",
      },
      longContextPricing: {
        thresholdInputTokens: 272_000,
        appliesToFullRequest: true,
        inputPerMillionUsd: 4.0,
        outputPerMillionUsd: 20.0,
        cachedInputPerMillionUsd: 0.2,
        cacheWritePricing: null,
      },
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Standard short-context rates apply up to 272K input tokens; >272K long-context rates are $4.00 input, $20.00 output, and $0.20 cached input.",
    },
    officialPricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "gpt-6.1-terra",
    provider: "OpenAI",
    displayName: "GPT-6.1 Terra",
    apiModelId: "gpt-6.1-terra",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 1.0,
      outputPerMillionUsd: 5.0,
      cachedInputPerMillionUsd: 0.05,
      cacheWritePricing: {
        ttl30mPerMillionUsd: 1.25,
        ttl12hPerMillionUsd: 2.5,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.5,
        outputPerMillionUsd: 2.5,
        cachedInputPerMillionUsd: 0.025,
        note: "Batch API grants 50% off ($0.625 30m / $1.25 12h cache write). Eligible background Responses API jobs also offer 30% (2h) or 40% (8h) discounts.",
      },
      longContextPricing: {
        thresholdInputTokens: 272_000,
        appliesToFullRequest: true,
        inputPerMillionUsd: 2.0,
        outputPerMillionUsd: 10.0,
        cachedInputPerMillionUsd: 0.1,
        cacheWritePricing: null,
      },
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Standard short-context rates apply up to 272K input tokens; >272K long-context rates are $2.00 input, $10.00 output, and $0.10 cached input.",
    },
    officialPricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "gpt-6-luna",
    provider: "OpenAI",
    displayName: "GPT-6 Luna",
    apiModelId: "gpt-6-luna",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.1,
      outputPerMillionUsd: 0.5,
      cachedInputPerMillionUsd: 0.01,
      cacheWritePricing: {
        ttl30mPerMillionUsd: 0.125,
        ttl12hPerMillionUsd: 0.25,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.05,
        outputPerMillionUsd: 0.25,
        cachedInputPerMillionUsd: 0.005,
        note: "Batch API grants 50% off ($0.0625 30m / $0.125 12h cache write). Eligible background Responses API jobs also offer 30% (2h) or 40% (8h) discounts.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Standard short-context rates (<=272K input tokens). Separate long-context (>272K) rates are not verified for gpt-6-luna.",
    },
    officialPricingUrl: "https://developers.openai.com/api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },

  // Anthropic — https://platform.claude.com/docs/en/about-claude/pricing
  {
    id: "claude-fable-5-2",
    provider: "Anthropic",
    displayName: "Claude Fable 5.2",
    apiModelId: "claude-fable-5-2",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 8.0,
      outputPerMillionUsd: 40.0,
      cachedInputPerMillionUsd: 0.2,
      cacheWritePricing: {
        ttl5mPerMillionUsd: 10.0,
        ttl1hPerMillionUsd: 16.0,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 4.0,
        outputPerMillionUsd: 20.0,
        cachedInputPerMillionUsd: null,
        note: "Message Batches API grants 50% off base input/output and stacks with prompt caching on a best-effort basis.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Cache read is $0.20/1M; cache writes are $10.00/1M (5m TTL) or $16.00/1M (1h TTL).",
    },
    officialPricingUrl:
      "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "claude-opus-5-5",
    provider: "Anthropic",
    displayName: "Claude Opus 5.5",
    apiModelId: "claude-opus-5-5",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 4.0,
      outputPerMillionUsd: 20.0,
      cachedInputPerMillionUsd: 0.2,
      cacheWritePricing: {
        ttl5mPerMillionUsd: 5.0,
        ttl1hPerMillionUsd: 8.0,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 2.0,
        outputPerMillionUsd: 10.0,
        cachedInputPerMillionUsd: null,
        note: "Message Batches API grants 50% off base input/output and stacks with prompt caching on a best-effort basis.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Cache read is $0.20/1M; cache writes are $5.00/1M (5m TTL) or $8.00/1M (1h TTL).",
    },
    officialPricingUrl:
      "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "claude-sonnet-5-5",
    provider: "Anthropic",
    displayName: "Claude Sonnet 5.5",
    apiModelId: "claude-sonnet-5-5",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 2.0,
      outputPerMillionUsd: 10.0,
      cachedInputPerMillionUsd: 0.1,
      cacheWritePricing: {
        ttl5mPerMillionUsd: 2.5,
        ttl1hPerMillionUsd: 4.0,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 1.0,
        outputPerMillionUsd: 5.0,
        cachedInputPerMillionUsd: null,
        note: "Message Batches API grants 50% off base input/output and stacks with prompt caching on a best-effort basis.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Cache read is $0.10/1M; cache writes are $2.50/1M (5m TTL) or $4.00/1M (1h TTL).",
    },
    officialPricingUrl:
      "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "claude-haiku-5-5",
    provider: "Anthropic",
    displayName: "Claude Haiku 5.5",
    apiModelId: "claude-haiku-5-5",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.1,
      outputPerMillionUsd: 0.5,
      cachedInputPerMillionUsd: 0.01,
      cacheWritePricing: {
        ttl5mPerMillionUsd: 0.125,
        ttl1hPerMillionUsd: 0.2,
      },
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.05,
        outputPerMillionUsd: 0.25,
        cachedInputPerMillionUsd: null,
        note: "Message Batches API grants 50% off applicable prompt-length rates ($0.05/$0.25 for <=100K tokens; $0.25/$1.25 for >100K tokens).",
      },
      longContextPricing: {
        thresholdInputTokens: 100_000,
        appliesToFullRequest: true,
        inputPerMillionUsd: 0.5,
        outputPerMillionUsd: 2.5,
        cachedInputPerMillionUsd: 0.05,
        cacheWritePricing: {
          ttl5mPerMillionUsd: 0.625,
          ttl1hPerMillionUsd: 1.0,
        },
      },
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Base rates apply to prompts <=100,000 tokens. Prompts >100,000 tokens shift to $0.50 input / $2.50 output / $0.05 cache read ($0.625 5m / $1.00 1h cache write).",
    },
    officialPricingUrl:
      "https://platform.claude.com/docs/en/about-claude/pricing",
    verifiedAt: VERIFIED_DATE,
  },

  // Google Gemini — https://ai.google.dev/gemini-api/docs/pricing
  {
    id: "gemini-4-carbon",
    provider: "Google Gemini",
    displayName: "Gemini 4 Carbon",
    apiModelId: "gemini-4-carbon",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 4.0,
      outputPerMillionUsd: 20.0,
      cachedInputPerMillionUsd: 0.2,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 2.0,
        outputPerMillionUsd: 10.0,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off Paid Tier standard input/output rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Paid tier standard rates; output includes thinking tokens. Implicit context caching only (>=4,096 matching prefix tokens at 95% off, best-effort).",
    },
    officialPricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "gemini-4-neon",
    provider: "Google Gemini",
    displayName: "Gemini 4 Neon",
    apiModelId: "gemini-4-neon",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 3.0,
      outputPerMillionUsd: 15.0,
      cachedInputPerMillionUsd: 0.15,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 1.5,
        outputPerMillionUsd: 7.5,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off Paid Tier standard input/output rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Paid tier standard rates; output includes thinking tokens. Implicit context caching only (>=4,096 matching prefix tokens, 95% off).",
    },
    officialPricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "gemini-4-hydrogen",
    provider: "Google Gemini",
    displayName: "Gemini 4 Hydrogen",
    apiModelId: "gemini-4-hydrogen",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 1.5,
      outputPerMillionUsd: 7.5,
      cachedInputPerMillionUsd: 0.075,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.75,
        outputPerMillionUsd: 3.75,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off Paid Tier standard input/output rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Paid tier standard rates; output includes thinking tokens. Implicit context caching only (>=4,096 matching prefix tokens, 95% off).",
    },
    officialPricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "gemini-3.5-flash-lite",
    provider: "Google Gemini",
    displayName: "Gemini 3.5 Flash-Lite",
    apiModelId: "gemini-3.5-flash-lite",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.3,
      outputPerMillionUsd: 2.5,
      cachedInputPerMillionUsd: 0.03,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.15,
        outputPerMillionUsd: 1.25,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off Paid Tier standard input/output rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Paid tier standard rates. Context caching billed at $0.03/1M cached input plus $1.00/1M tokens/hour storage.",
    },
    officialPricingUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    verifiedAt: VERIFIED_DATE,
  },

  // Mistral — https://docs.mistral.ai/inference/pricing
  {
    id: "mistral-large-latest",
    provider: "Mistral",
    displayName: "Mistral Large 4",
    apiModelId: "mistral-large-latest",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.7,
      outputPerMillionUsd: 2.1,
      cachedInputPerMillionUsd: 0.07,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.35,
        outputPerMillionUsd: 1.05,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off standard synchronous rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Global standard list pricing from docs.mistral.ai/inference/pricing. Regional inference endpoints incur +10%.",
    },
    officialPricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "mistral-small-latest",
    provider: "Mistral",
    displayName: "Mistral Small 4",
    apiModelId: "mistral-small-latest",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.15,
      outputPerMillionUsd: 0.6,
      cachedInputPerMillionUsd: 0.015,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.075,
        outputPerMillionUsd: 0.3,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off standard synchronous rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Global standard list pricing from docs.mistral.ai/inference/pricing ($0.015/1M cached input). Regional inference endpoints incur +10%.",
    },
    officialPricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "ministral-8b-latest",
    provider: "Mistral",
    displayName: "Ministral 3 (8B)",
    apiModelId: "ministral-8b-latest",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.15,
      outputPerMillionUsd: 0.15,
      cachedInputPerMillionUsd: 0.015,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.075,
        outputPerMillionUsd: 0.075,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off standard synchronous rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Global standard list pricing from docs.mistral.ai/inference/pricing ($0.015/1M cached input). Regional inference endpoints incur +10%.",
    },
    officialPricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "ministral-3b-latest",
    provider: "Mistral",
    displayName: "Ministral 3 (3B)",
    apiModelId: "ministral-3b-latest",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.1,
      outputPerMillionUsd: 0.1,
      cachedInputPerMillionUsd: 0.01,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.05,
        outputPerMillionUsd: 0.05,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off standard synchronous rates.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Global standard list pricing from docs.mistral.ai/inference/pricing ($0.01/1M cached input). Regional inference endpoints incur +10%.",
    },
    officialPricingUrl: "https://docs.mistral.ai/inference/pricing",
    verifiedAt: VERIFIED_DATE,
  },

  // DeepSeek — https://api-docs.deepseek.com/quick_start/pricing
  {
    id: "deepseek-v4-pro",
    provider: "DeepSeek",
    displayName: "DeepSeek-V4-Pro",
    apiModelId: "deepseek-v4-pro",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 1.32,
      outputPerMillionUsd: 3.96,
      cachedInputPerMillionUsd: 0.044,
      cacheWritePricing: null,
      batchDiscountPercent: null,
      batchPricing: {
        eligible: false,
        discountPercent: null,
        inputPerMillionUsd: null,
        outputPerMillionUsd: null,
        cachedInputPerMillionUsd: null,
        note: "DeepSeek does not publish a Batch API; asynchronous workloads run during Off-Peak hours instead.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: 50,
      offPeakPricing: {
        discountPercent: 50,
        inputPerMillionUsd: 0.66,
        outputPerMillionUsd: 1.98,
        cachedInputPerMillionUsd: 0.022,
        scheduleNote:
          "Applies outside Peak hours (Peak is Mon-Fri 01:00-04:00 and 06:00-10:00 UTC excluding Chinese public holidays).",
      },
      pricingNotes:
        "Served by DeepSeek-V4-Pro-0813. Base fields hold Standard/Peak rates ($1.32 cache miss, $0.044 cache hit, $3.96 output); Off-Peak rates are stored separately.",
    },
    officialPricingUrl: "https://api-docs.deepseek.com/quick_start/pricing",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "deepseek-flash",
    provider: "DeepSeek",
    displayName: "DeepSeek-V4.1-Flash",
    apiModelId: "deepseek-flash",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.3,
      outputPerMillionUsd: 1.2,
      cachedInputPerMillionUsd: 0.006,
      cacheWritePricing: null,
      batchDiscountPercent: null,
      batchPricing: {
        eligible: false,
        discountPercent: null,
        inputPerMillionUsd: null,
        outputPerMillionUsd: null,
        cachedInputPerMillionUsd: null,
        note: "DeepSeek does not publish a Batch API; asynchronous workloads run during Off-Peak hours instead.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: 50,
      offPeakPricing: {
        discountPercent: 50,
        inputPerMillionUsd: 0.15,
        outputPerMillionUsd: 0.6,
        cachedInputPerMillionUsd: 0.003,
        scheduleNote:
          "Applies outside Peak hours (Peak is Mon-Fri 01:00-04:00 and 06:00-10:00 UTC excluding Chinese public holidays).",
      },
      pricingNotes:
        "Served by DeepSeek-V4.1-Flash-1214. Base fields hold Standard/Peak rates ($0.30 cache miss, $0.006 cache hit, $1.20 output); Off-Peak rates are stored separately. DeepSeek currently publishes only two active canonical API models.",
    },
    officialPricingUrl: "https://api-docs.deepseek.com/quick_start/pricing",
    verifiedAt: VERIFIED_DATE,
  },

  // Groq — https://console.groq.com/docs/models
  {
    id: "qwen/qwen3.8-27b",
    provider: "Groq",
    displayName: "Qwen 3.8 27B",
    apiModelId: "qwen/qwen3.8-27b",
    tier: "flagship",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.8,
      outputPerMillionUsd: 4.0,
      cachedInputPerMillionUsd: null,
      cacheWritePricing: null,
      batchDiscountPercent: null,
      batchPricing: null,
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Hosted open-weight model on Groq. Prompt caching is not supported for Qwen on Groq and Batch API eligibility is unverified, so both are null.",
    },
    officialPricingUrl: "https://console.groq.com/docs/models",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "openai/gpt-oss-120b",
    provider: "Groq",
    displayName: "OpenAI GPT-OSS 120B",
    apiModelId: "openai/gpt-oss-120b",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.33,
      outputPerMillionUsd: 0.71,
      cachedInputPerMillionUsd: 0.17,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.165,
        outputPerMillionUsd: 0.355,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off synchronous rates; batch discounts do not stack with prompt caching.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Standard list pricing from console.groq.com/docs/models. Prompt caching ($0.17/1M cached input) and Batch API (50% off) do not stack.",
    },
    officialPricingUrl: "https://console.groq.com/docs/models",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "llama-3.3-70b-versatile",
    provider: "Groq",
    displayName: "Meta Llama 3.3 70B",
    apiModelId: "llama-3.3-70b-versatile",
    tier: "mid-tier",
    available: true,
    pricing: {
      inputPerMillionUsd: null,
      outputPerMillionUsd: null,
      cachedInputPerMillionUsd: null,
      cacheWritePricing: null,
      batchDiscountPercent: null,
      batchPricing: null,
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Listed in Groq Production Models as Contact Sales / Enterprise; public per-1M-token rates are not published on console.groq.com/docs/models.",
    },
    officialPricingUrl: "https://console.groq.com/docs/models",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "openai/gpt-oss-20b",
    provider: "Groq",
    displayName: "OpenAI GPT-OSS 20B",
    apiModelId: "openai/gpt-oss-20b",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: 0.17,
      outputPerMillionUsd: 0.36,
      cachedInputPerMillionUsd: 0.09,
      cacheWritePricing: null,
      batchDiscountPercent: 50,
      batchPricing: {
        eligible: true,
        discountPercent: 50,
        inputPerMillionUsd: 0.085,
        outputPerMillionUsd: 0.18,
        cachedInputPerMillionUsd: null,
        note: "Batch API grants 50% off synchronous rates; batch discounts do not stack with prompt caching.",
      },
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Standard list pricing from console.groq.com/docs/models. Prompt caching ($0.09/1M cached input) and Batch API (50% off) do not stack.",
    },
    officialPricingUrl: "https://console.groq.com/docs/models",
    verifiedAt: VERIFIED_DATE,
  },
  {
    id: "llama-3.1-8b-instant",
    provider: "Groq",
    displayName: "Meta Llama 3.1 8B",
    apiModelId: "llama-3.1-8b-instant",
    tier: "budget",
    available: true,
    pricing: {
      inputPerMillionUsd: null,
      outputPerMillionUsd: null,
      cachedInputPerMillionUsd: null,
      cacheWritePricing: null,
      batchDiscountPercent: null,
      batchPricing: null,
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes:
        "Listed in Groq Production Models as Contact Sales / Enterprise; public per-1M-token rates are not published on console.groq.com/docs/models.",
    },
    officialPricingUrl: "https://console.groq.com/docs/models",
    verifiedAt: VERIFIED_DATE,
  },
];

export const MODEL_CATALOG: readonly ModelDefinition[] =
  modelCatalogSchema.parse(RAW_MODEL_CATALOG);

export function isSupportedProvider(value: string): value is Provider {
  return providerSchema.safeParse(value).success;
}

export function getModelsByProvider(
  provider: Provider,
): readonly ModelDefinition[] {
  return MODEL_CATALOG.filter((model) => model.provider === provider);
}

export function getModelById(id: string): ModelDefinition | undefined {
  return MODEL_CATALOG.find(
    (model) => model.id === id || model.apiModelId === id,
  );
}

export function isModelCompatibleWithProvider(
  modelId: string,
  provider: string,
): boolean {
  if (!modelId.trim() || !isSupportedProvider(provider)) {
    return false;
  }
  return getModelsByProvider(provider).some(
    (model) => model.id === modelId || model.apiModelId === modelId,
  );
}

export function formatModelOptionLabel(model: ModelDefinition): string {
  return `${model.displayName} (${MODEL_TIER_LABELS[model.tier]})`;
}
