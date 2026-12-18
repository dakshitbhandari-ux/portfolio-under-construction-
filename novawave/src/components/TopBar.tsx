import React from 'react';
import {
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Sparkles,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from './BrandLogo';

interface TopBarProps {
  onToggleLeftSidebar: () => void;
  onToggleChatSidebar: () => void;
  onOpenSearch: () => void;
  chatOpen: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({
  onToggleLeftSidebar,
  onToggleChatSidebar,
  onOpenSearch,
  chatOpen,
}) => {
  const {
    viewMode,
    setViewMode,
    isAuthenticated,
    user,
    openAuthModal,
    signOutDemo,
  } = usePlatform();

  return (
    <header className="sticky top-0 z-40 h-[68px] border-b border-[#1a2b46] bg-[#050b18]/95 shadow-[0_10px_30px_rgba(1,5,12,0.55)] backdrop-blur-xl">
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-5">
        {/* Left: Hamburger + Metallic Outlined Wordmark + Live Online Presence */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLeftSidebar}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#29436a]/70 bg-[#060c1a] text-[#a1abbc] transition hover:border-[#1583fa] hover:text-white"
            aria-label="Toggle navigation sidebar"
          >
            <Menu className="h-4 w-4" />
          </button>

          <BrandLogo onClick={() => setViewMode('home')} />

          <span className="hidden items-center gap-1.5 rounded-full border border-[#1a2b46] bg-[#070e1d] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#8a96ab] xl:inline-flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#37ff00] shadow-[0_0_8px_#37ff00]" />
            1,428 online
          </span>
        </div>

        {/* Center Quick-Jump Search Pill (⌘K) */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden w-full max-w-[300px] items-center justify-between gap-2 rounded-lg border border-[#1a2b46] bg-[#060c1a] px-3 py-1.5 text-xs text-[#6d7d96] transition hover:border-[#1583fa] hover:text-[#b9c6db] md:flex"
          aria-label="Quick search pages and games"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 text-[#0099ff]" />
            Search games, races, players...
          </span>
          <kbd className="rounded border border-[#29436a]/70 bg-[#0b152a] px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#8a96ab]">
            ⌘K
          </kbd>
        </button>

        {/* Right: Points + Profile/Auth + Chat Panel Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#29436a]/70 bg-[#060c1a] text-[#a1abbc] hover:border-[#1583fa] hover:text-white md:hidden"
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>

          {isAuthenticated ? (
            <>
              <button
                type="button"
                onClick={() => setViewMode('rewards')}
                className="hidden items-center gap-1.5 rounded-lg border border-[#29436a]/70 bg-[#060c1a] px-3 py-1.5 text-xs font-semibold transition hover:border-[#2e8545] sm:inline-flex"
                title="View Rewards Vault"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#37ff00]" />
                <span className="font-mono font-bold text-[#37ff00]">
                  {user.points.toLocaleString()}
                </span>
                <span className="text-[10px] text-[#7c8aa3]">pts</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'member' ? 'home' : 'member')}
                className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition ${
                  viewMode === 'member'
                    ? 'border-[#1583fa] bg-[#0c1930]'
                    : 'border-[#29436a]/70 bg-[#060c1a] hover:border-[#1583fa]'
                }`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-md border border-[#29436a] bg-[#0c1930] font-mono text-[10px] font-bold text-[#68c0fc]">
                  {user.avatarInitials}
                </span>
                <span className="hidden text-xs font-semibold text-white sm:inline">
                  {user.username}
                </span>
              </button>

              <button
                type="button"
                onClick={signOutDemo}
                className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#29436a]/70 bg-[#060c1a] text-[#7c8aa3] transition hover:border-rose-500/50 hover:text-rose-300 sm:inline-flex"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="px-2.5 py-2 text-xs font-semibold text-[#f3f6fa] transition hover:text-[#0099ff]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('join')}
                className="nw-btn-primary px-4 py-2 text-xs"
              >
                Join community
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onToggleChatSidebar}
            className={`relative flex h-9 w-9 items-center justify-center rounded-lg border transition ${
              chatOpen
                ? 'border-[#1583fa] bg-[#0c1930] text-[#0099ff]'
                : 'border-[#29436a]/70 bg-[#060c1a] text-[#a1abbc] hover:border-[#1583fa] hover:text-white'
            }`}
            aria-label="Toggle community chat panel"
            title="Toggle community chat"
          >
            <MessageSquare className="h-4 w-4" />
            <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#37ff00]" />
          </button>
        </div>
      </div>
    </header>
  );
};
