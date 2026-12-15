import { Clock, Database, Layers, Route } from "lucide-react";
import { OPTIMIZATION_FEATURES, type FeatureItem } from "@/data/landing";
import { SectionHeader } from "./SectionHeader";

const FEATURE_ICONS: Record<FeatureItem["iconName"], typeof Layers> = {
  downgrade: Layers,
  caching: Database,
  batch: Clock,
  routing: Route,
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="border-t border-slate-800/70 bg-[#070D1B]/80 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="features-heading"
          eyebrow="Optimization Levers"
          title="Every proven lever to trim LLM spend"
          description="TokenTrim evaluates four complementary cost-reduction strategies so your team captures savings across both interactive and batch AI workloads."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {OPTIMIZATION_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.iconName];

            return (
              <article
                key={feature.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900/65 to-[#080F1E] p-7 transition-colors hover:border-teal-400/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-300"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-teal-400/20 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
                      {feature.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-slate-800/80 pt-4 text-xs font-medium text-teal-300">
                  {feature.outcome}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
