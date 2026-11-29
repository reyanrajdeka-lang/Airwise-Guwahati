import { MapPin, Navigation } from 'lucide-react';
import type { GuwahatiHotspot, HotspotColorTone, RouteComparison } from '../types/airwise';

interface GuwahatiMapCardProps {
  hotspots: GuwahatiHotspot[];
  selectedStationId: string | null;
  onSelectStation: (station: GuwahatiHotspot) => void;
  routeComparison: RouteComparison;
  showRouteOnMap: boolean;
}

function getHotspotColor(tone: HotspotColorTone) {
  switch (tone) {
    case 'red':
      return {
        core: '#EF4444',
        ring: 'rgba(239, 68, 68, 0.45)',
        text: 'text-red-200',
        badge: 'bg-red-500/20 border-red-400/40 text-red-200',
      };
    case 'orange':
      return {
        core: '#F97316',
        ring: 'rgba(249, 115, 22, 0.42)',
        text: 'text-orange-200',
        badge: 'bg-orange-500/20 border-orange-400/40 text-orange-200',
      };
    case 'yellow':
    default:
      return {
        core: '#EAB308',
        ring: 'rgba(234, 179, 8, 0.38)',
        text: 'text-amber-200',
        badge: 'bg-amber-500/20 border-amber-400/40 text-amber-200',
      };
  }
}

function pointsToQuadraticPath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return '';
  if (points.length === 2) {
    return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
  }
  const [start, mid, end] = points;
  return `M ${start.x} ${start.y} Q ${mid.x} ${mid.y} ${end.x} ${end.y}`;
}

