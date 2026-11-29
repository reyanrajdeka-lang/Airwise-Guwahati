import { ArrowRightLeft, Clock, Leaf, Route } from 'lucide-react';
import type { GuwahatiHotspot, RouteComparison } from '../types/airwise';

interface CleanRouteFinderProps {
  hotspots: GuwahatiHotspot[];
  fromId: string;
  toId: string;
  onChangeFrom: (id: string) => void;
  onChangeTo: (id: string) => void;
  onSwap: () => void;
  comparison: RouteComparison;
  showOnMap: boolean;
  onToggleMapOverlay: () => void;
}

export function CleanRouteFinder({
  hotspots,
  fromId,
  toId,
  onChangeFrom,
  onChangeTo,
  onSwap,
  comparison,
  showOnMap,
  onToggleMapOverlay,
}: CleanRouteFinderProps) {
  const isSame = fromId === toId;

  return (
    <section id="clean-route" className="glass-surface rounded-3xl p-5 sm:p-7 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Clean Route Finder</h2>
          <p className="text-xs text-slate-400">
            Compare low-exposure riverfront & green corridors against busy arterial roads
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleMapOverlay}
          className={`inline-flex min-h-[40px] items-center gap-2 self-start sm:self-auto rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
            showOnMap
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
              : 'border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]'
          }`}
        >
          <Route className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{showOnMap ? 'Showing on Map' : 'Show on Map'}</span>
        </button>
      </div>

      {/* From -> To Controls */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <div>
          <label htmlFor="route-from" className="block text-xs font-medium text-slate-300 mb-1.5">
            From
          </label>
          <select
            id="route-from"
            value={fromId}
            onChange={(e) => onChangeFrom(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070C1A] px-3.5 py-2.5 text-sm text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
          >
            {hotspots.map((spot) => (
              <option key={spot.id} value={spot.id}>
                {spot.name} (AQI {spot.aqi})
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={onSwap}
          aria-label="Swap origin and destination"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          <ArrowRightLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div>
          <label htmlFor="route-to" className="block text-xs font-medium text-slate-300 mb-1.5">
            To
          </label>
          <select
            id="route-to"
            value={toId}
            onChange={(e) => onChangeTo(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070C1A] px-3.5 py-2.5 text-sm text-white focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-400/30"
          >
            {hotspots.map((spot) => (
              <option key={spot.id} value={spot.id}>
                {spot.name} (AQI {spot.aqi})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 2 Routes Comparison */}
      {isSame ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 text-center text-sm text-slate-300">
          Select two different Guwahati localities to compare clean-air vs arterial commute routes.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Route 1: Clean Air Corridor */}
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.07] p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                  <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Recommended · {comparison.exposureReductionPct}% Less PM2.5</span>
                </div>
                <h3 className="mt-1 text-base font-semibold text-white">
                  {comparison.cleanRoute.title}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">{comparison.cleanRoute.via}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono-tabular text-2xl font-bold text-emerald-300">
                  {comparison.cleanRoute.avgAqi}
                </span>
                <p className="text-[11px] text-emerald-200/80">Avg AQI</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-emerald-400/15 pt-3 text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                {comparison.cleanRoute.durationMin} min
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">{comparison.cleanRoute.distanceKm} km</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums text-emerald-200">
                {comparison.aqiSaved} AQI points cleaner
              </span>
            </div>
          </div>

          {/* Route 2: Fastest Arterial Route */}
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-orange-300">
                  Direct Traffic Route
                </div>
                <h3 className="mt-1 text-base font-semibold text-white">
                  {comparison.standardRoute.title}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">{comparison.standardRoute.via}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="font-mono-tabular text-2xl font-bold text-orange-300">
                  {comparison.standardRoute.avgAqi}
                </span>
                <p className="text-[11px] text-slate-400">Avg AQI</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-white/[0.07] pt-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {comparison.standardRoute.durationMin} min
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="tabular-nums">{comparison.standardRoute.distanceKm} km</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>{comparison.standardRoute.highlightNote}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
