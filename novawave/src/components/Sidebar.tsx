import React, { useState } from 'react';
import {
  Award,
  Bomb,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleDot,
  Coins,
  Crown,
  Dices,
  Flame,
  Gift,
  Globe,
  Grid3X3,
  HelpCircle,
  Home,
  LayoutDashboard,
  MessageSquare,
  Plane,
  Radio,
  SearchCheck,
  Shield,
  Spade,
  Sparkles,
  Ticket,
  TrendingUp,
  Triangle,
  Trophy,
  Tv,
  Waves,
  X,
  Youtube,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { RANK_MILESTONES } from '../data/mockData';
import type { ViewMode } from '../types';

interface SidebarProps {
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavGroup {
  id: string;
  heading: string;
  items: {
    id: ViewMode;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    greenBadge?: string;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({ desktopOpen, mobileOpen, onCloseMobile }) => {
  const { viewMode, setViewMode, competition, copyCreatorCode, pushToast } = usePlatform();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    rewards: true,
    livestream: true,
    originals: true,
    account: true,
  });

  const totalRankUsd = RANK_MILESTONES.reduce((sum, m) => sum + m.demoBonusUsd, 0);

  const groups: NavGroup[] = [
    {
      id: 'rewards',
      heading: 'Creator Club',
      items: [
        { id: 'home', label: 'Overview', icon: Home },
        {
          id: 'rank_rewards',
          label: 'Rank rewards',
          icon: Award,
          greenBadge: `$${(totalRankUsd / 1000).toFixed(1)}k`,
        },
        {
          id: 'leaderboard',
          label: 'Leaderboards',
          icon: Trophy,
          greenBadge: `$${Math.round(competition.rewardPoolUsd / 1000)}k`,
        },
        {
          id: 'jackpot',
          label: '777 Jackpot',
          icon: Flame,
          greenBadge: `$${(competition.currentJackpotUsd / 1000).toFixed(1)}k`,
        },
        { id: 'vip_raffles', label: 'VIP raffles', icon: Crown },
        { id: 'rewards', label: 'Rewards vault', icon: Gift },
      ],
    },
    {
      id: 'livestream',
      heading: 'Livestream Prizes',
      items: [
        { id: 'schedule', label: 'Weekly schedule', icon: CalendarDays },
        { id: 'spank_the_bank', label: 'Spank the bank', icon: Building2, greenBadge: '$19.5k' },
        { id: 'wheel_jackpot', label: 'Wheel jackpot', icon: CircleDot, greenBadge: '$20.1k' },
        { id: 'raffles', label: 'Community raffles', icon: Ticket },
        { id: 'bonus_hunts', label: 'Bonus hunts', icon: SearchCheck },
      ],
    },
    {
      id: 'originals',
      heading: 'Originals',
      items: [
        { id: 'game:dice', label: 'Dice', icon: Dices },
        { id: 'game:mines', label: 'Mines', icon: Bomb },
        { id: 'game:blackjack', label: 'Blackjack', icon: Spade },
        { id: 'game:plinko', label: 'Plinko', icon: Triangle },
        { id: 'game:keno', label: 'Keno', icon: Grid3X3 },
        { id: 'game:aviator', label: 'Aviator', icon: Plane },
        { id: 'game:tower', label: 'Tower', icon: Sparkles },
        { id: 'game:snake', label: 'Snake', icon: Waves },
        { id: 'game:limbo', label: 'Limbo', icon: TrendingUp },
        { id: 'game:coinflip', label: 'Coin Flip', icon: Coins },
      ],
    },
    {
      id: 'account',
      heading: 'Account',
      items: [
        { id: 'member', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'winners', label: 'Recent winners', icon: Crown },
        { id: 'admin', label: 'Admin panel', icon: Shield },
        { id: 'faq', label: 'Help & rules', icon: HelpCircle },
      ],
    },
  ];

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (id: ViewMode) => {
    setViewMode(id);
    onCloseMobile();
  };

  const renderSidebarInner = (isMobile: boolean) => (
    <div className="flex h-full flex-col border-r border-[#1a2b46] bg-[#050b18]">
      {isMobile && (
        <div className="flex h-[54px] items-center justify-between border-b border-[#1a2b46] px-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#68c0fc]">
            Navigation
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg border border-[#29436a]/60 bg-[#0a1529] p-1.5 text-[#a1abbc] hover:text-white"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Collapsible Accordion Groups */}
      <div className="flex-1 space-y-4 overflow-y-auto px-2.5 py-4">
        {groups.map((group) => {
          const isOpen = openGroups[group.id] ?? true;
          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                className="mb-1 flex w-full items-center justify-between px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7c8aa3] transition hover:text-white"
              >
                <span>{group.heading}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${isOpen ? '' : '-rotate-90'}`}
                />
              </button>

              {isOpen && (
                <nav className="space-y-0.5" aria-label={group.heading}>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = viewMode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelect(item.id)}
                        className={`flex w-full items-center gap-2 rounded-lg px-2 py-[7px] text-left text-[12px] font-medium transition ${
                          active
                            ? 'border border-[#1583fa] bg-gradient-to-r from-[#071226] via-[#0e2652] to-[#174aa8]/65 font-semibold text-[#7bc8ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                            : 'border border-transparent text-[#98a6be] hover:bg-[#0b162b] hover:text-white'
                        }`}
                      >
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-[#289dff]' : 'text-[#6c7c96]'
                          }`}
                        />
                        <span className="flex-1 whitespace-nowrap">{item.label}</span>
                        {item.greenBadge && (
                          <span className="nw-green-badge shrink-0">{item.greenBadge}</span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom 2 Side-by-Side Featured Brand Tiles + Social Icons (exact schneckyirl.com sidebar bottom) */}
      <div className="shrink-0 space-y-3 border-t border-[#1a2b46] p-2.5">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={copyCreatorCode}
            className="flex flex-col items-center justify-center rounded-lg border border-[#29436a]/55 bg-gradient-to-b from-[#0c1830] to-[#060c1a] py-2.5 transition hover:border-[#1583fa]"
            title="Copy creator code NOVAWAVE"
          >
            <span className="font-display text-[11px] font-extrabold italic tracking-wide text-white">
              NOVAWAVE
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] text-[#68c0fc]">CODE: WAVE</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect('rank_rewards')}
            className="flex flex-col items-center justify-center rounded-lg border border-[#29436a]/55 bg-gradient-to-b from-[#0c1830] to-[#060c1a] py-2.5 transition hover:border-[#1583fa]"
            title="View VIP Club Tiers"
          >
            <span className="font-display text-[11px] font-extrabold italic tracking-wide text-white">
              CLUB VIP
            </span>
            <span className="mt-0.5 font-mono text-[8.5px] text-[#37ff00]">7 TIERS</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-3 pt-0.5">
          {[
            { name: 'Kick', icon: Radio, color: 'text-[#37ff00]' },
            { name: 'X', icon: Globe, color: 'text-slate-200' },
            { name: 'YouTube', icon: Youtube, color: 'text-rose-500' },
            { name: 'Discord', icon: MessageSquare, color: 'text-[#5865F2]' },
            { name: 'Twitch', icon: Tv, color: 'text-purple-400' },
          ].map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.name}
                type="button"
                onClick={() =>
                  pushToast('info', `${s.name} Community`, `NovaWave ${s.name} official channel link.`)
                }
                className={`transition hover:scale-110 ${s.color}`}
                aria-label={`${s.name} link`}
                title={s.name}
              >
                <Icon className="h-4 w-4" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {desktopOpen && (
        <aside className="hidden w-[236px] shrink-0 lg:block" aria-label="Sidebar navigation">
          <div className="sticky top-[68px] h-[calc(100vh-68px)]">{renderSidebarInner(false)}</div>
        </aside>
      )}

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[65] flex bg-black/75 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile sidebar"
        >
          <div className="h-full w-[252px] max-w-[82vw]" onClick={(e) => e.stopPropagation()}>
            {renderSidebarInner(true)}
          </div>
        </div>
      )}
    </>
  );
};
