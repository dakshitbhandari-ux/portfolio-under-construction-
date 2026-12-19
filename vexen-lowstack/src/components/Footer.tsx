import { MessageSquare, Radio, Tv, Youtube } from 'lucide-react';
import type { NavTab } from '../data/mockData';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
  onNotify: (msg: string) => void;
}

export function Footer({ onNavigate, onNotify }: FooterProps) {
  const go = (tab: NavTab) => {
    onNavigate(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 mt-24 bg-[#0a0a0a]/95 border-t border-white/[0.07]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.07]">
          {/* Brand & Disclaimer */}
          <div className="md:col-span-6 space-y-4">
            <BrandMark size="footer" showLiveDot />
            <p className="text-sm text-white/60 leading-relaxed max-w-[460px]">
              Vexen Lowstack is a creator rewards hub concept bringing monthly community races, verified partner promo codes, a stream-points store, raffles, and live stream bounties into one dark ultraviolet platform.
            </p>
            <div className="rounded-lg bg-white/[0.03] border border-white/[0.07] p-3.5 text-xs text-white/55 leading-relaxed max-w-[480px]">
              <strong className="text-white/80">18+ · Portfolio Demonstration Only:</strong>{' '}
              This website is a self-initiated design &amp; front-end engineering showcase. All leaderboards, promo codes, store redemptions, and raffle entries use fictional community points — no real-money wagering, deposits, or paid entries take place here.
            </div>
          </div>

          {/* Navigation Column 1 */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[22px] tracking-[0.06em] text-white mb-3">
              PLATFORM
            </h3>
            <ul className="space-y-2 text-sm text-white/65">
              {(
                [
                  ['home', 'Home'],
                  ['offers', 'Partner Offers'],
                  ['leaderboards', 'Leaderboards'],
                  ['store', 'Points Store'],
                ] as [NavTab, string][]
              ).map(([tab, label]) => (
                <li key={tab}>
                  <button
                    type="button"
                    onClick={() => go(tab)}
                    className="hover:text-[#0082c3] transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column 2 */}
          <div className="md:col-span-3">
            <h3 className="font-display text-[22px] tracking-[0.06em] text-white mb-3">
              COMMUNITY
            </h3>
            <ul className="space-y-2 text-sm text-white/65">
              <li>
                <button
                  type="button"
                  onClick={() => go('raffles')}
                  className="hover:text-[#0082c3] transition-colors cursor-pointer"
                >
                  Weekly Raffles
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('challenges')}
                  className="hover:text-[#0082c3] transition-colors cursor-pointer"
                >
                  Active Challenges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNotify('Terms & Fair-Play guidelines reviewed (portfolio demo).')
                  }
                  className="hover:text-[#0082c3] transition-colors cursor-pointer"
                >
                  Terms &amp; Fair Play
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onNotify('Responsible gaming & community support resources opened.')
                  }
                  className="hover:text-[#0082c3] transition-colors cursor-pointer"
                >
                  Responsible Play
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#09ae28]" />
            <span>© 2026 VEXEN LOWSTACK · Portfolio Concept by Dakshit Bhandari</span>
          </div>

          <div className="flex items-center gap-2">
            {[
              { label: 'Discord', icon: MessageSquare },
              { label: 'YouTube', icon: Youtube },
              { label: 'Kick', icon: Radio },
              { label: 'Stream', icon: Tv },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => onNotify(`${label} community link (demo placeholder).`)}
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/[0.04] hover:bg-[#7c3aed]/25 border border-white/10 hover:border-[#7c3aed]/60 flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
