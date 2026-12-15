import { BarChart3, FileText, Sparkles } from "lucide-react";
import { HOW_IT_WORKS_STEPS, type HowItWorksStep } from "@/data/landing";
import { SectionHeader } from "./SectionHeader";

const STEP_ICONS: Record<HowItWorksStep["iconName"], typeof FileText> = {
  describe: FileText,
  analyze: BarChart3,
  discover: Sparkles,
};

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative border-t border-slate-800/70 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-teal-500/[0.04] to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="how-it-works-heading"
          eyebrow="How It Works"
          title="Three steps from raw token spend to clear savings"
          description="Go from opaque LLM invoices to a prioritized optimization plan grounded in your workload's quality and latency constraints."
        />

        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => {
            const Icon = STEP_ICONS[item.iconName];

            return (
              <li
                key={item.step}
                className="relative flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-gradient-to-b from-slate-900/70 to-[#080F1E] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-400/10 text-teal-300"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold tracking-widest text-teal-300/90">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-4">
                  <span className="text-xs font-medium text-emerald-300">
                    {item.highlight}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
