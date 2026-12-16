import { describe, expect, it } from "vitest";
import {
  formatModelOptionLabel,
  getModelById,
  getModelsByProvider,
  isModelCompatibleWithProvider,
  MODEL_CATALOG,
  MODEL_TIERS,
  modelCatalogSchema,
  modelDefinitionSchema,
  modelPricingSchema,
  PROVIDERS,
  type Provider,
} from "@/data/model-catalog";

describe("model-catalog", () => {
  it("contains all six required providers", () => {
    expect(PROVIDERS).toEqual([
      "OpenAI",
      "Anthropic",
      "Google Gemini",
      "Mistral",
      "DeepSeek",
      "Groq",
    ]);

    const representedProviders = new Set(
      MODEL_CATALOG.map((model) => model.provider),
    );
    for (const provider of PROVIDERS) {
      expect(representedProviders.has(provider)).toBe(true);
    }
  });

  it("provides at least three models and all three tiers for providers that publish them, and documents DeepSeek's two-model lineup", () => {
    const threeTierProviders: readonly Provider[] = [
      "OpenAI",
      "Anthropic",
      "Google Gemini",
      "Mistral",
      "Groq",
    ];

    for (const provider of threeTierProviders) {
      const models = getModelsByProvider(provider);
      expect(models.length).toBeGreaterThanOrEqual(3);

      const tiers = new Set(models.map((model) => model.tier));
      for (const tier of MODEL_TIERS) {
        expect(tiers.has(tier)).toBe(true);
      }
    }

    // As verified on api-docs.deepseek.com/quick_start/pricing (2026-12-16),
    // DeepSeek only publishes two active canonical API models (flagship + budget).
    const deepSeekModels = getModelsByProvider("DeepSeek");
    expect(deepSeekModels).toHaveLength(2);
    expect(deepSeekModels.map((model) => model.tier).sort()).toEqual([
      "budget",
      "flagship",
    ]);
  });

  it("has unique model IDs and validates the entire catalog with Zod", () => {
    const ids = MODEL_CATALOG.map((model) => model.id);
    expect(new Set(ids).size).toBe(MODEL_CATALOG.length);

    const parsedCatalog = modelCatalogSchema.safeParse(MODEL_CATALOG);
    expect(parsedCatalog.success).toBe(true);
  });

  it("validates pricing metadata for every model without negative or invalid values", () => {
    for (const model of MODEL_CATALOG) {
      const parsedModel = modelDefinitionSchema.safeParse(model);
      expect(parsedModel.success).toBe(true);
      expect(model.available).toBe(true);
      expect(model.verifiedAt).toBe("2026-12-16");

      const { pricing } = model;
      if (pricing.inputPerMillionUsd !== null) {
        expect(pricing.inputPerMillionUsd).toBeGreaterThanOrEqual(0);
      }
      if (pricing.outputPerMillionUsd !== null) {
        expect(pricing.outputPerMillionUsd).toBeGreaterThanOrEqual(0);
      }
      if (pricing.cachedInputPerMillionUsd !== null) {
        expect(pricing.cachedInputPerMillionUsd).toBeGreaterThanOrEqual(0);
      }
      if (pricing.batchDiscountPercent !== null) {
        expect(pricing.batchDiscountPercent).toBeGreaterThanOrEqual(0);
        expect(pricing.batchDiscountPercent).toBeLessThanOrEqual(100);
      }
    }
  });

  it("handles missing optional or enterprise pricing safely as null", () => {
    const emptyPricingResult = modelPricingSchema.safeParse({
      inputPerMillionUsd: null,
      outputPerMillionUsd: null,
      cachedInputPerMillionUsd: null,
      cacheWritePricing: null,
      batchDiscountPercent: null,
      batchPricing: null,
      longContextPricing: null,
      offPeakDiscountPercent: null,
      offPeakPricing: null,
      pricingNotes: "Contact Sales / Enterprise",
    });
    expect(emptyPricingResult.success).toBe(true);

    const llama70b = getModelById("llama-3.3-70b-versatile");
    expect(llama70b).toBeDefined();
    expect(llama70b?.pricing.inputPerMillionUsd).toBeNull();
    expect(llama70b?.pricing.outputPerMillionUsd).toBeNull();
    expect(formatModelOptionLabel(llama70b!)).toBe(
      "Meta Llama 3.3 70B (Mid-tier)",
    );

    const mistralSmall = getModelById("mistral-small-latest");
    expect(mistralSmall?.pricing.cachedInputPerMillionUsd).toBe(0.015);
    expect(mistralSmall?.pricing.batchDiscountPercent).toBe(50);

    const ministral8b = getModelById("ministral-8b-latest");
    expect(ministral8b?.pricing.cachedInputPerMillionUsd).toBe(0.015);

    const ministral3b = getModelById("ministral-3b-latest");
    expect(ministral3b?.pricing.cachedInputPerMillionUsd).toBe(0.01);

    const qwen = getModelById("qwen/qwen3.8-27b");
    expect(qwen?.pricing.cachedInputPerMillionUsd).toBeNull();
    expect(qwen?.pricing.batchPricing).toBeNull();

    const deepSeekPro = getModelById("deepseek-v4-pro");
    expect(deepSeekPro?.pricing.batchDiscountPercent).toBeNull();
    expect(deepSeekPro?.pricing.batchPricing?.eligible).toBe(false);
    expect(deepSeekPro?.pricing.offPeakDiscountPercent).toBe(50);
    expect(deepSeekPro?.pricing.offPeakPricing).toMatchObject({
      inputPerMillionUsd: 0.66,
      outputPerMillionUsd: 1.98,
      cachedInputPerMillionUsd: 0.022,
    });
  });

  it("separates long-context, cache-write, and batch pricing for OpenAI and Anthropic Haiku 5.5", () => {
    const astra = getModelById("gpt-6.3-astra");
    expect(astra?.pricing.inputPerMillionUsd).toBe(8.0);
    expect(astra?.pricing.outputPerMillionUsd).toBe(40.0);
    expect(astra?.pricing.cachedInputPerMillionUsd).toBe(0.4);
    expect(astra?.pricing.cacheWritePricing).toEqual({
      ttl30mPerMillionUsd: 10.0,
      ttl12hPerMillionUsd: 20.0,
    });
    expect(astra?.pricing.batchPricing).toMatchObject({
      eligible: true,
      inputPerMillionUsd: 4.0,
      outputPerMillionUsd: 20.0,
      cachedInputPerMillionUsd: 0.2,
    });
    expect(astra?.pricing.longContextPricing).toMatchObject({
      thresholdInputTokens: 272_000,
      appliesToFullRequest: true,
      inputPerMillionUsd: 16.0,
      outputPerMillionUsd: 60.0,
      cachedInputPerMillionUsd: 0.8,
    });

    const sol = getModelById("gpt-6.2-sol");
    expect(sol?.pricing.longContextPricing).toMatchObject({
      thresholdInputTokens: 272_000,
      appliesToFullRequest: true,
      inputPerMillionUsd: 4.0,
      outputPerMillionUsd: 20.0,
      cachedInputPerMillionUsd: 0.2,
    });

    const terra = getModelById("gpt-6.1-terra");
    expect(terra?.pricing.longContextPricing).toMatchObject({
      thresholdInputTokens: 272_000,
      appliesToFullRequest: true,
      inputPerMillionUsd: 2.0,
      outputPerMillionUsd: 10.0,
      cachedInputPerMillionUsd: 0.1,
    });

    const haiku = getModelById("claude-haiku-5-5");
    expect(haiku?.pricing.inputPerMillionUsd).toBe(0.1);
    expect(haiku?.pricing.outputPerMillionUsd).toBe(0.5);
    expect(haiku?.pricing.cachedInputPerMillionUsd).toBe(0.01);
    expect(haiku?.pricing.longContextPricing).toEqual({
      thresholdInputTokens: 100_000,
      appliesToFullRequest: true,
      inputPerMillionUsd: 0.5,
      outputPerMillionUsd: 2.5,
      cachedInputPerMillionUsd: 0.05,
      cacheWritePricing: {
        ttl5mPerMillionUsd: 0.625,
        ttl1hPerMillionUsd: 1.0,
      },
    });
  });

  it("filters models strictly by selected provider and checks provider-model compatibility", () => {
    for (const provider of PROVIDERS) {
      const models = getModelsByProvider(provider);
      expect(models.length).toBeGreaterThan(0);
      expect(models.every((model) => model.provider === provider)).toBe(true);
    }

    expect(isModelCompatibleWithProvider("gpt-6.3-astra", "OpenAI")).toBe(true);
    expect(isModelCompatibleWithProvider("gpt-6.3-astra", "Anthropic")).toBe(
      false,
    );
    expect(isModelCompatibleWithProvider("", "OpenAI")).toBe(false);
    expect(isModelCompatibleWithProvider("gpt-6.3-astra", "Unknown")).toBe(
      false,
    );
  });
});
