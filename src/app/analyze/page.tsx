import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import { BrandLogo } from "@/components/landing/BrandLogo";
import { WorkloadAnalyzer } from "@/components/workload/WorkloadAnalyzer";

export const metadata: Metadata = {
  title: "Workload Analyzer — TokenTrim",
  description:
    "Configure and validate your LLM workloads across OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, and Groq.",
};

export default function AnalyzePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050A14] text-slate-50">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-teal-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#050A14]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <nav aria-label="Analyzer navigation" className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-teal-400/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 sm:text-sm"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4 text-teal-300" />
              Back to Home
            </Link>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        className="relative flex-1 overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[840px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(20,184,166,0.12),rgba(16,185,129,0.04)_45%,transparent_75%)] blur-2xl"
        />

        <div className="mx-auto max-w-5xl">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
              <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5" />
              Workload Input
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Workload Analyzer
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Add each LLM workload with its provider, model, monthly request
              volume, token averages, task profile, and flexibility parameters.
              Entries are validated with Zod and saved in your browser.
            </p>
          </div>

          <WorkloadAnalyzer />
        </div>
      </main>
    </div>
  );
}
