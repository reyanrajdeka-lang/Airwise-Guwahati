import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Flag, Info } from 'lucide-react';
import {
  computeRouteComparison,
  getInstantAdviceForProfile,
  getOpenAqPayload,
} from './data/guwahatiData';
import type {
  CommunityReport,
  GuwahatiAirQualityPayload,
  GuwahatiHotspot,
  HealthProfileId,
  PersonalizedTip,
  PollutantReading,
} from './types/airwise';
import { Navbar } from './components/Navbar';
import { LoadingShimmer } from './components/LoadingShimmer';
import { GreetingHeader, HeroAqiCard } from './components/HeroAqiCard';
import { HealthAdvicePanel } from './components/HealthAdvicePanel';
import { GuwahatiMapCard } from './components/GuwahatiMapCard';
import { ForecastChartCard } from './components/ForecastChartCard';
import { CleanRouteFinder } from './components/CleanRouteFinder';
import { CommunityReportModal } from './components/CommunityReportModal';
import { AskAirWiseChat } from './components/AskAirWiseChat';

const REPORTS_STORAGE_KEY = 'airwise_guwahati_reports_v1';

const INITIAL_COMMUNITY_REPORTS: CommunityReport[] = [
  {
    id: 'seed-1',
    location: 'Pan Bazaar',
    category: 'Traffic Smoke',
    note: 'Slow diesel bus queue near Cotton University crossing raising haze.',
    createdAt: '24 min ago',
  },
  {
    id: 'seed-2',
    location: 'Beltola',
    category: 'Dust & Construction',
    note: 'Dry road resurfacing dust kicking up along Beltola Tiniali.',
    createdAt: '1 hr ago',
  },
];

