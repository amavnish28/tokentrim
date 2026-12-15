import Link from "next/link";
import { ArrowRight, Compass, Sparkles } from "lucide-react";
import { DashboardPreview } from "./DashboardPreview";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden px-4 pt-16 pb-20 sm:px-6 sm:pt-24 sm:pb-28 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[520px] w-[960px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.16),rgba(16,185,129,0.06)_45%,transparent_75%)] blur-2xl"
      />

      <div className="mx-auto max-w-4xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3.5 py-1.5 text-xs font-medium text-teal-300">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          LLM Cost Optimization Platform
        </div>

        <h1
          id="hero-heading"
          className="mt-6 bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl lg:text-[4rem] lg:leading-[1.08]"
        >
          Stop Overpaying for AI.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          TokenTrim analyzes your LLM workloads to surface cheaper models,
          caching gains, and smarter routing opportunities—cutting token spend
          without sacrificing the output quality your product requires.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <Link
            href="/analyze"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-400 to-emerald-400 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition-all hover:from-teal-300 hover:to-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A14] sm:w-auto"
          >
            Analyze My Workload
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>

          <a
            href="#features"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-teal-400/40 hover:bg-slate-800/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A14] sm:w-auto"
          >
            <Compass aria-hidden="true" className="h-4 w-4 text-teal-300" />
            Explore Features
          </a>
        </div>
      </div>

      <DashboardPreview />
    </section>
  );
}
