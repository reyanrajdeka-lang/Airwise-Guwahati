import { useEffect, useState } from 'react';
import { CloudFog, Droplets, RefreshCw, Wind } from 'lucide-react';
import type { GuwahatiHotspot, PollutantReading } from '../types/airwise';

interface HeroAqiCardProps {
  aqi: number;
  status: string;
  pm25: number;
  mainPollutantText: string;
  weather: {
    tempC: number;
    condition: string;
    humidity: number;
    windSpeedKmh: number;
    windDir: string;
  };
  pollutants: PollutantReading[];
  activeStation: GuwahatiHotspot | null;
  onResetStation: () => void;
  onSyncLive: () => void;
}

function getToneColors(aqi: number) {
  if (aqi > 200) {
    return {
      ringStroke: '#EF4444',
      ringGlow: 'rgba(239, 68, 68, 0.45)',
      accentText: 'text-red-300',
      statusBg: 'bg-red-500/15 border-red-400/35 text-red-200',
      gradientStart: '#FF5A1F',
      gradientEnd: '#EF4444',
    };
  }
  if (aqi > 100) {
    return {
      ringStroke: '#FF6B2C',
      ringGlow: 'rgba(255, 90, 31, 0.45)',
      accentText: 'text-orange-300',
      statusBg: 'bg-orange-500/15 border-orange-400/35 text-orange-200',
      gradientStart: '#FFB020',
      gradientEnd: '#FF4D29',
    };
  }
  return {
    ringStroke: '#EAB308',
    ringGlow: 'rgba(234, 179, 8, 0.35)',
    accentText: 'text-amber-300',
    statusBg: 'bg-amber-500/15 border-amber-400/35 text-amber-200',
    gradientStart: '#FACC15',
    gradientEnd: '#F97316',
  };
}

function getBarColor(tone: PollutantReading['tone']): string {
  switch (tone) {
    case 'red':
      return 'bg-gradient-to-r from-orange-500 to-red-500';
    case 'orange':
      return 'bg-gradient-to-r from-amber-400 to-orange-500';
    case 'yellow':
      return 'bg-gradient-to-r from-yellow-400 to-amber-500';
    case 'emerald':
      return 'bg-gradient-to-r from-emerald-400 to-teal-400';
  }
}

export function GreetingHeader({
  weather,
  onSyncLive,
}: {
  weather: HeroAqiCardProps['weather'];
  onSyncLive: () => void;
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  const istDateTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
          Good Evening, Guwahati
        </h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-300">
          <span className="tabular-nums">{istDateTime} IST</span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="inline-flex items-center gap-1.5">
            <CloudFog className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
            <span className="tabular-nums">{weather.tempC}°C {weather.condition}</span>
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Droplets className="h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
            <span className="tabular-nums">{weather.humidity}% Humidity</span>
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="inline-flex items-center gap-1.5">
            <Wind className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            <span className="tabular-nums">{weather.windSpeedKmh} km/h {weather.windDir}</span>
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSyncLive}
        className="inline-flex min-h-[44px] items-center gap-2 self-start sm:self-auto rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.08] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
      >
        <RefreshCw className="h-3.5 w-3.5 text-orange-300" aria-hidden="true" />
        <span>Sync OpenAQ</span>
      </button>
    </div>
  );
}