export function GuwahatiMapCard({
  hotspots,
  selectedStationId,
  onSelectStation,
  routeComparison,
  showRouteOnMap,
}: GuwahatiMapCardProps) {
  const activeSpot =
    hotspots.find((h) => h.id === selectedStationId) ?? hotspots[0];

  const cleanPath = pointsToQuadraticPath(routeComparison.cleanRoute.pathPoints);
  const fastPath = pointsToQuadraticPath(routeComparison.standardRoute.pathPoints);

  return (
    <section
      id="hotspots"
      className="glass-surface h-full rounded-3xl p-5 sm:p-7 flex flex-col justify-between"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Guwahati Hotspot Grid</h2>
          <p className="text-xs text-slate-400">
            Tap any of the 6 OpenAQ-calibrated nodes to inspect local pollutant sources
          </p>
        </div>

        {/* Clean unboxed legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500" aria-hidden="true" />
            <span>Very Poor (&gt;200)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-orange-500" aria-hidden="true" />
            <span>Poor (101–200)</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-500" aria-hidden="true" />
            <span>Moderate (≤100)</span>
          </span>
        </div>
      </div>

      {/* Interactive Geospatial Map SVG */}
      <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#070C1A]">
        <svg
          viewBox="0 0 800 440"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive air quality hotspot map of Guwahati along the Brahmaputra River"
        >
          <defs>
            <linearGradient id="brahmaputraGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.14)" />
              <stop offset="50%" stopColor="rgba(14, 165, 233, 0.24)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0.12)" />
            </linearGradient>
            <radialGradient id="mapVignette" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="rgba(30, 41, 59, 0.18)" />
              <stop offset="100%" stopColor="rgba(7, 12, 26, 0.9)" />
            </radialGradient>
            <pattern id="geoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(148, 163, 184, 0.06)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          <rect width="800" height="440" fill="url(#geoGrid)" />
          <rect width="800" height="440" fill="url(#mapVignette)" />

          {/* Hill contours: Nilachal / Kamakhya & Meghalaya foothills */}
          <path
            d="M 165 255 Q 205 225 235 268 Q 205 305 165 255 Z"
            fill="rgba(52, 211, 153, 0.06)"
            stroke="rgba(52, 211, 153, 0.18)"
            strokeWidth="1"
          />
          <path
            d="M 465 392 Q 615 352 770 405 L 770 436 L 465 436 Z"
            fill="rgba(52, 211, 153, 0.05)"
            stroke="rgba(52, 211, 153, 0.12)"
            strokeWidth="1"
          />

          {/* Brahmaputra River channel */}
          <path
            d="M -20 175 C 120 148, 250 105, 410 112 C 555 118, 675 95, 820 72 L 820 128 C 670 155, 550 172, 410 165 C 250 158, 125 198, -20 225 Z"
            fill="url(#brahmaputraGrad)"
            stroke="rgba(56, 189, 248, 0.28)"
            strokeWidth="1.2"
          />
          <text
            x="490"
            y="138"
            fill="rgba(125, 211, 252, 0.45)"
            fontSize="11"
            fontWeight="500"
            letterSpacing="4"
          >
            BRAHMAPUTRA RIVER
          </text>

          {/* Saraighat Bridge */}
          <line
            x1="115"
            y1="158"
            x2="132"
            y2="225"
            stroke="rgba(226, 232, 240, 0.35)"
            strokeWidth="3"
            strokeDasharray="4 3"
          />
          <text x="58" y="152" fill="rgba(148, 163, 184, 0.6)" fontSize="10">
            Saraighat Bridge
          </text>

          {/* Major Guwahati Arterial Corridors (GS Road, AT Road, NH-27) */}
          <path
            d="M 132 238 Q 210 220 278 205 L 356 184 Q 418 226 472 274 L 528 344 L 646 368"
            fill="none"
            stroke="rgba(148, 163, 184, 0.22)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 132 238 Q 345 368 646 368"
            fill="none"
            stroke="rgba(148, 163, 184, 0.16)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <text x="415" y="255" fill="rgba(148, 163, 184, 0.55)" fontSize="10">
            GS Road
          </text>
          <text x="355" y="346" fill="rgba(148, 163, 184, 0.48)" fontSize="10">
            NH-27 Bypass
          </text>

          {/* Clean vs Standard Route Overlay */}
          {showRouteOnMap && routeComparison.fromId !== routeComparison.toId && (
            <g>
              <path
                d={fastPath}
                fill="none"
                stroke="rgba(249, 115, 22, 0.65)"
                strokeWidth="3"
                strokeDasharray="6 5"
              />
              <path
                d={cleanPath}
                fill="none"
                stroke="#34D399"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* 6 Pulsing Hotspots */}
          {hotspots.map((spot) => {
            const colors = getHotspotColor(spot.tone);
            const isSelected = activeSpot.id === spot.id;
            const labelOffsetY = spot.id === 'pan-bazaar' ? -26 : 30;

            return (
              <g
                key={spot.id}
                transform={`translate(${spot.mapPos.x}, ${spot.mapPos.y})`}
                onClick={() => onSelectStation(spot)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${spot.name}: AQI ${spot.aqi}, ${spot.status}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStation(spot);
                  }
                }}
              >
                {/* Invisible touch hit-target >= 44px */}
                <circle r="24" fill="transparent" />

                {/* Pulsing radar halo */}
                <circle
                  r="18"
                  fill={colors.ring}
                  className="animate-hotspot-pulse"
                />

                {/* Selection ring */}
                {isSelected && (
                  <circle
                    r="21"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    strokeOpacity="0.85"
                  />
                )}

                {/* Core badge circle */}
                <circle
                  r="14"
                  fill="#0A0F1E"
                  stroke={colors.core}
                  strokeWidth="2.5"
                />
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="700"
                  className="font-mono-tabular"
                >
                  {spot.aqi}
                </text>

                {/* Locality label */}
                <g transform={`translate(0, ${labelOffsetY})`}>
                  <rect
                    x="-50"
                    y="-10"
                    width="100"
                    height="18"
                    rx="6"
                    fill="rgba(10, 15, 30, 0.85)"
                    stroke={isSelected ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.1)'}
                    strokeWidth="1"
                  />
                  <text
                    textAnchor="middle"
                    dy="2.5"
                    fill="#E2E8F0"
                    fontSize="10"
                    fontWeight="500"
                  >
                    {spot.name}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Hotspot Strip + Quick Selector Chips */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/[0.07] pt-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.06]">
            <MapPin className="h-4 w-4 text-orange-300" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-white">{activeSpot.name}</span>
              <span
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                  getHotspotColor(activeSpot.tone).badge
                }`}
              >
                AQI {activeSpot.aqi} · {activeSpot.status}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              {activeSpot.dominantSource} · PM2.5{' '}
              <span className="font-mono-tabular text-white">{activeSpot.pm25} µg/m³</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {showRouteOnMap && routeComparison.fromId !== routeComparison.toId && (
            <span className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
              <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clean route highlighted</span>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
