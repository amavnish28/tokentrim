"use client";

import { useState, useSyncExternalStore, type FormEvent } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { isModelCompatibleWithProvider } from "@/data/model-catalog";
import {
  clearWorkloadDrafts,
  loadWorkloadDrafts,
  saveWorkloadDrafts,
} from "@/lib/storage/workload-storage";
import {
  validateWorkloadCollection,
  validateWorkloadEntry,
} from "@/lib/validation/workload-schema";
import {
  createEmptyWorkloadDraft,
  type WorkloadDraft,
  type WorkloadEntry,
  type WorkloadFieldErrors,
  type WorkloadFieldName,
} from "@/types/workload";
import { WorkloadEmptyState } from "./WorkloadEmptyState";
import { WorkloadEntryCard } from "./WorkloadEntryCard";
import { WorkloadLoadingState } from "./WorkloadLoadingState";

function createWorkloadId(): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  return `workload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const subscribeNoop = () => () => {};

function getInitialAnalyzerState(): {
  drafts: WorkloadDraft[];
  storageError: string | null;
} {
  const loaded = loadWorkloadDrafts();
  return {
    drafts:
      loaded.drafts !== null
        ? loaded.drafts
        : [createEmptyWorkloadDraft(createWorkloadId())],
    storageError: loaded.error,
  };
}

export function WorkloadAnalyzer() {
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );

  if (!isHydrated) {
    return <WorkloadLoadingState />;
  }

  return <WorkloadAnalyzerClient />;
}

function WorkloadAnalyzerClient() {
  const [initialState] = useState(getInitialAnalyzerState);
  const [drafts, setDrafts] = useState<WorkloadDraft[]>(initialState.drafts);
  const [storageError, setStorageError] = useState<string | null>(
    initialState.storageError,
  );
  const [entryErrors, setEntryErrors] = useState<
    Record<string, WorkloadFieldErrors>
  >({});
  const [collectionError, setCollectionError] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [validatedEntries, setValidatedEntries] = useState<
    WorkloadEntry[] | null
  >(null);

  function commitDrafts(nextDrafts: WorkloadDraft[]) {
    setDrafts(nextDrafts);
    const saved = saveWorkloadDrafts(nextDrafts);
    if (!saved.ok && saved.error) {
      setStorageError(saved.error);
    }
  }

  function handleAddWorkload() {
    commitDrafts([...drafts, createEmptyWorkloadDraft(createWorkloadId())]);
    setCollectionError(null);
    setValidatedEntries(null);
  }

  function handleRemoveWorkload(id: string) {
    commitDrafts(drafts.filter((entry) => entry.id !== id));
    setEntryErrors((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
    setCollectionError(null);
    setValidatedEntries(null);
  }

  function handleClearAll() {
    setDrafts([]);
    setEntryErrors({});
    setCollectionError(null);
    setHasSubmitted(false);
    setValidatedEntries(null);
    const cleared = clearWorkloadDrafts();
    if (!cleared.ok && cleared.error) {
      setStorageError(cleared.error);
    }
  }

  function handleResetStorage() {
    const resetResult = clearWorkloadDrafts();
    const freshDrafts = [createEmptyWorkloadDraft(createWorkloadId())];
    saveWorkloadDrafts(freshDrafts);
    setStorageError(resetResult.ok ? null : resetResult.error);
    setDrafts(freshDrafts);
    setEntryErrors({});
    setCollectionError(null);
    setHasSubmitted(false);
    setValidatedEntries(null);
  }

  function handleFieldChange(
    id: string,
    field: WorkloadFieldName,
    value: string,
  ) {
    setValidatedEntries(null);

    const updatedDrafts = drafts.map((entry) => {
      if (entry.id !== id) {
        return entry;
      }

      if (field === "provider") {
        const keepModel = isModelCompatibleWithProvider(entry.model, value);
        return {
          ...entry,
          provider: value,
          model: keepModel ? entry.model : "",
        };
      }

      return { ...entry, [field]: value };
    });
    commitDrafts(updatedDrafts);

    const shouldRevalidateField = hasSubmitted || entryErrors[id]?.[field];
    const shouldRevalidateModel =
      field === "provider" && (hasSubmitted || entryErrors[id]?.model);

    if (shouldRevalidateField || shouldRevalidateModel) {
      const target = updatedDrafts.find((entry) => entry.id === id);
      if (target) {
        const result = validateWorkloadEntry(target);
        setEntryErrors((prevErrors) => ({
          ...prevErrors,
          [id]: {
            ...prevErrors[id],
            ...(shouldRevalidateField ? { [field]: result.errors[field] } : {}),
            ...(shouldRevalidateModel ? { model: result.errors.model } : {}),
          },
        }));
      }
    }
  }

  function handleFieldBlur(id: string, field: WorkloadFieldName) {
    const target = drafts.find((entry) => entry.id === id);
    if (!target) {
      return;
    }

    const result = validateWorkloadEntry(target);
    setEntryErrors((previous) => ({
      ...previous,
      [id]: {
        ...previous[id],
        [field]: result.errors[field],
      },
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitted(true);

    const validation = validateWorkloadCollection(drafts);
    setEntryErrors(validation.entryErrors);
    setCollectionError(validation.collectionError ?? null);

    if (validation.success && validation.data) {
      setValidatedEntries(validation.data);
    } else {
      setValidatedEntries(null);
    }
  }

  const invalidEntryCount = Object.values(entryErrors).filter((errors) =>
    Object.values(errors).some(Boolean),
  ).length;

  return (
    <div className="space-y-6">
      {storageError ? (
        <div
          role="alert"
          className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-sm text-amber-100"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-300"
            />
            <div>
              <p className="font-medium text-amber-200">Storage notice</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-100/90">
                {storageError}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetStorage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/35 bg-amber-400/15 px-3 py-1.5 text-xs font-medium text-amber-100 transition-colors hover:bg-amber-400/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
              Reset Saved Data
            </button>
            <button
              type="button"
              onClick={() => setStorageError(null)}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-amber-200 transition-colors hover:bg-amber-400/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#0B1324]/90 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center rounded-full border border-teal-400/30 bg-teal-400/10 px-3 py-1 font-mono text-xs font-semibold text-teal-300">
            {drafts.length} {drafts.length === 1 ? "Workload" : "Workloads"}
          </span>
          <p className="text-xs text-slate-400">
            Inputs auto-save locally in your browser across page reloads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {drafts.length > 0 ? (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
              <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
              Clear All
            </button>
          ) : null}

          <button
            type="button"
            onClick={handleAddWorkload}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-400/40 bg-teal-400/10 px-4 py-2 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <Plus aria-hidden="true" className="h-4 w-4" />
            Add Workload
          </button>
        </div>
      </div>

      {collectionError ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-100"
        >
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-rose-300"
          />
          <div>
            <p className="font-semibold text-rose-200">{collectionError}</p>
            {invalidEntryCount > 0 ? (
              <p className="mt-1 text-xs text-rose-200/90">
                {invalidEntryCount}{" "}
                {invalidEntryCount === 1
                  ? "workload entry needs"
                  : "workload entries need"}{" "}
                attention.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {validatedEntries ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-emerald-400/40 bg-emerald-500/10 p-4 text-sm text-emerald-100"
        >
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300"
          />
          <div>
            <p className="font-semibold text-emerald-200">
              {validatedEntries.length}{" "}
              {validatedEntries.length === 1
                ? "workload entry validated and saved locally"
                : "workload entries validated and saved locally"}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-100/85">
              All fields meet validation requirements. Cost and savings analysis
              will be available in the next phase.
            </p>
          </div>
        </div>
      ) : null}

      <form noValidate onSubmit={handleSubmit} className="space-y-6">
        {drafts.length === 0 ? (
          <WorkloadEmptyState onAddWorkload={handleAddWorkload} />
        ) : (
          <div className="space-y-6">
            {drafts.map((entry, index) => (
              <WorkloadEntryCard
                key={entry.id}
                entry={entry}
                index={index}
                errors={entryErrors[entry.id] ?? {}}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
                onRemove={handleRemoveWorkload}
              />
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#080F1E]/90 px-5 py-4">
          <div className="flex items-center gap-2.5 text-xs text-slate-400">
            <ShieldCheck
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-teal-400"
            />
            <span>
              Validation runs locally in your browser. No API keys or external
              calls required.
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleAddWorkload}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-teal-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
            >
              <Plus aria-hidden="true" className="h-4 w-4 text-teal-300" />
              Add Workload
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition-all hover:from-teal-300 hover:to-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A14]"
            >
              <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
              Validate Workloads
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
