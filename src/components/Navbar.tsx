import { Flag } from 'lucide-react';

interface NavbarProps {
  onOpenReport: () => void;
}

export function Navbar({ onOpenReport }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#0A0F1E]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#overview"
          className="text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 rounded-md"
        >
          AirWise Guwahati
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a
            href="#overview"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            Overview
          </a>
          <a
            href="#hotspots"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            Hotspots
          </a>
          <a
            href="#forecast"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            Forecast
          </a>
          <a
            href="#clean-route"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white hover:underline underline-offset-4"
          >
            Clean Route
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-orange-500/15 px-4 py-2 text-xs font-medium text-orange-200 border border-orange-400/30 transition-all duration-150 hover:bg-orange-500/25 hover:text-white active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Report Issue</span>
          </button>
        </div>
      </div>
    </header>
  );
}
