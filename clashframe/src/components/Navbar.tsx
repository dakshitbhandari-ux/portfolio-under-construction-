import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Bell, Info, Menu, Plus, Search, Shield, Volume2, VolumeX, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { Avatar } from './Avatar';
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
  const roleLabel = state.role.charAt(0).toUpperCase() + state.role.slice(1);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setNotifOpen(false);
  }, [location.pathname, location.search]);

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
          ? 'bg-[#090909]/95 backdrop-blur-md border-[#282A30]'
          : 'bg-[#090909]/78 backdrop-blur-sm border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3">
        {/* Left: Brand Logo + subtle persistent Demo indicator */}
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/" className="shrink-0 focus:outline-none">
            <BrandLogo />
          </Link>
          {!isConnectedMode && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#17181B] border border-[#FF8A00]/45 text-[#FFBA5A] hover:border-[#FF8A00] font-mono-tech text-xs cursor-pointer"
              title="About Demo Mode and role switching"
            >
              <Info className="w-3.5 h-3.5" />
              Demo Mode
            </button>
          )}
        </div>

        {/* Center: Primary Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative px-3.5 py-2 font-heading text-[13px] font-semibold tracking-[0.08em] uppercase transition-colors ${
                  isActive ? 'text-[#F5F5F5]' : 'text-[#B2B6C0] hover:text-[#F5F5F5]'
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

        {/* Right: Utility Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#17181B] border border-transparent hover:border-[#282A30] transition-colors cursor-pointer"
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
                : 'text-[#B2B6C0] border-transparent hover:text-[#F5F5F5] hover:bg-[#17181B]'
            }`}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((v) => !v)}
              className="relative min-w-[40px] min-h-[40px] flex items-center justify-center text-[#B2B6C0] hover:text-[#F5F5F5] hover:bg-[#17181B] border border-transparent hover:border-[#282A30] transition-colors cursor-pointer"
              aria-label="Notifications"
              aria-expanded={notifOpen}
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF5722]" />
              )}
            </button>
            {notifOpen && (
              <div className="absolute right-0 mt-2 w-[320px] cf-cut-sm bg-[#111214] border border-[#3F434F] shadow-2xl p-3.5 z-50">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#282A30]">
                  <span className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#F5F5F5]">
                    Alerts ({unreadCount} new)
                  </span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs text-[#00D9FF] hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto">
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
                          ? 'bg-[#090909]/40 border-[#282A30] hover:border-[#3F434F]'
                          : 'bg-[#17181B] border-[#FF5722]/55 hover:border-[#FF5722]'
                      }`}
                    >
                      <p className="font-heading text-sm font-semibold text-[#F5F5F5]">{n.title}</p>
                      <p className="text-xs text-[#B2B6C0] mt-0.5 leading-snug">{n.body}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Role / Demo Mode Selector */}
          <button
            type="button"
            onClick={onOpenAuth}
            className="hidden md:inline-flex items-center gap-2.5 min-h-[42px] px-3 bg-[#17181B] border border-[#282A30] hover:border-[#00D9FF]/60 transition-colors cursor-pointer"
            title="Switch active role or learn about Demo Mode"
          >
            <Avatar profile={activeProfile} sizeClass="w-7 h-7" />
            <span className="flex flex-col items-start leading-tight">
              <span className="font-heading text-xs font-semibold text-[#F5F5F5]">{roleLabel}</span>
              <span className="font-mono-tech text-[10px] text-[#00D9FF] uppercase tracking-[0.08em]">
                {isConnectedMode ? activeProfile.username : 'Demo Role'}
              </span>
            </span>
          </button>

          {/* Primary CTA: Host a Battle → directly opens the 5-step creation wizard */}
          <Link
            to="/control?tab=create"
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[42px] px-4 cf-cut-btn cf-streak-wrap bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.06em] transition-colors whitespace-nowrap"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            Host a Battle
          </Link>

          {/* Mobile Menu Button */}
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
                `px-4 py-3 font-heading text-sm font-semibold uppercase tracking-[0.1em] border ${
                  isActive
                    ? 'bg-[#17181B] border-[#FF5722] text-[#F5F5F5]'
                    : 'bg-transparent border-[#282A30] text-[#B2B6C0]'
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
              className="flex items-center justify-center gap-2 min-h-[46px] bg-[#17181B] border border-[#282A30] font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F5F5]"
            >
              <Shield className="w-4 h-4 text-[#00D9FF]" />
              {roleLabel}
            </button>
            <Link
              to="/control?tab=create"
              className="flex items-center justify-center gap-1.5 min-h-[46px] cf-cut-btn bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.08em]"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Host a Battle
            </Link>
          </div>
          <Link
            to={`/profile/${activeProfile.id}`}
            className="px-4 py-3 text-center font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[#00D9FF] border border-[#282A30]"
          >
            View My Profile (@{activeProfile.username})
          </Link>
        </div>
      )}
    </header>
  );
}
