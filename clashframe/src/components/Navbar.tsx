import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Menu, Plus, Search, Shield, Volume2, VolumeX, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenAuth: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Arena', end: true },
  { to: '/battles', label: 'Battles' },
  { to: '/tournaments', label: 'Tournaments' },
  { to: '/rankings', label: 'Rankings' },
  { to: '/trophy-room', label: 'Trophy Room' },
];

export function Navbar({ onOpenSearch, onOpenAuth }: NavbarProps) {
  const { state, activeProfile, soundEnabled, toggleSound, markAllNotificationsRead, isConnectedMode } = useArena();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const unreadCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#090909]/92 backdrop-blur-md border-[#282A30]'
          : 'bg-[#090909]/70 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link to="/" className="shrink-0 focus:outline-none focus:ring-2 focus:ring-[#FF5722]">
          <BrandLogo />
        </Link>

        {/* Center: Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative px-3.5 py-2 font-heading text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                  isActive ? 'text-[#F5F5F5]' : 'text-[#94979E] hover:text-[#F5F5F5]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] bg-[#FF5722]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#94979E] hover:text-[#F5F5F5] hover:bg-[#17181B] border border-transparent hover:border-[#282A30] transition-colors cursor-pointer"
            aria-label="Search arena"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleSound}
            className={`hidden sm:flex min-w-[40px] min-h-[40px] items-center justify-center border transition-colors cursor-pointer ${
              soundEnabled
                ? 'text-[#00D9FF] border-[#00D9FF]/40 bg-[#00D9FF]/10'
                : 'text-[#94979E] border-transparent hover:text-[#F5F5F5] hover:bg-[#17181B]'
            }`}
            aria-label={soundEnabled ? 'Mute broadcast sound' : 'Enable broadcast sound'}
            title={soundEnabled ? 'Broadcast SFX On' : 'Broadcast SFX Muted'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative min-w-[40px] min-h-[40px] flex items-center justify-center text-[#94979E] hover:text-[#F5F5F5] hover:bg-[#17181B] border border-transparent hover:border-[#282A30] transition-colors cursor-pointer"
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5722]" />
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-[310px] cf-cut-sm bg-[#111214] border border-[#282A30] shadow-2xl p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#282A30]">
                  <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-[#F5F5F5]">
                    Alerts ({unreadCount} new)
                  </span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="font-mono-tech text-[10px] text-[#00D9FF] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="flex flex-col gap-1.5 max-h-[260px] overflow-y-auto">
                  {state.notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        if (n.link) navigate(n.link);
                      }}
                      className={`text-left p-2.5 border transition-colors cursor-pointer ${
                        n.read
                          ? 'bg-[#090909]/40 border-[#282A30]/70 hover:border-[#393C46]'
                          : 'bg-[#17181B] border-[#FF5722]/45 hover:border-[#FF5722]'
                      }`}
                    >
                      <p className="font-heading text-xs font-semibold text-[#F5F5F5]">{n.title}</p>
                      <p className="text-[11px] text-[#94979E] mt-0.5 leading-snug">{n.body}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Role / Sign In */}
          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden md:inline-flex items-center gap-2 min-h-[40px] px-3 bg-[#17181B] border border-[#282A30] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
            title="Switch Demo Role or Sign In"
          >
            <span
              className="w-6 h-6 text-[10px] font-bold flex items-center justify-center text-[#090909] shrink-0"
              style={{ backgroundColor: activeProfile.avatarTint }}
            >
              {activeProfile.avatarInitials}
            </span>
            <span className="flex flex-col items-start leading-none">
              <span className="font-mono-tech text-[10px] text-[#F5F5F5] uppercase tracking-[0.08em]">
                {isConnectedMode ? activeProfile.username : `${state.role} mode`}
              </span>
              <span className="font-mono-tech text-[9px] text-[#00D9FF] uppercase tracking-[0.12em]">
                {isConnectedMode ? 'Live' : 'Demo'}
              </span>
            </span>
          </button>

          {/* Primary CTA: Host a Battle */}
          <Link
            to="/control"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-4 cf-cut-btn cf-streak-wrap bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            Host a Battle
          </Link>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-[#F5F5F5] bg-[#17181B] border border-[#282A30] cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#282A30] bg-[#0D0E11] px-4 py-4 flex flex-col gap-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-4 py-3 font-heading text-sm font-semibold uppercase tracking-[0.14em] border ${
                  isActive
                    ? 'bg-[#17181B] border-[#FF5722] text-[#F5F5F5]'
                    : 'bg-transparent border-[#282A30] text-[#94979E]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAuth();
              }}
              className="flex items-center justify-center gap-2 min-h-[44px] bg-[#17181B] border border-[#282A30] font-heading text-xs font-semibold uppercase tracking-[0.1em] text-[#F5F5F5]"
            >
              <Shield className="w-3.5 h-3.5 text-[#00D9FF]" />
              Role: {state.role}
            </button>
            <Link
              to="/control"
              className="flex items-center justify-center gap-1.5 min-h-[44px] cf-cut-btn bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em]"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              Host Battle
            </Link>
          </div>
          <Link
            to={`/profile/${activeProfile.id}`}
            className="px-4 py-3 text-center font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#00D9FF] border border-[#282A30]"
          >
            View Profile (@{activeProfile.username})
          </Link>
        </div>
      )}
    </header>
  );
}
