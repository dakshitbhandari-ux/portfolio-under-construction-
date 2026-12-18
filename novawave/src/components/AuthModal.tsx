import React, { useState } from 'react';
import { ShieldCheck, Sparkles, UserCheck, Users, X } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { BrandLogo } from './BrandLogo';

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, closeAuthModal, authModalTab, signInAsDemo } = usePlatform();
  const [tab, setTab] = useState<'login' | 'join'>(authModalTab);
  const [customUsername, setCustomUsername] = useState('');

  React.useEffect(() => {
    setTab(authModalTab);
  }, [authModalTab, isAuthModalOpen]);

  if (!isAuthModalOpen) return null;

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signInAsDemo('member', customUsername || 'NovaGuest');
    setCustomUsername('');
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={closeAuthModal}
    >
      <div
        className="animate-modal relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-700/50 bg-[#0b101f] p-6 shadow-2xl shadow-blue-950/60 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />

        <div className="relative flex items-start justify-between">
          <BrandLogo />
          <button
            type="button"
            onClick={closeAuthModal}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:border-white/20 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative mt-5 rounded-2xl border border-blue-500/20 bg-blue-500/10 px-3.5 py-2.5 text-xs text-blue-200">
          <span className="font-semibold text-blue-300">Demo Authentication:</span> No real passwords,
          emails, or payment details are collected. Instant local simulation only.
        </div>

        <div className="relative mt-5 grid grid-cols-2 rounded-xl bg-slate-900/90 p-1 ring-1 ring-white/10">
          <button
            type="button"
            onClick={() => setTab('login')}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              tab === 'login'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Instant Demo Login
          </button>
          <button
            type="button"
            onClick={() => setTab('join')}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              tab === 'join'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Join as Guest
          </button>
        </div>

        {tab === 'login' ? (
          <div className="relative mt-5 space-y-3">
            <h2 id="auth-modal-title" className="text-lg font-bold text-white">
              Choose a Demo Experience
            </h2>
            <p className="text-xs leading-relaxed text-slate-400">
              Explore NovaWave as an active Platinum Club member or inspect the platform management tools
              inside the Admin Console.
            </p>

            <button
              type="button"
              onClick={() => signInAsDemo('member')}
              className="group flex w-full items-center gap-3.5 rounded-2xl border border-blue-500/30 bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-violet-600/15 p-4 text-left transition hover:border-blue-400/60 hover:from-blue-600/25 hover:to-violet-600/25"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-sky-400 ring-1 ring-blue-400/30">
                <UserCheck className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-white">
                  Sign in as Demo Member (NovaDakshit)
                </span>
                <span className="mt-0.5 block text-xs text-slate-400">
                  Platinum Tier • 29,850 demo pts • Claim rewards & enter raffles
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => signInAsDemo('admin')}
              className="group flex w-full items-center gap-3.5 rounded-2xl border border-violet-500/30 bg-violet-500/10 p-4 text-left transition hover:border-violet-400/60 hover:bg-violet-500/20"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300 ring-1 ring-violet-400/30">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="flex-1">
                <span className="block text-sm font-semibold text-white">
                  Sign in as Demo Admin
                </span>
                <span className="mt-0.5 block text-xs text-slate-400">
                  Edit leaderboard scores, manage competitions, rewards & giveaways
                </span>
              </span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleJoinSubmit} className="relative mt-5 space-y-4">
            <div>
              <h2 id="auth-modal-title" className="text-lg font-bold text-white">
                Create a Simulated Club Handle
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Pick any display handle to preview the Member Hub, leaderboard badge, and reward vault.
              </p>
            </div>

            <div>
              <label htmlFor="demo-handle" className="block text-xs font-medium text-slate-300">
                Community Username
              </label>
              <div className="mt-1.5 flex items-center rounded-xl border border-white/10 bg-[#070b16] px-3.5 focus-within:border-blue-500/60 focus-within:ring-2 focus-within:ring-blue-500/20">
                <Users className="h-4 w-4 text-slate-500" />
                <input
                  id="demo-handle"
                  type="text"
                  maxLength={20}
                  value={customUsername}
                  onChange={(e) => setCustomUsername(e.target.value)}
                  placeholder="e.g. PixelNova_GG"
                  className="w-full bg-transparent px-2.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
            >
              <Sparkles className="h-4 w-4" />
              Enter NovaWave Club (Demo)
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
