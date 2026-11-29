import { useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import type { CommunityReport, GuwahatiHotspot } from '../types/airwise';

interface CommunityReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  hotspots: GuwahatiHotspot[];
  onSubmitReport: (report: Omit<CommunityReport, 'id' | 'createdAt'>) => void;
}

const CATEGORIES: CommunityReport['category'][] = [
  'Dust & Construction',
  'Waste Burning',
  'Traffic Smoke',
  'Industrial Haze',
];

export function CommunityReportModal({
  isOpen,
  onClose,
  hotspots,
  onSubmitReport,
}: CommunityReportModalProps) {
  const [location, setLocation] = useState(hotspots[0]?.name ?? 'Pan Bazaar');
  const [category, setCategory] = useState<CommunityReport['category']>('Dust & Construction');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onSubmitReport({
      location,
      category,
      note: note.trim(),
    });
    setSubmitted(true);
    setNote('');
    window.setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1100);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="glass-surface w-full max-w-lg rounded-t-3xl sm:rounded-3xl p-6 shadow-2xl border border-white/15">
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-600 sm:hidden" aria-hidden="true" />

        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 id="report-modal-title" className="text-lg font-semibold text-white">
              Community Pollution Report
            </h2>
            <p className="text-xs text-slate-400">
              Flag smoke, waste burning, or construction dust in your neighbourhood
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close report dialog"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center space-y-3">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <p className="text-base font-medium text-white">Report logged for {location}</p>
            <p className="text-xs text-slate-400">Thank you for helping Guwahati breathe safer.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="report-location" className="block text-xs font-medium text-slate-300 mb-1.5">
                Locality
              </label>
              <select
                id="report-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-white/12 bg-[#070C1A] px-3.5 py-2.5 text-sm text-white focus:border-orange-400 focus:outline-none"
              >
                {hotspots.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
                <option value="Six Mile / VIP Road">Six Mile / VIP Road</option>
                <option value="Maligaon">Maligaon</option>
                <option value="Zoo Road / RG Baruah">Zoo Road / RG Baruah</option>
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-300 mb-1.5">
                Pollution Type
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-medium text-left transition-colors ${
                      category === cat
                        ? 'border-orange-400/50 bg-orange-500/20 text-orange-100'
                        : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="report-note" className="block text-xs font-medium text-slate-300 mb-1.5">
                What are you seeing?
              </label>
              <textarea
                id="report-note"
                rows={3}
                required
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., Uncovered flyover construction dust near main crossing..."
                className="w-full rounded-xl border border-white/12 bg-[#070C1A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-xl px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-lg shadow-orange-500/20 hover:brightness-110 active:scale-[0.98]"
              >
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
