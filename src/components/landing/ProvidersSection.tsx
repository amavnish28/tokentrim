import { Cpu } from "lucide-react";
import { SUPPORTED_PROVIDERS } from "@/data/landing";
import { SectionHeader } from "./SectionHeader";

export function ProvidersSection() {
  return (
    <section
      id="providers"
      aria-labelledby="providers-heading"
      className="border-t border-slate-800/70 bg-[#070D1B]/80 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          id="providers-heading"
          eyebrow="Supported Providers"
          title="Compare models across leading AI providers"
          description="Evaluate token rates, caching support, and latency profiles side by side without vendor lock-in."
        />

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUPPORTED_PROVIDERS.map((provider) => (
            <li
              key={provider.name}
              className="group rounded-2xl border border-slate-800/90 bg-slate-900/45 p-6 transition-colors hover:border-teal-400/35 hover:bg-slate-900/75"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-teal-400/20 bg-teal-400/10 text-teal-300"
                  >
                    <Cpu className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {provider.name}
                  </h3>
                </div>
                <span className="rounded-full border border-slate-700/80 bg-slate-800/70 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                  {provider.category}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {provider.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
