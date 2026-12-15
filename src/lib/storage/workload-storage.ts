import { z } from "zod";
import type { WorkloadDraft } from "@/types/workload";

export const WORKLOAD_STORAGE_KEY = "tokentrim:workloads:v1";

const storedWorkloadDraftSchema = z.object({
  id: z.string().min(1),
  provider: z.string(),
  model: z.string(),
  requestsPerMonth: z.string(),
  avgInputTokens: z.string(),
  avgOutputTokens: z.string(),
  taskType: z.string(),
  qualityRequirement: z.string(),
  repeatedPrefixPercent: z.string(),
  batchEligiblePercent: z.string(),
});

const storedWorkloadListSchema = z.array(storedWorkloadDraftSchema);

export interface LoadWorkloadsResult {
  drafts: WorkloadDraft[] | null;
  error: string | null;
}

export interface SaveWorkloadsResult {
  ok: boolean;
  error: string | null;
}

function getSafeStorage(): Storage | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadWorkloadDrafts(): LoadWorkloadsResult {
  const storage = getSafeStorage();
  if (!storage) {
    return { drafts: null, error: null };
  }

  try {
    const raw = storage.getItem(WORKLOAD_STORAGE_KEY);
    if (raw === null) {
      return { drafts: null, error: null };
    }

    const parsedJson: unknown = JSON.parse(raw);
    const validated = storedWorkloadListSchema.safeParse(parsedJson);
    if (!validated.success) {
      return {
        drafts: null,
        error:
          "Saved workload data in local storage was corrupted and could not be restored.",
      };
    }

    return {
      drafts: validated.data,
      error: null,
    };
  } catch {
    return {
      drafts: null,
      error:
        "Unable to read saved workloads from local storage. Starting with a fresh session.",
    };
  }
}

export function saveWorkloadDrafts(
  drafts: readonly WorkloadDraft[],
): SaveWorkloadsResult {
  const storage = getSafeStorage();
  if (!storage) {
    return { ok: false, error: null };
  }

  try {
    storage.setItem(WORKLOAD_STORAGE_KEY, JSON.stringify(drafts));
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error:
        "Could not persist workloads to local storage. Changes apply only to this session.",
    };
  }
}

export function clearWorkloadDrafts(): SaveWorkloadsResult {
  const storage = getSafeStorage();
  if (!storage) {
    return { ok: false, error: null };
  }

  try {
    storage.removeItem(WORKLOAD_STORAGE_KEY);
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: "Could not clear saved workloads from local storage.",
    };
  }
}
