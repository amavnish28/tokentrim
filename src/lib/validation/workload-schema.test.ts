import { describe, expect, it } from "vitest";
import {
  validateWorkloadCollection,
  validateWorkloadEntry,
  workloadEntrySchema,
  workloadListSchema,
} from "@/lib/validation/workload-schema";
import {
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  TASK_TYPES,
  type WorkloadDraft,
} from "@/types/workload";

function createValidDraft(overrides: Partial<WorkloadDraft> = {}): WorkloadDraft {
  return {
    id: "w-1",
    provider: "OpenAI",
    model: "gpt-4o",
    requestsPerMonth: "100000",
    avgInputTokens: "1200",
    avgOutputTokens: "300",
    taskType: "chat",
    qualityRequirement: "good enough is fine",
    repeatedPrefixPercent: "40",
    batchEligiblePercent: "25",
    ...overrides,
  };
}

describe("workloadEntrySchema", () => {
  it("accepts a valid workload draft and coerces numeric strings", () => {
    const result = validateWorkloadEntry(createValidDraft());

    expect(result.success).toBe(true);
    expect(result.errors).toEqual({});
    expect(result.data).toEqual({
      id: "w-1",
      provider: "OpenAI",
      model: "gpt-4o",
      requestsPerMonth: 100000,
      avgInputTokens: 1200,
      avgOutputTokens: 300,
      taskType: "chat",
      qualityRequirement: "good enough is fine",
      repeatedPrefixPercent: 40,
      batchEligiblePercent: 25,
    });
  });

  it("supports every allowed provider, task type, and quality requirement", () => {
    for (const provider of PROVIDERS) {
      for (const taskType of TASK_TYPES) {
        for (const qualityRequirement of QUALITY_REQUIREMENTS) {
          const parsed = workloadEntrySchema.safeParse(
            createValidDraft({ provider, taskType, qualityRequirement }),
          );
          expect(parsed.success).toBe(true);
        }
      }
    }
  });

  it("accepts boundary percentages 0 and 100 including decimals", () => {
    const result = validateWorkloadEntry(
      createValidDraft({
        repeatedPrefixPercent: "0",
        batchEligiblePercent: "100",
      }),
    );

    expect(result.success).toBe(true);
    expect(result.data?.repeatedPrefixPercent).toBe(0);
    expect(result.data?.batchEligiblePercent).toBe(100);

    const decimalResult = validateWorkloadEntry(
      createValidDraft({
        repeatedPrefixPercent: "12.5",
        batchEligiblePercent: "99.5",
      }),
    );
    expect(decimalResult.success).toBe(true);
  });

  it("rejects empty or whitespace-only model names", () => {
    const result = validateWorkloadEntry(createValidDraft({ model: "   " }));

    expect(result.success).toBe(false);
    expect(result.errors.model).toBe("Model name is required.");
  });

  it("rejects unsupported providers, task types, and quality requirements", () => {
    const result = validateWorkloadEntry(
      createValidDraft({
        provider: "UnknownProvider",
        taskType: "unsupported-task",
        qualityRequirement: "invalid-quality",
      }),
    );

    expect(result.success).toBe(false);
    expect(result.errors.provider).toBe("Select a supported provider.");
    expect(result.errors.taskType).toBe("Select a task type.");
    expect(result.errors.qualityRequirement).toBe(
      "Select a quality requirement.",
    );
  });

  it("rejects empty, non-numeric, zero, negative, and fractional token/request counts", () => {
    const emptyResult = validateWorkloadEntry(
      createValidDraft({
        requestsPerMonth: "",
        avgInputTokens: "",
        avgOutputTokens: "",
      }),
    );
    expect(emptyResult.success).toBe(false);
    expect(emptyResult.errors.requestsPerMonth).toBe(
      "Requests per month is required.",
    );
    expect(emptyResult.errors.avgInputTokens).toBe(
      "Average input tokens is required.",
    );
    expect(emptyResult.errors.avgOutputTokens).toBe(
      "Average output tokens is required.",
    );

    const zeroAndDecimalResult = validateWorkloadEntry(
      createValidDraft({
        requestsPerMonth: "0",
        avgInputTokens: "-5",
        avgOutputTokens: "10.5",
      }),
    );
    expect(zeroAndDecimalResult.success).toBe(false);
    expect(zeroAndDecimalResult.errors.requestsPerMonth).toBe(
      "Requests per month must be at least 1.",
    );
    expect(zeroAndDecimalResult.errors.avgInputTokens).toBe(
      "Average input tokens must be at least 1.",
    );
    expect(zeroAndDecimalResult.errors.avgOutputTokens).toBe(
      "Average output tokens must be a whole number.",
    );

    const nonNumericResult = validateWorkloadEntry(
      createValidDraft({ requestsPerMonth: "many" }),
    );
    expect(nonNumericResult.success).toBe(false);
    expect(nonNumericResult.errors.requestsPerMonth).toBe(
      "Requests per month must be a valid number.",
    );
  });

  it("rejects percentage values outside 0 to 100 or empty percentages", () => {
    const outOfRange = validateWorkloadEntry(
      createValidDraft({
        repeatedPrefixPercent: "-1",
        batchEligiblePercent: "101",
      }),
    );
    expect(outOfRange.success).toBe(false);
    expect(outOfRange.errors.repeatedPrefixPercent).toBe(
      "Repeated input prefix percentage must be between 0 and 100.",
    );
    expect(outOfRange.errors.batchEligiblePercent).toBe(
      "Batch-eligible request percentage must be between 0 and 100.",
    );

    const emptyPercentages = validateWorkloadEntry(
      createValidDraft({
        repeatedPrefixPercent: "",
        batchEligiblePercent: "",
      }),
    );
    expect(emptyPercentages.success).toBe(false);
    expect(emptyPercentages.errors.repeatedPrefixPercent).toBe(
      "Repeated input prefix percentage is required.",
    );
    expect(emptyPercentages.errors.batchEligiblePercent).toBe(
      "Batch-eligible request percentage is required.",
    );
  });
});

describe("validateWorkloadCollection & workloadListSchema", () => {
  it("rejects an empty workload collection", () => {
    const result = validateWorkloadCollection([]);
    expect(result.success).toBe(false);
    expect(result.collectionError).toBe(
      "Add at least one workload entry before validating.",
    );

    const listResult = workloadListSchema.safeParse([]);
    expect(listResult.success).toBe(false);
  });

  it("validates multiple workload entries and isolates per-entry errors", () => {
    const valid = createValidDraft({ id: "w-1", provider: "Anthropic" });
    const invalid = createValidDraft({
      id: "w-2",
      provider: "Groq",
      model: "",
      batchEligiblePercent: "150",
    });

    const result = validateWorkloadCollection([valid, invalid]);
    expect(result.success).toBe(false);
    expect(result.entryErrors["w-1"]).toBeUndefined();
    expect(result.entryErrors["w-2"]).toEqual({
      model: "Model name is required.",
      batchEligiblePercent:
        "Batch-eligible request percentage must be between 0 and 100.",
    });

    const allValid = validateWorkloadCollection([
      valid,
      createValidDraft({ id: "w-2", provider: "DeepSeek", model: "deepseek-chat" }),
    ]);
    expect(allValid.success).toBe(true);
    expect(allValid.data).toHaveLength(2);
  });
});
