import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import type { ChatMessage, HealthProfileId } from '../types/airwise';

interface AskAirWiseChatProps {
  profile: HealthProfileId;
  selectedStationName: string;
  currentAqi: number;
  currentPm25: number;
}

const STARTER_PROMPTS = [
  'Aaji Pan Bazaar-ot walk koribo parim ne?',
  'Beltola to Dispur clean route kon sa hai?',
  'Bachha ke liye aaj mask pindhibo lagibo ne?',
];

function getLocalAnswer(
  question: string,
  aqi: number,
  stationName: string,
  pm25: number
): string {
  const q = question.toLowerCase();

  // 1. Asthma / Vulnerable Groups (Assamese, English, Hindi)
  if (
    /(asthma|child|kid|baby|pregnant|elder|senior|old|bachha|bassa|baccha|lorachowali|shishu|budha|buzurg|aai|deuta|inhaler|saans|swas|dama)/.test(
      q
    )
  ) {
    return `Nomoskar! Current ${stationName} AQI ${aqi} (Poor, PM2.5 ${pm25} µg/m³) sensitive log ke liye risky ase. Please stay indoors, keep your rescue inhaler nearby, and close roadside windows. Outdoor kaam ke liye N95 mask zaroor lagaye.`;
  }

  // 2. School & Outdoor Games
  if (/(school|bidyalay|vidyalaya|tuition|playground|khel|games|sports)/.test(q)) {
    return `Aaji AQI ${aqi} (Poor) hone ki wajah se school kids ko indoors hi rakhein aur outdoor games skip karein. Lorachowali-k afternoon 2–4 PM or majot olop bahir ulabo paribo, kintu heavy dust areas avoid koribo.`;
  }

  // 3. Walk / Exercise / Morning Run
  if (
    /(walk|exercise|run|jog|gym|morning|evening|subah|puwa|godhuli|rati|khuj|daud|ghoom|cycle)/.test(
      q
    )
  ) {
    return `Current AQI ${aqi} (Poor) ase — avoid morning walk and evening runs right now because mist traps PM2.5 near the road. Best window for light outdoor walk is 2–4 PM when Brahmaputra breeze clears the haze, and wear an N95 mask!`;
  }

  // 4. Mask Guidance
  if (/(mask|n95|kf94|cloth|kapda|kapor|mukh|pindh|pehno|lagao)/.test(q)) {
    return `Aaji N95 or KN95/KF94 mask pindhibo lagibo! Simple cloth ya surgical mask PM2.5 (${pm25} µg/m³) traffic dust ko block nahi kar paata. Make sure the nose clip seals snugly along GS Road and Pan Bazaar.`;
  }

  // 5. Purifier / Windows / Indoor Air
  if (/(purifier|window|khiriki|khidki|door|duar|hepa|ventilation|ac|room)/.test(q)) {
    return `Evening aur morning peak haze ke time windows close rakhein (khidki/khiriki bondho rakhok) aur HEPA air purifier ya car AC recirculation use karein. Ghar ventilate karne ke liye 2–4 PM best time hai.`;
  }

  // 6. Clean Route / Local Guwahati Hotspots
  if (
    /(route|rasta|corridor|pan bazaar|fancy bazaar|beltola|khanapara|jalukbari|dispur|gs road)/.test(
      q
    )
  ) {
    return `Pan Bazaar (212) aur Fancy Bazaar (189) abhi sabse zyada dusty hain, jabki Jalukbari (98) aur Dispur (121) comparatively better hain. Use the Clean Route Finder below—Brahmaputra Riverfront ya VIP Road bypass lene se ~30% kam PM2.5 inhale hoga!`;
  }

  // General fallback AQI advice
  return `Nomoskar! ${stationName} AQI abhi ${aqi} (Poor, PM2.5 ${pm25} µg/m³) ase. Keep outdoor trips short, wear an N95 mask on busy roads, close windows tonight, and plan outdoor errands between 2–4 PM tomorrow.`;
}

export function AskAirWiseChat({
  selectedStationName,
  currentAqi,
  currentPm25,
}: AskAirWiseChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        'Nomoskar! Moi AirWise, your Guwahati air buddy. Aaji city AQI 187 (Poor) ase. Ask me anything in Assamese, English, or Hindi—like safe walk timings, masks, or clean routes!',
      timestamp: 'Now',
    },
  ]);

  const endRef = useRef<HTMLDivElement | null>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isSending]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsSending(true);

    replyTimerRef.current = window.setTimeout(() => {
      try {
        const replyText = getLocalAnswer(
          trimmed,
          currentAqi,
          selectedStationName,
          currentPm25
        );
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: replyText,
            timestamp: new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            content: `I'm offline but here's advice based on current AQI ${currentAqi} (Poor): avoid morning/evening outdoor workouts, keep windows closed, and wear an N95 mask on busy Guwahati roads.`,
            timestamp: new Date().toLocaleTimeString('en-IN', {
              hour: '2-digit',
              minute: '2-digit',
            }),
          },
        ]);
      } finally {
        setIsSending(false);
      }
    }, 800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Ask AirWise AI Assistant"
          className="fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-2xl shadow-orange-500/30 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="whitespace-nowrap">Ask AirWise</span>
        </button>
      )}

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-[390px] max-h-[78vh] flex flex-col rounded-3xl border border-white/15 bg-[#0C1326]/95 backdrop-blur-2xl shadow-2xl shadow-black/60 overflow-hidden"
          role="dialog"
          aria-label="Ask AirWise AI Assistant"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3.5">
            <div>
              <h2 className="text-sm font-semibold text-white">Ask AirWise</h2>
              <p className="text-[11px] text-slate-400">
                Assamese · English · Hindi air buddy
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Ask AirWise chat"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-slate-950 font-medium'
                      : 'border border-white/10 bg-white/[0.05] text-slate-100'
                  }`}
                >
                  {msg.content}
                </div>
                <span className="mt-1 px-1 text-[10px] text-slate-500 tabular-nums">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {isSending && (
              <div className="flex items-start" aria-live="polite" aria-label="AirWise is typing">
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-orange-300">
                  <span className="animate-bounce" style={{ animationDelay: '0ms' }}>.</span>
                  <span className="animate-bounce" style={{ animationDelay: '150ms' }}>.</span>
                  <span className="animate-bounce" style={{ animationDelay: '300ms' }}>.</span>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Starter Prompts */}
          {messages.length <= 2 && (
            <div className="flex gap-1.5 overflow-x-auto px-4 pb-2.5">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="shrink-0 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-slate-200 hover:bg-white/[0.08] whitespace-nowrap"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/[0.08] bg-[#080D1B] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in Assamese, English or Hindi..."
              className="min-h-[42px] flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-xs text-white placeholder:text-slate-500 focus:border-orange-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="Send message"
              className="inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl bg-orange-500 text-slate-950 transition-colors hover:bg-orange-400 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
