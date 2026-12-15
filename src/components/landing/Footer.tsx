import { NAV_LINKS, OPTIMIZATION_FEATURES, SUPPORTED_PROVIDERS } from "@/data/landing";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#040811] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              LLM cost optimization for engineering and FinOps teams. Find
              right-sized models, caching wins, and routing strategies without
              compromising required quality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="rounded text-slate-400 transition-colors hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#providers"
                    className="rounded text-slate-400 transition-colors hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    Providers
                  </a>
                </li>
                <li>
                  <a
                    href="#preview"
                    className="rounded text-slate-400 transition-colors hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                  >
                    Sample Preview
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
                Capabilities
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {OPTIMIZATION_FEATURES.map((feature) => (
                  <li key={feature.id}>
                    <a
                      href="#features"
                      className="rounded text-slate-400 transition-colors hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                    >
                      {feature.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
                Providers
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                {SUPPORTED_PROVIDERS.map((provider) => (
                  <li key={provider.name}>
                    <a
                      href="#providers"
                      className="rounded transition-colors hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
                    >
                      {provider.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2026 TokenTrim. All rights reserved.</p>
          <p>
            Dashboard figures displayed on this page are illustrative sample
            values, not calculated results.
          </p>
        </div>
      </div>
    </footer>
  );
}
