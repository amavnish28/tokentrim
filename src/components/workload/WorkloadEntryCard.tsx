import { Trash2 } from "lucide-react";
import {
  formatModelOptionLabel,
  getModelsByProvider,
  isSupportedProvider,
  MODEL_TIER_LABELS,
  PROVIDERS,
} from "@/data/model-catalog";
import {
  QUALITY_REQUIREMENT_OPTIONS,
  TASK_TYPE_OPTIONS,
  type WorkloadDraft,
  type WorkloadFieldErrors,
  type WorkloadFieldName,
} from "@/types/workload";
import { getFieldDescribedBy, WorkloadFormField } from "./WorkloadFormField";

interface WorkloadEntryCardProps {
  entry: WorkloadDraft;
  index: number;
  errors: WorkloadFieldErrors;
  onChange: (
    id: string,
    field: WorkloadFieldName,
    value: string,
  ) => void;
  onBlur: (id: string, field: WorkloadFieldName) => void;
  onRemove: (id: string) => void;
}

function getInputClassName(hasError: boolean): string {
  return [
    "w-full rounded-lg border bg-[#070E1C] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus-visible:outline-none focus-visible:ring-2",
    hasError
      ? "border-rose-400/80 focus-visible:ring-rose-400"
      : "border-slate-700/90 hover:border-slate-600 focus-visible:border-teal-400 focus-visible:ring-teal-400",
  ].join(" ");
}

