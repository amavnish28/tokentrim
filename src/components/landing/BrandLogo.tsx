import Link from "next/link";
import { Scissors } from "lucide-react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A14] ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-teal-400/30 bg-gradient-to-br from-teal-400/20 to-emerald-500/15 shadow-sm shadow-teal-500/10"
      >
        <Scissors className="h-4.5 w-4.5 text-teal-300" />
      </span>
      <span className="text-lg font-semibold tracking-tight text-white">
        Token<span className="text-teal-400">Trim</span>
      </span>
    </Link>
  );
}