export function HeroAqiCard({
  aqi,
  status,
  pm25,
  mainPollutantText,
  pollutants,
  activeStation,
  onResetStation,
}: Omit<HeroAqiCardProps, 'weather' | 'onSyncLive'>) {
  const [displayAqi, setDisplayAqi] = useState(0);

  // Smooth animated AQI count-up
  useEffect(() => {
    let frameId = 0;
    const startVal = displayAqi === 0 ? Math.max(0, aqi - 65) : displayAqi;
    const startTime = performance.now();
    const duration = 680;

    const tick = (t: number) => {
      const progress = Math.min(1, (t - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayAqi(Math.round(startVal + (aqi - startVal) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [aqi]);

  const palette = getToneColors(aqi);
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const normalizedProgress = Math.min(0.95, Math.max(0.15, aqi / 300));
  const strokeDashoffset = circumference * (1 - normalizedProgress);

  return (
    <section id="overview" className="h-full">
      {/* Hero AQI Glass Card */}
      <div className="glass-hero relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-8 shadow-2xl shadow-black/40">
        {/* Ambient corner glow */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full blur-3xl opacity-40"
          style={{ background: palette.ringGlow }}
          aria-hidden="true"
        />

        <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
          {/* Breathing Circular AQI Gauge */}
          <div className="relative flex h-48 w-48 shrink-0 items-center justify-center sm:h-52 sm:w-52">
            {/* Outer breathing aura ring */}
            <div
              className="animate-gauge-breathe absolute inset-2 rounded-full blur-xl"
              style={{
                background: `radial-gradient(circle, ${palette.ringGlow} 0%, transparent 70%)`,
              }}
              aria-hidden="true"
            />

            <svg
              viewBox="0 0 200 200"
              className="relative h-full w-full -rotate-90"
              role="img"
              aria-label={`Guwahati Air Quality Index ${aqi}, ${status}`}
            >
              <defs>
                <linearGradient id="aqiGaugeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={palette.gradientStart} />
                  <stop offset="100%" stopColor={palette.gradientEnd} />
                </linearGradient>
              </defs>

              {/* Track */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="12"
              />

              {/* Breathing active progress arc */}
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="url(#aqiGaugeGrad)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="animate-gauge-breathe transition-[stroke-dashoffset] duration-700 ease-out"
              />
            </svg>

            {/* Center Telemetry */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[11px] font-medium tracking-wider text-slate-400">
                US / IN AQI
              </span>
              <span className="font-mono-tabular text-5xl font-bold tracking-tight text-white sm:text-6xl leading-none mt-1">
                {displayAqi}
              </span>
              <span className={`mt-1.5 text-xs font-semibold tracking-wider uppercase ${palette.accentText}`}>
                {status.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Right Narrative + Main Pollutant */}
          <div className="flex-1 text-center sm:text-left space-y-3">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <span
                className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-semibold tracking-wide ${palette.statusBg}`}
              >
                {status.toUpperCase()} AIR QUALITY
              </span>
              {activeStation ? (
                <button
                  type="button"
                  onClick={onResetStation}
                  className="text-xs font-medium text-slate-300 underline decoration-slate-500 underline-offset-4 hover:text-white min-h-[36px] px-1"
                >
                  Viewing {activeStation.name} · Reset to City Avg
                </button>
              ) : (
                <span className="text-xs text-slate-400">Guwahati City Composite</span>
              )}
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white sm:text-2xl [text-wrap:balance]">
                {activeStation ? `${activeStation.name} Hotspot` : mainPollutantText}
              </h2>
              <p className="mt-1 text-sm text-slate-300 leading-relaxed max-w-lg">
                {activeStation
                  ? `${activeStation.dominantSource}. ${activeStation.windNote}.`
                  : 'Calm evening wind is trapping fine particulate matter along GS Road and central commercial corridors.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 pt-1 text-sm">
              <div>
                <span className="text-slate-400">PM2.5 </span>
                <span className="font-mono-tabular font-semibold text-white">{pm25} µg/m³</span>
              </div>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <div>
                <span className="text-slate-400">Primary Driver </span>
                <span className="font-medium text-orange-200">
                  {activeStation ? activeStation.locality : 'Traffic & Road Dust'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Small Pollutant Cards with Mini Bars */}
        <div className="relative mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {pollutants.map((item) => {
            const pct = Math.min(100, Math.max(12, Math.round((item.value / (item.safeLimit * 2.4)) * 100)));
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-colors hover:bg-white/[0.06]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-slate-300">{item.label}</span>
                  <span className="text-[11px] text-slate-400 truncate">{item.status}</span>
                </div>
                <div className="mt-2 flex items-baseline gap-1">
                  <span className="font-mono-tabular text-xl font-semibold text-white">
                    {item.value}
                  </span>
                  <span className="text-[11px] text-slate-400">{item.unit}</span>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getBarColor(item.tone)}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