export function WorkloadEntryCard({
  entry,
  index,
  errors,
  onChange,
  onBlur,
  onRemove,
}: WorkloadEntryCardProps) {
  const entryNumber = index + 1;
  const baseId = `workload-${entry.id}`;

  const providerId = `${baseId}-provider`;
  const modelId = `${baseId}-model`;
  const taskTypeId = `${baseId}-taskType`;
  const requestsId = `${baseId}-requestsPerMonth`;
  const inputTokensId = `${baseId}-avgInputTokens`;
  const outputTokensId = `${baseId}-avgOutputTokens`;
  const prefixPercentId = `${baseId}-repeatedPrefixPercent`;
  const batchPercentId = `${baseId}-batchEligiblePercent`;
  const qualityErrorId = `${baseId}-qualityRequirement-error`;

  const providerModels = isSupportedProvider(entry.provider)
    ? getModelsByProvider(entry.provider)
    : [];
  const selectedModel = providerModels.find(
    (model) =>
      model.id === entry.model || model.apiModelId === entry.model,
  );
  const trimmedModel = entry.model.trim();
  const hasUncatalogedModel =
    trimmedModel.length > 0 && selectedModel === undefined;
  const modelHint = selectedModel
    ? `API ID: ${selectedModel.apiModelId} · Tier: ${MODEL_TIER_LABELS[selectedModel.tier]}`
    : hasUncatalogedModel
      ? "Saved model identifier retained for compatibility. You can keep it or choose a catalog model."
      : "Select a verified model for the chosen provider.";

  return (
    <section
      aria-labelledby={`${baseId}-heading`}
      className="rounded-2xl border border-slate-800/90 bg-[#0B1324]/95 shadow-xl shadow-black/30"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#080F1E] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md border border-teal-400/30 bg-teal-400/10 px-2 font-mono text-xs font-semibold text-teal-300">
            #{entryNumber}
          </span>
          <div>
            <h2
              id={`${baseId}-heading`}
              className="text-base font-semibold text-white"
            >
              Workload Entry {entryNumber}
            </h2>
            <p className="text-xs text-slate-400">
              {entry.provider || "Select provider"}
              {selectedModel
                ? ` · ${selectedModel.displayName} (${MODEL_TIER_LABELS[selectedModel.tier]})`
                : trimmedModel
                  ? ` · ${trimmedModel}`
                  : ""}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRemove(entry.id)}
          aria-label={`Remove workload entry ${entryNumber}`}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-400/50 hover:bg-rose-500/10 hover:text-rose-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
        >
          <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
          Remove
        </button>
      </div>

      <div className="space-y-6 p-5 sm:p-6">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <WorkloadFormField
            id={providerId}
            label="Provider"
            error={errors.provider}
          >
            <select
              id={providerId}
              value={entry.provider}
              aria-invalid={Boolean(errors.provider)}
              aria-describedby={getFieldDescribedBy(
                providerId,
                undefined,
                errors.provider,
              )}
              onChange={(event) =>
                onChange(entry.id, "provider", event.target.value)
              }
              onBlur={() => onBlur(entry.id, "provider")}
              className={getInputClassName(Boolean(errors.provider))}
            >
              {PROVIDERS.map((provider) => (
                <option key={provider} value={provider}>
                  {provider}
                </option>
              ))}
            </select>
          </WorkloadFormField>

          <WorkloadFormField
            id={modelId}
            label="Model"
            hint={modelHint}
            error={errors.model}
          >
            <select
              id={modelId}
              value={selectedModel ? selectedModel.id : entry.model}
              aria-invalid={Boolean(errors.model)}
              aria-describedby={getFieldDescribedBy(
                modelId,
                modelHint,
                errors.model,
              )}
              onChange={(event) =>
                onChange(entry.id, "model", event.target.value)
              }
              onBlur={() => onBlur(entry.id, "model")}
              className={getInputClassName(Boolean(errors.model))}
            >
              <option value="">Select a model...</option>
              {hasUncatalogedModel ? (
                <option value={entry.model}>
                  {trimmedModel} (Saved / Uncataloged)
                </option>
              ) : null}
              {providerModels.map((model) => (
                <option key={model.id} value={model.id}>
                  {formatModelOptionLabel(model)}
                </option>
              ))}
            </select>
          </WorkloadFormField>

          <WorkloadFormField
            id={taskTypeId}
            label="Task type"
            error={errors.taskType}
          >
            <select
              id={taskTypeId}
              value={entry.taskType}
              aria-invalid={Boolean(errors.taskType)}
              aria-describedby={getFieldDescribedBy(
                taskTypeId,
                undefined,
                errors.taskType,
              )}
              onChange={(event) =>
                onChange(entry.id, "taskType", event.target.value)
              }
              onBlur={() => onBlur(entry.id, "taskType")}
              className={getInputClassName(Boolean(errors.taskType))}
            >
              {TASK_TYPE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </WorkloadFormField>

          <WorkloadFormField
            id={requestsId}
            label="Requests per month"
            hint="Whole number, minimum 1."
            error={errors.requestsPerMonth}
          >
            <input
              id={requestsId}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={entry.requestsPerMonth}
              placeholder="e.g. 250000"
              aria-invalid={Boolean(errors.requestsPerMonth)}
              aria-describedby={getFieldDescribedBy(
                requestsId,
                "Whole number, minimum 1.",
                errors.requestsPerMonth,
              )}
              onChange={(event) =>
                onChange(entry.id, "requestsPerMonth", event.target.value)
              }
              onBlur={() => onBlur(entry.id, "requestsPerMonth")}
              className={getInputClassName(Boolean(errors.requestsPerMonth))}
            />
          </WorkloadFormField>

          <WorkloadFormField
            id={inputTokensId}
            label="Average input tokens per request"
            hint="Whole number, minimum 1."
            error={errors.avgInputTokens}
          >
            <input
              id={inputTokensId}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={entry.avgInputTokens}
              placeholder="e.g. 1800"
              aria-invalid={Boolean(errors.avgInputTokens)}
              aria-describedby={getFieldDescribedBy(
                inputTokensId,
                "Whole number, minimum 1.",
                errors.avgInputTokens,
              )}
              onChange={(event) =>
                onChange(entry.id, "avgInputTokens", event.target.value)
              }
              onBlur={() => onBlur(entry.id, "avgInputTokens")}
              className={getInputClassName(Boolean(errors.avgInputTokens))}
            />
          </WorkloadFormField>

          <WorkloadFormField
            id={outputTokensId}
            label="Average output tokens per request"
            hint="Whole number, minimum 1."
            error={errors.avgOutputTokens}
          >
            <input
              id={outputTokensId}
              type="number"
              inputMode="numeric"
              min={1}
              step={1}
              value={entry.avgOutputTokens}
              placeholder="e.g. 350"
              aria-invalid={Boolean(errors.avgOutputTokens)}
              aria-describedby={getFieldDescribedBy(
                outputTokensId,
                "Whole number, minimum 1.",
                errors.avgOutputTokens,
              )}
              onChange={(event) =>
                onChange(entry.id, "avgOutputTokens", event.target.value)
              }
              onBlur={() => onBlur(entry.id, "avgOutputTokens")}
              className={getInputClassName(Boolean(errors.avgOutputTokens))}
            />
          </WorkloadFormField>

          <WorkloadFormField
            id={prefixPercentId}
            label="Repeated input prefix percentage"
            hint="Share of prompt prefix tokens repeated across requests (0–100%)."
            error={errors.repeatedPrefixPercent}
          >
            <div className="relative">
              <input
                id={prefixPercentId}
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                value={entry.repeatedPrefixPercent}
                placeholder="0"
                aria-invalid={Boolean(errors.repeatedPrefixPercent)}
                aria-describedby={getFieldDescribedBy(
                  prefixPercentId,
                  "Share of prompt prefix tokens repeated across requests (0–100%).",
                  errors.repeatedPrefixPercent,
                )}
                onChange={(event) =>
                  onChange(
                    entry.id,
                    "repeatedPrefixPercent",
                    event.target.value,
                  )
                }
                onBlur={() => onBlur(entry.id, "repeatedPrefixPercent")}
                className={`${getInputClassName(Boolean(errors.repeatedPrefixPercent))} pr-9`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs text-slate-400"
              >
                %
              </span>
            </div>
          </WorkloadFormField>

          <WorkloadFormField
            id={batchPercentId}
            label="Requests that can wait up to 24 hours (%)"
            hint="Share of traffic eligible for asynchronous processing (0–100%)."
            error={errors.batchEligiblePercent}
            className="md:col-span-2 lg:col-span-2"
          >
            <div className="relative max-w-sm">
              <input
                id={batchPercentId}
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                value={entry.batchEligiblePercent}
                placeholder="0"
                aria-invalid={Boolean(errors.batchEligiblePercent)}
                aria-describedby={getFieldDescribedBy(
                  batchPercentId,
                  "Share of traffic eligible for asynchronous processing (0–100%).",
                  errors.batchEligiblePercent,
                )}
                onChange={(event) =>
                  onChange(
                    entry.id,
                    "batchEligiblePercent",
                    event.target.value,
                  )
                }
                onBlur={() => onBlur(entry.id, "batchEligiblePercent")}
                className={`${getInputClassName(Boolean(errors.batchEligiblePercent))} pr-9`}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs text-slate-400"
              >
                %
              </span>
            </div>
          </WorkloadFormField>
        </div>

        <fieldset
          aria-describedby={
            errors.qualityRequirement ? qualityErrorId : undefined
          }
          className="space-y-3 border-t border-slate-800/80 pt-5"
        >
          <legend className="text-sm font-medium text-slate-200">
            Quality requirement
            <span aria-hidden="true" className="ml-1 text-teal-400">
              *
            </span>
          </legend>

          <div className="grid gap-3 md:grid-cols-3">
            {QUALITY_REQUIREMENT_OPTIONS.map((option) => {
              const isSelected = entry.qualityRequirement === option.value;
              const optionId = `${baseId}-quality-${option.value.replace(/\s+/g, "-")}`;

              return (
                <label
                  key={option.value}
                  htmlFor={optionId}
                  className={[
                    "flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors",
                    isSelected
                      ? "border-teal-400/60 bg-teal-400/10"
                      : "border-slate-800 bg-[#070E1C]/80 hover:border-slate-700",
                  ].join(" ")}
                >
                  <input
                    id={optionId}
                    type="radio"
                    name={`${baseId}-qualityRequirement`}
                    value={option.value}
                    checked={isSelected}
                    onChange={(event) =>
                      onChange(
                        entry.id,
                        "qualityRequirement",
                        event.target.value,
                      )
                    }
                    onBlur={() => onBlur(entry.id, "qualityRequirement")}
                    className="mt-1 h-4 w-4 accent-teal-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  />
                  <span>
                    <span className="block text-sm font-medium text-white">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-slate-400">
                      {option.description}
                    </span>
                  </span>
                </label>
              );
            })}
          </div>

          {errors.qualityRequirement ? (
            <p
              id={qualityErrorId}
              role="alert"
              className="text-xs font-medium text-rose-300"
            >
              {errors.qualityRequirement}
            </p>
          ) : null}
        </fieldset>
      </div>
    </section>
  );
}
