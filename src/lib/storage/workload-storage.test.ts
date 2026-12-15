import { beforeEach, describe, expect, it } from "vitest";
import {
  clearWorkloadDrafts,
  loadWorkloadDrafts,
  saveWorkloadDrafts,
  WORKLOAD_STORAGE_KEY,
} from "@/lib/storage/workload-storage";
import { createEmptyWorkloadDraft } from "@/types/workload";

describe("workload-storage", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("returns null drafts without error when nothing is stored", () => {
    expect(loadWorkloadDrafts()).toEqual({ drafts: null, error: null });
  });

  it("saves, loads, and clears workload drafts via localStorage", () => {
    const draft = createEmptyWorkloadDraft("w-1");
    draft.model = "claude-sonnet-4";

    const saveResult = saveWorkloadDrafts([draft]);
    expect(saveResult).toEqual({ ok: true, error: null });

    const loadResult = loadWorkloadDrafts();
    expect(loadResult.error).toBeNull();
    expect(loadResult.drafts).toEqual([draft]);

    const clearResult = clearWorkloadDrafts();
    expect(clearResult).toEqual({ ok: true, error: null });
    expect(loadWorkloadDrafts()).toEqual({ drafts: null, error: null });
  });

  it("returns a friendly error when stored JSON is corrupted or invalid", () => {
    window.localStorage.setItem(WORKLOAD_STORAGE_KEY, "{not-valid-json");
    const badJsonResult = loadWorkloadDrafts();
    expect(badJsonResult.drafts).toBeNull();
    expect(badJsonResult.error).toBeTruthy();

    window.localStorage.setItem(
      WORKLOAD_STORAGE_KEY,
      JSON.stringify([{ bad: "shape" }]),
    );
    const badShapeResult = loadWorkloadDrafts();
    expect(badShapeResult.drafts).toBeNull();
    expect(badShapeResult.error).toBeTruthy();
  });
});
