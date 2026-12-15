import { Info, Sparkles, TrendingDown } from "lucide-react";
import { SAMPLE_DASHBOARD_METRICS } from "@/data/landing";
import { formatUsd } from "@/lib/format";

export function DashboardPreview() {
  const {
    monthlySpendUsd,
    optimizedSpendUsd,
    potentialSavingsUsd,
    savingsPercent,
    rows,
  } = SAMPLE_DASHBOARD_METRICS;

  return (
    <section
      id="preview"
      aria-labelledby="dashboard-preview-heading"
      className="relative mx-auto mt-14 max-w-5xl"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-2xl bg-gradient-to-r from-teal-500/20 via-emerald-400/10 to-cyan-500/20 blur-xl"
      />

      <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0B1324]/95 shadow-2xl shadow-black/50">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 bg-[#080F1E] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            </span>
            <h2
              id="dashboard-preview-heading"
              className="ml-2 text-xs font-medium tracking-wide text-slate-300 uppercase"
            >
              Cost Optimization Overview
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 px-2.5 py-0.5 text-xs font-medium text-teal-300">
            <Sparkles aria-hidden="true" className="h-3 w-3" />
            Illustrative Sample Preview
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-4 text-left">
              <p className="text-xs font-medium text-slate-400">
                Sample Monthly Spend
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {formatUsd(monthlySpendUsd, { maximumFractionDigits: 0 })}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Baseline unoptimized routing
              </p>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-slate-900/55 p-4 text-left">
              <p className="text-xs font-medium text-slate-400">
                Illustrative Optimized Spend
              </p>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-teal-300 sm:text-3xl">
                {formatUsd(optimizedSpendUsd, { maximumFractionDigits: 0 })}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                With quality thresholds preserved
              </p>
            </div>

            <div className="rounded-xl border border-emerald-400/30 bg-gradient-to-br from-emerald-500/15 to-teal-500/10 p-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-emerald-200">
                  Potential Monthly Savings
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-300">
                  <TrendingDown aria-hidden="true" className="h-3 w-3" />
                  {savingsPercent}%
                </span>
              </div>
              <p className="mt-2 font-mono text-2xl font-semibold tracking-tight text-emerald-300 sm:text-3xl">
                {formatUsd(potentialSavingsUsd, { maximumFractionDigits: 0 })}
              </p>
              <p className="mt-1 text-xs text-emerald-200/80">
                Projected example reduction
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-slate-800/90 bg-[#080F1E]/80 p-4 sm:p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-medium text-slate-200">
                Sample Opportunity Breakdown
              </h3>
              <span className="text-xs text-slate-400">
                Illustrative workload scenarios
              </span>
            </div>

            <div className="space-y-4">
              {rows.map((row) => (
                <div
                  key={row.workload}
                  className="rounded-lg border border-slate-800/70 bg-slate-900/40 p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <div>
                      <p className="font-medium text-white">{row.workload}</p>
                      <p className="text-xs text-teal-300/90">{row.strategy}</p>
                    </div>
                    <div className="text-right font-mono text-xs sm:text-sm">
                      <span className="text-slate-400 line-through">
                        {formatUsd(row.currentMonthlyUsd, {
                          maximumFractionDigits: 0,
                        })}
                      </span>
                      <span aria-hidden="true" className="mx-2 text-slate-600">
                        →
                      </span>
                      <span className="font-semibold text-emerald-300">
                        {formatUsd(row.optimizedMonthlyUsd, {
                          maximumFractionDigits: 0,
                        })}
                      </span>
                      <span className="ml-2 text-slate-400">/mo</span>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400"
                      style={{ width: `${row.sharePercent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 text-left text-xs text-slate-400">
            <Info
              aria-hidden="true"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400"
            />
            <span>
              Sample figures shown above are for illustration only and do not
              represent calculated results for your workload.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
