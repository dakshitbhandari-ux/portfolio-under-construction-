import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { KairoTab } from '../data/kairoData';

interface HeaderProps {
  activeTab: KairoTab;
  onSelectTab: (tab: KairoTab) => void;
  onOpenSignup: () => void;
}

const NAV_ITEMS: { id: KairoTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'crew', label: 'The Crew' },
  { id: 'rewards', label: 'Rewards' },
  { id: 'leaderboard', label: 'Leaderboard' },
  { id: 'sprint', label: 'Sprint LB' },
  { id: 'vault', label: 'Vault' },
];

export const Header: React.FC<HeaderProps> = ({ activeTab, onSelectTab, onOpenSignup }) => {
  return (
    <header className="sticky top-0 z-50 border-b border-[#b5cebd]/15 bg-[#030c0b]/92 backdrop-blur-md">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Desktop 1-row / Mobile Row 1 */}
        <div className="flex h-[64px] items-center justify-between gap-4">
          {/* Brand Monogram + Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="group inline-flex items-center gap-2 focus:outline-none"
            aria-label="KAIRO Home"
          >
            <span className="font-condensed text-2xl font-bold italic tracking-tight text-[#5eead4] transition group-hover:text-[#94edc8]">
              KR
            </span>
            <span className="font-condensed text-[21px] font-bold uppercase tracking-[0.12em] text-[#f0fff8]">
              KAIRO
            </span>
          </button>

          {/* Desktop Center Nav */}
          <nav className="hidden h-full items-center gap-7 md:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex h-full items-center text-[13px] font-medium transition ${
                    active ? 'text-[#f0fff8]' : 'text-[#9ab0a5] hover:text-[#f0fff8]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#94edc8] shadow-[0_0_10px_#5eead4]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Signup Button */}
          <button
            type="button"
            onClick={onOpenSignup}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7c998b]/60 bg-[#0b1b15] px-3.5 py-2 text-xs font-semibold text-[#eef5ec] transition hover:border-[#c7dfcf] hover:bg-[#153126]"
          >
            <span>Vexa signup</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#94edc8]" />
          </button>
        </div>

        {/* Mobile Zero-Hamburger Second Tier Nav (exact jkolby.com mobile behavior) */}
        <nav
          className="flex items-center gap-5 overflow-x-auto border-t border-[#b5cebd]/10 md:hidden"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative shrink-0 py-2.5 text-xs font-medium transition ${
                  active ? 'text-[#f0fff8]' : 'text-[#9ab0a5]'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#94edc8] shadow-[0_0_8px_#5eead4]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
