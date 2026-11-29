import { useState } from 'react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import type { ForecastPoint } from '../types/airwise';

interface ForecastChartCardProps {
  forecast: ForecastPoint[];
}

export function ForecastChartCard({ forecast }: ForecastChartCardProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);

  const width = 560;
  const height = 220;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 22;
  const padBottom = 34;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  const minAqi = 80;
  const maxAqi = 230;

  const points = forecast.map((pt, i) => {
    const x = padLeft + (i / Math.max(1, forecast.length - 1)) * chartW;
    const y = padTop + (1 - (pt.aqi - minAqi) / (maxAqi - minAqi)) * chartH;
    return { ...pt, x, y };
  });

  // Build smooth SVG cubic curve path
  const linePath = points.reduce((acc, pt, i, arr) => {
    if (i === 0) return `M ${pt.x} ${pt.y}`;
    const prev = arr[i - 1];
    const cx1 = prev.x + (pt.x - prev.x) * 0.45;
    const cx2 = pt.x - (pt.x - prev.x) * 0.45;
    return `${acc} C ${cx1} ${prev.y}, ${cx2} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${padTop + chartH} L ${points[0].x} ${padTop + chartH} Z`
      : '';

  const activePoint = points[hoveredIdx] ?? points[0];
  const peakPoint = forecast.reduce((best, p) => (p.aqi > best.aqi ? p : best), forecast[0]);
  const cleanPoint = forecast.reduce((best, p) => (p.aqi < best.aqi ? p : best), forecast[0]);

  return (
    <section
      id="forecast"
      className="glass-surface h-full rounded-3xl p-5 sm:p-7 flex flex-col justify-between"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-white">24-Hour AQI Forecast</h2>
            <p className="text-xs text-slate-400">
              Scrub along hours to inspect valley inversion & wind dispersion
            </p>
          </div>

          <div className="text-right shrink-0">
            <span className="font-mono-tabular text-2xl font-bold text-orange-300">
              {activePoint.aqi}
            </span>
            <p className="text-[11px] text-slate-400 tabular-nums">
              {activePoint.hourLabel} · {activePoint.tempC}°C
            </p>
          </div>
        </div>

        {/* SVG Line Chart with Gradient Fill */}
        <div className="relative rounded-2xl border border-white/[0.07] bg-[#070C1A]/80 p-3">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-auto w-full touch-pan-y"
            role="img"
            aria-label="24-hour Guwahati AQI forecast line chart"
          >
            <defs>
              <linearGradient id="forecastAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#0A0F1E" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="forecastStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF6B2C" />
                <stop offset="45%" stopColor="#EF4444" />
                <stop offset="80%" stopColor="#FACC15" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
            </defs>

            {/* Horizontal reference gridlines */}
            {[100, 150, 200].map((val) => {
              const y = padTop + (1 - (val - minAqi) / (maxAqi - minAqi)) * chartH;
              return (
                <g key={val}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke="rgba(148, 163, 184, 0.12)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={padLeft - 8}
                    y={y + 3}
                    textAnchor="end"
                    fill="rgba(148, 163, 184, 0.6)"
                    fontSize="10"
                    className="font-mono-tabular"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Area fill & stroke */}
            <path d={areaPath} fill="url(#forecastAreaGrad)" />
            <path
              d={linePath}
              fill="none"
              stroke="url(#forecastStrokeGrad)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Active scrubber guide & node */}
            {activePoint && (
              <g>
                <line
                  x1={activePoint.x}
                  y1={padTop}
                  x2={activePoint.x}
                  y2={padTop + chartH}
                  stroke="rgba(255, 255, 255, 0.22)"
                  strokeWidth="1"
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.y}
                  r="6"
                  fill="#0A0F1E"
                  stroke="#FB923C"
                  strokeWidth="3"
                />
              </g>
            )}

            {/* Interactive scrub hit zones + X labels */}
            {points.map((pt, i) => {
              const stepW = chartW / Math.max(1, points.length - 1);
              return (
                <g key={pt.hourLabel}>
                  {i % 2 === 0 && (
                    <text
                      x={pt.x}
                      y={height - 10}
                      textAnchor="middle"
                      fill={hoveredIdx === i ? '#F8FAFC' : 'rgba(148, 163, 184, 0.65)'}
                      fontSize="10"
                      className="font-mono-tabular"
                    >
                      {pt.hourLabel}
                    </text>
                  )}
                  <rect
                    x={pt.x - stepW / 2}
                    y={0}
                    width={stepW}
                    height={height}
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIdx(i)}
                    onClick={() => setHoveredIdx(i)}
                  />
                </g>
              );
            })}
          </svg>

          {/* Active hour insight bar */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-2.5 px-1 text-xs">
            <span className="text-slate-200">{activePoint.dispersionNote}</span>
            <span className="font-mono-tabular text-slate-400">
              PM2.5 ~{activePoint.pm25} µg/m³
            </span>
          </div>
        </div>
      </div>

      {/* Peak vs Cleanest Window summary */}
      <div className="mt-4 grid grid-cols-2 gap-3 pt-1">
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-red-300">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Peak Haze</span>
          </div>
          <p className="mt-1 font-mono-tabular text-lg font-semibold text-white">
            {peakPoint.aqi} AQI
          </p>
          <p className="text-[11px] text-slate-400 tabular-nums">Around {peakPoint.hourLabel} tonight</p>
        </div>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
          <div className="flex items-center gap-1.5 text-xs text-emerald-300">
            <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Cleanest Window</span>
          </div>
          <p className="mt-1 font-mono-tabular text-lg font-semibold text-white">
            {cleanPoint.aqi} AQI
          </p>
          <p className="text-[11px] text-slate-400 tabular-nums">Around {cleanPoint.hourLabel} tomorrow</p>
        </div>
      </div>
    </section>
  );
}
