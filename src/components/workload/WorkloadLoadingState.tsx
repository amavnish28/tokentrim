export function WorkloadLoadingState() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading saved workloads"
      className="space-y-6"
    >
      <div className="rounded-2xl border border-slate-800/90 bg-[#0B1324]/90 p-6">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="h-5 w-40 animate-pulse rounded bg-slate-800" />
          <div className="h-8 w-24 animate-pulse rounded-lg bg-slate-800" />
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <div className="h-4 w-28 animate-pulse rounded bg-slate-800" />
              <div className="h-10 w-full animate-pulse rounded-lg bg-slate-800/80" />
            </div>
          ))}
        </div>
      </div>
      <p className="text-center text-xs text-slate-400">
        Loading saved workload configuration…
      </p>
    </div>
  );
}
