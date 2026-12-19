import {
  Home,
  Tag,
  Trophy,
  ShoppingBag,
  Ticket,
  Target,
  Menu,
  X,
  Coins,
  LogOut,
  User,
} from 'lucide-react';
import { useState } from 'react';
import type { NavTab } from '../data/mockData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  user: { username: string; points: number } | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'offers', label: 'OFFERS', icon: Tag },
  { id: 'leaderboards', label: 'LEADERBOARDS', icon: Trophy },
  { id: 'store', label: 'STORE', icon: ShoppingBag },
  { id: 'raffles', label: 'RAFFLES', icon: Ticket },
  { id: 'challenges', label: 'CHALLENGES', icon: Target },
];

export function Navbar({
  activeTab,
  onNavigate,
  user,
  onOpenLogin,
  onLogout,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (tab: NavTab) => {
    onNavigate(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 h-[67px] bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/[0.07]">
      <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="cursor-pointer focus:outline-none"
          aria-label="Vexen Lowstack Home"
        >
          <BrandMark size="sm" showLiveDot />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[13.5px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0082c3] bg-[#0082c3]/10'
                    : 'text-white/85 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    active ? 'text-[#0082c3]' : 'text-white/65'
                  }`}
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {user ? (
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0d0816] border border-[#0082c3]/40 text-[13px] font-bold tabular-nums text-[#00a6f4]">
                <Coins className="w-4 h-4 text-[#0082c3]" />
                <span>{user.points.toLocaleString()} PTS</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-[13px] font-semibold text-white">
                <User className="w-3.5 h-3.5 text-[#7c3aed]" />
                <span>{user.username}</span>
                <button
                  type="button"
                  onClick={onLogout}
                  title="Sign out"
                  className="ml-1 text-white/50 hover:text-white cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="px-5 py-2 rounded-lg bg-[#240037] hover:bg-[#350052] border border-[#7c3aed]/50 text-white text-[13.5px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer shadow-[0_0_18px_rgba(124,58,237,0.28)]"
            >
              LOGIN
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white hover:bg-white/10 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0a0a]/98 backdrop-blur-xl border-b border-white/10 px-4 py-4 space-y-1.5 shadow-2xl">
          {user && (
            <div className="flex items-center justify-between px-3 py-2.5 mb-2 rounded-lg bg-[#140a24] border border-[#7c3aed]/35">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <User className="w-4 h-4 text-[#7c3aed]" />
                <span>{user.username}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-[#00a6f4] tabular-nums">
                  {user.points.toLocaleString()} PTS
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="text-xs uppercase tracking-wider text-white/60 hover:text-white"
                >
                  Exit
                </button>
              </div>
            </div>
          )}

          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-[14px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0082c3] bg-[#0082c3]/12 border border-[#0082c3]/30'
                    : 'text-white/85 hover:bg-white/[0.05]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