export default function App() {
  const [payload, setPayload] = useState<GuwahatiAirQualityPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStation, setSelectedStation] = useState<GuwahatiHotspot | null>(null);

  const [healthProfile, setHealthProfile] = useState<HealthProfileId>('normal');
  const [aiOverrideTips, setAiOverrideTips] = useState<Record<string, PersonalizedTip[]>>({});
  const [isRefreshingAi, setIsRefreshingAi] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Clean Route Finder state
  const [fromId, setFromId] = useState('pan-bazaar');
  const [toId, setToId] = useState('beltola');
  const [showRouteOnMap, setShowRouteOnMap] = useState(true);

  // Community Report state
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [communityReports, setCommunityReports] = useState<CommunityReport[]>(() => {
    try {
      const saved = localStorage.getItem(REPORTS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_COMMUNITY_REPORTS;
  });

  const fetchAirQuality = async () => {
    setIsLoading(true);
    try {
      const [res] = await Promise.all([
        fetch('/api/openaq/guwahati'),
        new Promise((resolve) => setTimeout(resolve, 650)),
      ]);
      if (res.ok) {
        const data = (await res.json()) as GuwahatiAirQualityPayload;
        setPayload(data);
      } else {
        setPayload(getOpenAqPayload());
      }
    } catch {
      setPayload(getOpenAqPayload());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchAirQuality();
  }, []);

  const currentAqi = selectedStation
    ? selectedStation.aqi
    : payload?.composite.aqi ?? 187;
  const currentStatus = selectedStation
    ? selectedStation.status
    : payload?.composite.status ?? 'Poor';
  const currentPm25 = selectedStation
    ? selectedStation.pm25
    : payload?.composite.pm25 ?? 124;
  const currentStationName = selectedStation ? selectedStation.name : 'Guwahati';

  const activePollutants: PollutantReading[] = useMemo(() => {
    if (!payload) return [];
    if (!selectedStation) return payload.composite.pollutants;
    return [
      {
        id: 'pm25',
        label: 'PM2.5',
        value: selectedStation.pm25,
        unit: 'µg/m³',
        safeLimit: 60,
        status:
          selectedStation.pm25 > 120
            ? 'Very High'
            : selectedStation.pm25 > 60
              ? 'Above Std'
              : 'Moderate',
        tone: selectedStation.pm25 > 120 ? 'red' : selectedStation.pm25 > 60 ? 'orange' : 'yellow',
      },
      {
        id: 'pm10',
        label: 'PM10',
        value: selectedStation.pm10,
        unit: 'µg/m³',
        safeLimit: 100,
        status: selectedStation.pm10 > 150 ? 'Dust Heavy' : 'Elevated',
        tone: selectedStation.pm10 > 180 ? 'red' : 'orange',
      },
      {
        id: 'o3',
        label: 'O₃',
        value: selectedStation.o3,
        unit: 'µg/m³',
        safeLimit: 100,
        status: 'Within Safe Limit',
        tone: 'emerald',
      },
      {
        id: 'no2',
        label: 'NO₂',
        value: selectedStation.no2,
        unit: 'µg/m³',
        safeLimit: 80,
        status: selectedStation.no2 > 65 ? 'Traffic High' : 'Moderate',
        tone: selectedStation.no2 > 65 ? 'orange' : 'yellow',
      },
    ];
  }, [payload, selectedStation]);

  const adviceCacheKey = `${healthProfile}:${selectedStation?.id ?? 'city'}`;
  const activeTips = useMemo(() => {
    if (aiOverrideTips[adviceCacheKey]) {
      return aiOverrideTips[adviceCacheKey];
    }
    return getInstantAdviceForProfile(healthProfile, currentStationName, currentAqi);
  }, [adviceCacheKey, aiOverrideTips, healthProfile, currentStationName, currentAqi]);

  const handleSelectProfile = (nextProfile: HealthProfileId) => {
    setHealthProfile(nextProfile);
    setAiError(null);
  };

  const handleRefreshAiAdvice = async () => {
    setIsRefreshingAi(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: healthProfile,
          stationName: currentStationName,
          aqi: currentAqi,
          pm25: currentPm25,
          pm10: selectedStation?.pm10 ?? 178,
          dominantSource:
            selectedStation?.dominantSource ?? payload?.composite.mainPollutantText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate AI guidance.');
      }
      if (Array.isArray(data.tips) && data.tips.length > 0) {
        setAiOverrideTips((prev) => ({
          ...prev,
          [adviceCacheKey]: data.tips as PersonalizedTip[],
        }));
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Unable to reach AirWise AI.');
    } finally {
      setIsRefreshingAi(false);
    }
  };

  const routeComparison = useMemo(
    () => computeRouteComparison(fromId, toId),
    [fromId, toId]
  );

  const handleSwapRoute = () => {
    setFromId(toId);
    setToId(fromId);
  };

  const handleSubmitCommunityReport = (
    draft: Omit<CommunityReport, 'id' | 'createdAt'>
  ) => {
    const newReport: CommunityReport = {
      ...draft,
      id: `rep-${Date.now()}`,
      createdAt: 'Just now',
    };
    const updated = [newReport, ...communityReports].slice(0, 6);
    setCommunityReports(updated);
    try {
      localStorage.setItem(REPORTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-slate-100 relative">
      {/* Subtle atmospheric background gradients */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-orange-500/[0.08] blur-[120px]" />
        <div className="absolute bottom-[-120px] left-[-8%] h-[380px] w-[380px] rounded-full bg-sky-500/[0.06] blur-[120px]" />
      </div>

      <Navbar onOpenReport={() => setIsReportOpen(true)} />

      <main className="relative z-10">
        {isLoading || !payload ? (
          <LoadingShimmer />
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6 pb-24"
          >
            <GreetingHeader
              weather={payload.composite.weather}
              onSyncLive={() => void fetchAirQuality()}
            />

            {/* Row 1: Hero Card + Health Profile & AI Advice */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <HeroAqiCard
                  aqi={currentAqi}
                  status={currentStatus}
                  pm25={currentPm25}
                  mainPollutantText={payload.composite.mainPollutantText}
                  pollutants={activePollutants}
                  activeStation={selectedStation}
                  onResetStation={() => setSelectedStation(null)}
                />
              </div>

              <div className="lg:col-span-5 flex">
                <div className="w-full flex">
                  <HealthAdvicePanel
                    selectedProfile={healthProfile}
                    onSelectProfile={handleSelectProfile}
                    tips={activeTips}
                    isRefreshingAi={isRefreshingAi}
                    aiError={aiError}
                    isAiPersonalized={Boolean(aiOverrideTips[adviceCacheKey])}
                    onRefreshAiAdvice={() => void handleRefreshAiAdvice()}
                  />
                </div>
              </div>
            </div>

            {/* Row 2: Guwahati Map with 6 Hotspots + 24h Forecast Chart */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-7">
                <GuwahatiMapCard
                  hotspots={payload.hotspots}
                  selectedStationId={selectedStation?.id ?? null}
                  onSelectStation={(spot) => setSelectedStation(spot)}
                  routeComparison={routeComparison}
                  showRouteOnMap={showRouteOnMap}
                />
              </div>

              <div className="lg:col-span-5">
                <ForecastChartCard forecast={payload.forecast24h} />
              </div>
            </div>

            {/* Row 3: Clean Route Finder */}
            <CleanRouteFinder
              hotspots={payload.hotspots}
              fromId={fromId}
              toId={toId}
              onChangeFrom={setFromId}
              onChangeTo={setToId}
              onSwap={handleSwapRoute}
              comparison={routeComparison}
              showOnMap={showRouteOnMap}
              onToggleMapOverlay={() => setShowRouteOnMap((prev) => !prev)}
            />

            {/* Row 4: Community Reports & Disclaimer Footer */}
            <footer className="glass-surface rounded-3xl p-5 sm:p-7 space-y-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-base font-semibold text-white">
                    Guwahati Citizen Observations
                  </h2>
                  <p className="text-xs text-slate-400">
                    Hyperlocal dust, smoke, and burning alerts submitted by commuters
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsReportOpen(true)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-orange-500/20 transition-all hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Flag className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Community Report</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {communityReports.slice(0, 4).map((rep) => (
                  <div
                    key={rep.id}
                    className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-white">
                        {rep.location} · <span className="text-orange-300">{rep.category}</span>
                      </span>
                      <span className="text-slate-500 tabular-nums">{rep.createdAt}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{rep.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 border-t border-white/[0.07] pt-4 text-xs text-slate-400 leading-relaxed">
                <Info className="h-4 w-4 shrink-0 text-slate-500 mt-0.5" aria-hidden="true" />
                <p>
                  Disclaimer: Station readings use realistic Guwahati telemetry modeled on the OpenAQ v3 API schema ({payload.openAqResults.length} monitoring nodes calibrated for evening inversion conditions). Health advice is informational and does not replace medical guidance for acute respiratory symptoms.
                </p>
              </div>
            </footer>
          </motion.div>
        )}
      </main>

      <CommunityReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        hotspots={payload?.hotspots ?? []}
        onSubmitReport={handleSubmitCommunityReport}
      />

      <AskAirWiseChat
        profile={healthProfile}
        selectedStationName={currentStationName}
        currentAqi={currentAqi}
        currentPm25={currentPm25}
      />
    </div>
  );
}
