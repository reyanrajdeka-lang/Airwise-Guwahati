import { Sparkles, ShieldAlert, Clock, HeartPulse, RefreshCw } from 'lucide-react';
import { HEALTH_PROFILES } from '../data/guwahatiData';
import type { HealthProfileId, PersonalizedTip } from '../types/airwise';

interface HealthAdvicePanelProps {
  selectedProfile: HealthProfileId;
  onSelectProfile: (profile: HealthProfileId) => void;
  tips: PersonalizedTip[];
  isRefreshingAi: boolean;
  aiError: string | null;
  isAiPersonalized: boolean;
  onRefreshAiAdvice: () => void;
}

function getUrgencyIcon(urgency: PersonalizedTip['urgency']) {
  switch (urgency) {
    case 'Priority':
      return <ShieldAlert className="h-4 w-4 text-orange-300 shrink-0" aria-hidden="true" />;
    case 'Timing':
      return <Clock className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />;
    case 'Protection':
    default:
      return <HeartPulse className="h-4 w-4 text-emerald-300 shrink-0" aria-hidden="true" />;
  }
}

export function HealthAdvicePanel({
  selectedProfile,
  onSelectProfile,
  tips,
  isRefreshingAi,
  aiError,
  isAiPersonalized,
  onRefreshAiAdvice,
}: HealthAdvicePanelProps) {
  const activeProfileMeta = HEALTH_PROFILES.find((p) => p.id === selectedProfile) ?? HEALTH_PROFILES[0];

  return (
    <aside className="glass-surface flex flex-col justify-between rounded-3xl p-5 sm:p-7">
      <div className="space-y-5">
        {/* Health Profile Selector */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-white">Health Profile</h2>
            <span className="text-xs text-slate-400">{activeProfileMeta.shortDesc}</span>
          </div>

          <div
            className="mt-3 grid grid-cols-3 sm:grid-cols-5 gap-1.5 rounded-2xl bg-[#070B17]/80 p-1.5 border border-white/[0.06]"
            role="radiogroup"
            aria-label="Select health sensitivity profile"
          >
            {HEALTH_PROFILES.map((profile) => {
              const active = profile.id === selectedProfile;
              return (
                <button
                  key={profile.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onSelectProfile(profile.id)}
                  className={`min-h-[44px] rounded-xl px-2.5 py-2 text-xs font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
                    active
                      ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 font-semibold shadow-lg shadow-orange-500/20'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* "What Should I Do Now?" AI Card */}
        <div className="pt-1 space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">What Should I Do Now?</h3>
              <p className="text-xs text-slate-400">
                {isAiPersonalized
                  ? `Live AirWise AI plan for ${activeProfileMeta.label}`
                  : `Tailored guidance for ${activeProfileMeta.label}`}
              </p>
            </div>

            <button
              type="button"
              onClick={onRefreshAiAdvice}
              disabled={isRefreshingAi}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-orange-200 transition-colors hover:bg-white/[0.1] hover:text-white disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              {isRefreshingAi ? (
                <RefreshCw className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isRefreshingAi ? 'Updating...' : 'AI Refresh'}</span>
            </button>
          </div>

          {aiError && (
            <div className="rounded-xl border border-red-400/25 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-200">
              {aiError}
            </div>
          )}

          {/* 3 Personalized Tips */}
          <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.07] bg-white/[0.02]">
            {tips.slice(0, 3).map((tip, index) => (
              <div key={`${selectedProfile}-${index}`} className="flex gap-3.5 p-4">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/[0.05]">
                  {getUrgencyIcon(tip.urgency)}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="text-sm font-medium text-white leading-snug">{tip.title}</h4>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 leading-relaxed">{tip.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
