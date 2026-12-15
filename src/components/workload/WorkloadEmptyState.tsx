import { Layers, Plus } from "lucide-react";

interface WorkloadEmptyStateProps {
  onAddWorkload: () => void;
}

export function WorkloadEmptyState({ onAddWorkload }: WorkloadEmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-700/90 bg-[#0B1324]/70 px-6 py-14 text-center">
      <div
        aria-hidden="true"
        className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-400/10 text-teal-300"
      >
        <Layers className="h-6 w-6" />
      </div>

      <h2 className="mt-5 text-lg font-semibold text-white">
        No workloads added yet
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
        Add one or more LLM workloads with provider, model, token volume, and
        latency flexibility details to prepare your configuration.
      </p>

      <button
        type="button"
        onClick={onAddWorkload}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition-all hover:from-teal-300 hover:to-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A14]"
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
        Add First Workload
      </button>
    </div>
  );
}
