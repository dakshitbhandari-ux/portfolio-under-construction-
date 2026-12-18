import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  ChevronRight,
  CloudRain,
  Info,
  Send,
  Users,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

interface CommunityChatSidebarProps {
  desktopOpen: boolean;
  onCloseDesktop: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface ChatMessage {
  id: string;
  user: string;
  tier: string;
  tierColor: string;
  text: string;
  time: string;
  verified?: boolean;
}

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'msg-1',
    user: 'milo99',
    tier: 'OBS',
    tierColor: 'bg-amber-400/15 text-amber-300 border-amber-400/35',
    text: 'bro how is rexon already at 48k pts this week lol',
    time: '16:21',
    verified: true,
  },
  {
    id: 'msg-2',
    user: 'tasha.gg',
    tier: 'OBS',
    tierColor: 'bg-sky-400/15 text-sky-300 border-sky-400/35',
    text: 'rain pool almost full get in',
    time: '16:22',
    verified: true,
  },
  {
    id: 'msg-3',
    user: 'benji_k',
    tier: 'GLD',
    tierColor: 'bg-[#37ff00]/10 text-[#37ff00] border-[#37ff00]/30',
    text: 'just hit 4.2x on dice lets gooo',
    time: '16:24',
    verified: true,
  },
  {
    id: 'msg-4',
    user: 'nina_v',
    tier: 'PLT',
    tierColor: 'bg-cyan-400/15 text-cyan-300 border-cyan-400/35',
    text: 'wheel night is tonight at 8 utc right?',
    time: '16:25',
    verified: true,
  },
  {
    id: 'msg-5',
    user: 'dax_fps',
    tier: 'DIA',
    tierColor: 'bg-blue-400/15 text-blue-300 border-blue-400/35',
    text: 'yeah and mid-week raffle closes in like 19h',
    time: '16:27',
    verified: true,
  },
];

export const CommunityChatSidebar: React.FC<CommunityChatSidebarProps> = ({
  desktopOpen,
  onCloseDesktop,
  mobileOpen,
  onCloseMobile,
}) => {
  const { isAuthenticated, user, openAuthModal, pushToast } = usePlatform();
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [draft, setDraft] = useState('');
  const [rainJoined, setRainJoined] = useState(false);
  const [rainParticipants, setRainParticipants] = useState(28);
  const [rainSeconds, setRainSeconds] = useState(398); // 6:38

  useEffect(() => {
    const id = window.setInterval(() => {
      setRainSeconds((prev) => (prev > 1 ? prev - 1 : 420));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const rainMins = Math.floor(rainSeconds / 60);
  const rainSecs = String(rainSeconds % 60).padStart(2, '0');
  const rainPct = Math.round(((420 - rainSeconds) / 420) * 100);

  const handleJoinRain = () => {
    if (!isAuthenticated) {
      openAuthModal('login');
      return;
    }
    if (rainJoined) {
      pushToast('info', 'Already in Rain Pool', 'You are entered in this simulated community rain drop.');
      return;
    }
    setRainJoined(true);
    setRainParticipants((p) => p + 1);
    pushToast(
      'success',
      'Joined Simulated Rain Pool!',
      'Free demo points rain — up to 10 active chat members split 500 demo pts.'
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setMessages((prev) => [
      ...prev.slice(-18),
      {
        id: `msg-${Date.now()}`,
        user: user.username,
        tier: user.tier.slice(0, 3).toUpperCase(),
        tierColor: 'bg-sky-500/20 text-sky-300 border-sky-400/40',
        text,
        time,
        verified: user.verified,
      },
    ]);
    setDraft('');
  };

  const renderPanel = (isMobile: boolean) => (
    <div className="flex h-full flex-col border-l border-[#1a2b46] bg-[#050b18]">
      {/* Pinned Rain Pool Widget */}
      <div className="shrink-0 border-b border-[#1a2b46] bg-[#050a15] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#29436a]/60 bg-[#0b162c] text-[#289dff]">
              <CloudRain className="h-4 w-4" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="font-display text-sm font-bold text-white">500 points</p>
              <p className="flex items-center gap-1 text-[11px] text-[#7c8aa3]">
                Rain pool
                <Info className="h-3 w-3 text-[#68c0fc]" />
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleJoinRain}
              className={`rounded-lg px-3 py-1.5 text-[11px] font-bold transition ${
                rainJoined
                  ? 'border border-[#2e8545] bg-[#37ff00]/10 text-[#37ff00]'
                  : 'nw-btn-primary'
              }`}
            >
              {rainJoined ? 'Joined' : 'Join'}
            </button>
            <button
              type="button"
              onClick={isMobile ? onCloseMobile : onCloseDesktop}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#29436a] bg-[#060c1a] text-[#8a96ab] hover:border-[#1583fa] hover:text-white"
              aria-label="Close community chat"
            >
              {isMobile ? <X className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#8a96ab]">
          <span className="inline-flex items-center gap-1">
            <Users className="h-3 w-3 text-[#0099ff]" />
            {rainParticipants} joined · 10 winners max
          </span>
          <span className="font-mono font-semibold text-[#68c0fc]">
            {rainMins}:{rainSecs}
          </span>
        </div>

        <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#0c1930]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#2077f8] to-[#0099ff] transition-all duration-1000"
            style={{ width: `${Math.max(12, rainPct)}%` }}
          />
        </div>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 space-y-2 overflow-y-auto p-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className="rounded-lg border border-[#1a2b46]/80 bg-[#071021]/90 px-3 py-2 text-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className={`rounded border px-1 py-0.5 font-mono text-[9px] font-bold ${msg.tierColor}`}
                >
                  {msg.tier}
                </span>
                <span className="truncate font-semibold text-white">{msg.user}</span>
                {msg.verified && <BadgeCheck className="h-3 w-3 shrink-0 text-[#0099ff]" />}
              </div>
              <span className="shrink-0 font-mono text-[10px] text-[#8a96ab]">{msg.time}</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-[#cbd5e1]">{msg.text}</p>
          </div>
        ))}
      </div>

      {/* Bottom Chat Input / Login CTA */}
      <div className="shrink-0 border-t border-[#29436a]/80 bg-[#050a16] p-3.5">
        {isAuthenticated ? (
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={140}
              placeholder="Say hi to the club..."
              className="w-full rounded-lg border border-[#29436a] bg-[#060c1a] px-3 py-2 text-xs text-white placeholder-[#8a96ab] focus:border-[#1583fa] focus:outline-none"
            />
            <button
              type="submit"
              className="nw-btn-primary flex h-8 w-8 shrink-0 items-center justify-center"
              aria-label="Send demo message"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        ) : (
          <div className="space-y-2.5 text-center">
            <p className="text-xs text-[#8a96ab]">Join the conversation with other members.</p>
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="nw-btn-primary w-full py-2.5 text-xs"
            >
              Log in to chat
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Right Rail (280px) */}
      {desktopOpen && (
        <aside className="hidden w-[280px] shrink-0 xl:block" aria-label="Community chat">
          <div className="sticky top-[68px] h-[calc(100vh-68px)]">{renderPanel(false)}</div>
        </aside>
      )}

      {/* Mobile / Tablet Off-Canvas Chat Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[65] flex justify-end bg-black/75 backdrop-blur-sm xl:hidden"
          onClick={onCloseMobile}
          role="dialog"
          aria-modal="true"
          aria-label="Community chat drawer"
        >
          <div className="h-full w-[300px] max-w-[86vw]" onClick={(e) => e.stopPropagation()}>
            {renderPanel(true)}
          </div>
        </div>
      )}
    </>
  );
};
