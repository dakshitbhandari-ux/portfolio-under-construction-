import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bomb,
  Building2,
  CalendarDays,
  CircleDot,
  Coins,
  Crown,
  Dices,
  Flame,
  Gift,
  Grid3X3,
  HelpCircle,
  Home,
  LayoutDashboard,
  Plane,
  Search,
  SearchCheck,
  Shield,
  Spade,
  Sparkles,
  Ticket,
  TrendingUp,
  Triangle,
  Trophy,
  Waves,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ViewMode } from '../types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface PaletteEntry {
  id: string;
  label: string;
  group: 'Hub Pages' | 'Livestream Prizes' | 'Originals' | 'Competitors';
  hint?: string;
  mode: ViewMode;
  icon: React.ComponentType<{ className?: string }>;
}

const STATIC_ENTRIES: PaletteEntry[] = [
  { id: 'home', label: 'Overview Hub', group: 'Hub Pages', mode: 'home', icon: Home },
  { id: 'leaderboard', label: 'Leaderboards', group: 'Hub Pages', hint: '$75k Pool', mode: 'leaderboard', icon: Trophy },
  { id: 'rank_rewards', label: 'VIP Rank Rewards', group: 'Hub Pages', hint: '7 Tiers', mode: 'rank_rewards', icon: Award },
  { id: 'jackpot', label: '777 Community Jackpot', group: 'Hub Pages', mode: 'jackpot', icon: Flame },
  { id: 'rewards', label: 'Rewards Vault', group: 'Hub Pages', mode: 'rewards', icon: Gift },
  { id: 'member', label: 'Member Dashboard', group: 'Hub Pages', mode: 'member', icon: LayoutDashboard },
  { id: 'admin', label: 'Admin Console', group: 'Hub Pages', mode: 'admin', icon: Shield },
  { id: 'faq', label: 'Help & Rules', group: 'Hub Pages', mode: 'faq', icon: HelpCircle },

  { id: 'wheel_jackpot', label: 'Wheel Jackpot', group: 'Livestream Prizes', hint: '$20.1k', mode: 'wheel_jackpot', icon: CircleDot },
  { id: 'spank_the_bank', label: 'Spank the Bank', group: 'Livestream Prizes', hint: '$19.5k', mode: 'spank_the_bank', icon: Building2 },
  { id: 'schedule', label: 'Weekly Schedule', group: 'Livestream Prizes', mode: 'schedule', icon: CalendarDays },
  { id: 'raffles', label: 'Community Raffles', group: 'Livestream Prizes', mode: 'raffles', icon: Ticket },
  { id: 'vip_raffles', label: 'VIP Raffles', group: 'Livestream Prizes', mode: 'vip_raffles', icon: Crown },
  { id: 'bonus_hunts', label: 'Bonus Hunts', group: 'Livestream Prizes', hint: 'Hunt #42', mode: 'bonus_hunts', icon: SearchCheck },

  { id: 'g-dice', label: 'Dice', group: 'Originals', hint: 'Slider', mode: 'game:dice', icon: Dices },
  { id: 'g-mines', label: 'Mines', group: 'Originals', hint: '5×5 Grid', mode: 'game:mines', icon: Bomb },
  { id: 'g-blackjack', label: 'Blackjack', group: 'Originals', hint: '21 Table', mode: 'game:blackjack', icon: Spade },
  { id: 'g-plinko', label: 'Plinko', group: 'Originals', hint: 'Multi-ball', mode: 'game:plinko', icon: Triangle },
  { id: 'g-keno', label: 'Keno', group: 'Originals', hint: '40 Tiles', mode: 'game:keno', icon: Grid3X3 },
  { id: 'g-aviator', label: 'Aviator', group: 'Originals', hint: 'Flight Curve', mode: 'game:aviator', icon: Plane },
  { id: 'g-tower', label: 'Tower', group: 'Originals', hint: '6 Floors', mode: 'game:tower', icon: Sparkles },
  { id: 'g-snake', label: 'Snake', group: 'Originals', hint: 'Arcade', mode: 'game:snake', icon: Waves },
  { id: 'g-limbo', label: 'Limbo', group: 'Originals', hint: 'Target ×', mode: 'game:limbo', icon: TrendingUp },
  { id: 'g-coinflip', label: 'Coin Flip', group: 'Originals', hint: '1.96×', mode: 'game:coinflip', icon: Coins },
];

export const CommandPalette: React.FC<CommandPaletteProps> = ({ open, onClose }) => {
  const { setViewMode, participants } = usePlatform();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const competitorEntries: PaletteEntry[] = q
      ? participants
          .filter((p) => p.username.toLowerCase().includes(q))
          .slice(0, 4)
          .map((p) => ({
            id: `p-${p.id}`,
            label: p.username,
            group: 'Competitors',
            hint: `${p.metrics.weekly.points.toLocaleString()} pts · ${p.tier}`,
            mode: 'leaderboard',
            icon: Trophy,
          }))
      : [];

    const filteredStatic = q
      ? STATIC_ENTRIES.filter(
          (item) =>
            item.label.toLowerCase().includes(q) ||
            item.group.toLowerCase().includes(q) ||
            (item.hint?.toLowerCase().includes(q) ?? false)
        )
      : STATIC_ENTRIES.slice(0, 12);

    return [...filteredStatic, ...competitorEntries];
  }, [participants, query]);

  if (!open) return null;

  const select = (mode: ViewMode) => {
    setViewMode(mode);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation search"
      onClick={onClose}
    >
      <div
        className="animate-modal w-full max-w-lg overflow-hidden rounded-2xl border border-[#29436a] bg-[#070e1d] shadow-2xl shadow-black/80"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#1a2b46] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#0099ff]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to any page, Original game, or player..."
            className="w-full bg-transparent text-sm text-white placeholder-[#6d7d96] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#1a2b46] bg-[#050a15] p-1 text-[#7c8aa3] hover:text-white"
            aria-label="Close quick jump"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#6d7d96]">
              No matches for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <div className="space-y-0.5">
              {results.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => select(item.mode)}
                    className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-[#0d1c36]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1a2b46] bg-[#050a15] text-[#68c0fc] group-hover:border-[#1583fa]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">{item.label}</p>
                        <p className="font-mono text-[10px] text-[#6d7d96]">{item.group}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {item.hint && (
                        <span className="rounded bg-[#050a15] px-2 py-0.5 font-mono text-[10px] text-[#37ff00]">
                          {item.hint}
                        </span>
                      )}
                      <ArrowRight className="h-3.5 w-3.5 text-[#5e6e87] transition group-hover:translate-x-0.5 group-hover:text-[#0099ff]" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#1a2b46] bg-[#050a15] px-4 py-2 font-mono text-[10px] text-[#6d7d96]">
          <span>Click any result to jump immediately</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
