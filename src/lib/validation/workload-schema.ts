import { z } from "zod";
import {
  PROVIDERS,
  QUALITY_REQUIREMENTS,
  TASK_TYPES,
  type WorkloadDraft,
  type WorkloadEntry,
  type WorkloadFieldErrors,
  type WorkloadFieldName,
} from "@/types/workload";

function preprocessNumberInput(value: unknown): unknown {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") {
      return undefined;
    }
    const parsed = Number(trimmed);
    return Number.isNaN(parsed) ? value : parsed;
  }
  return value;
}

function requiredPositiveIntSchema(label: string) {
  return z.preprocess(
    preprocessNumberInput,
    z
      .number({
        error: (issue) =>
          issue.input === undefined
            ? `${label} is required.`
            : `${label} must be a valid number.`,
      })
      .finite(`${label} must be a finite number.`)
      .int(`${label} must be a whole number.`)
      .min(1, `${label} must be at least 1.`),
  );
}

function requiredPercentSchema(label: string) {
  return z.preprocess(
    preprocessNumberInput,
    z
      .number({
        error: (issue) =>
          issue.input === undefined
            ? `${label} is required.`
            : `${label} must be a valid number.`,
      })
      .finite(`${label} must be a finite number.`)
      .min(0, `${label} must be between 0 and 100.`)
      .max(100, `${label} must be between 0 and 100.`),
  );
}

export const workloadEntrySchema = z.object({
  id: z.string().trim().min(1, "Workload ID is required."),
  provider: z.enum(PROVIDERS, {
    error: "Select a supported provider.",
  }),
  model: z
    .string({
      error: "Model name is required.",
    })
    .trim()
    .min(1, "Model name is required.")
    .max(120, "Model name must be 120 characters or fewer."),
  requestsPerMonth: requiredPositiveIntSchema("Requests per month"),
  avgInputTokens: requiredPositiveIntSchema("Average input tokens"),
  avgOutputTokens: requiredPositiveIntSchema("Average output tokens"),
  taskType: z.enum(TASK_TYPES, {
    error: "Select a task type.",
  }),
  qualityRequirement: z.enum(QUALITY_REQUIREMENTS, {
    error: "Select a quality requirement.",
  }),
  repeatedPrefixPercent: requiredPercentSchema(
    "Repeated input prefix percentage",
  ),
  batchEligiblePercent: requiredPercentSchema(
    "Batch-eligible request percentage",
  ),
});

export const workloadListSchema = z
  .array(workloadEntrySchema)
  .min(1, "Add at least one workload entry before validating.");

const WORKLOAD_FIELDS: ReadonlySet<string> = new Set<WorkloadFieldName>([
  "provider",
  "model",
  "requestsPerMonth",
  "avgInputTokens",
  "avgOutputTokens",
  "taskType",
  "qualityRequirement",
  "repeatedPrefixPercent",
  "batchEligiblePercent",
]);

export interface WorkloadEntryValidationResult {
  success: boolean;
  data?: WorkloadEntry;
  errors: WorkloadFieldErrors;
}

export function validateWorkloadEntry(
  input: WorkloadDraft | WorkloadEntry,
): WorkloadEntryValidationResult {
  const result = workloadEntrySchema.safeParse(input);
  if (result.success) {
    return {
      success: true,
      data: result.data,
      errors: {},
    };
  }

  const errors: WorkloadFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      typeof field === "string" &&
      WORKLOAD_FIELDS.has(field) &&
      !errors[field as WorkloadFieldName]
    ) {
      errors[field as WorkloadFieldName] = issue.message;
    }
  }

  return {
    success: false,
    errors,
  };
}

export interface WorkloadCollectionValidationResult {
  success: boolean;
  data?: WorkloadEntry[];
  entryErrors: Record<string, WorkloadFieldErrors>;
  collectionError?: string;
}

export function validateWorkloadCollection(
  drafts: readonly WorkloadDraft[],
): WorkloadCollectionValidationResult {
  if (drafts.length === 0) {
    return {
      success: false,
      entryErrors: {},
      collectionError: "Add at least one workload entry before validating.",
    };
  }

  const entryErrors: Record<string, WorkloadFieldErrors> = {};
  const validEntries: WorkloadEntry[] = [];
  let hasErrors = false;

  for (const draft of drafts) {
    const validated = validateWorkloadEntry(draft);
    if (validated.success && validated.data) {
      validEntries.push(validated.data);
    } else {
      hasErrors = true;
      entryErrors[draft.id] = validated.errors;
    }
  }

  if (hasErrors) {
    return {
      success: false,
      entryErrors,
      collectionError:
        "Please resolve the highlighted validation errors before continuing.",
    };
  }

  return {
    success: true,
    data: validEntries,
    entryErrors: {},
  };
}
