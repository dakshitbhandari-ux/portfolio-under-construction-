import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Info,
  ShieldAlert,
  Sparkles,
  Ticket,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { RaffleItem, RaffleStatus } from '../types';

const STATUS_FILTERS: ('All' | RaffleStatus)[] = ['All', 'Active', 'Closing Soon', 'Completed'];

export const RafflesSection: React.FC<{ defaultScope?: 'all' | 'community' | 'vip' }> = ({
  defaultScope = 'all',
}) => {
  const { raffles, user, isAuthenticated, enterRaffleDemo } = usePlatform();
  const [filter, setFilter] = useState<'All' | RaffleStatus>('All');
  const [raffleScope, setRaffleScope] = useState<'all' | 'community' | 'vip'>(defaultScope);
  const [selectedRaffle, setSelectedRaffle] = useState<RaffleItem | null>(null);

  React.useEffect(() => {
    setRaffleScope(defaultScope);
  }, [defaultScope]);

  const filteredRaffles = useMemo(() => {
    return raffles.filter((r) => {
      const statusOk = filter === 'All' || r.status === filter;
      const scopeOk = raffleScope === 'all' || r.raffleType === raffleScope;
      return statusOk && scopeOk;
    });
  }, [filter, raffleScope, raffles]);

  const badgeStyle = (status: RaffleStatus) => {
    if (status === 'Active') return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300';
    if (status === 'Closing Soon') return 'border-amber-400/40 bg-amber-500/15 text-amber-300';
    return 'border-slate-500/40 bg-slate-500/15 text-slate-300';
  };

  const connectedPlatformsCount = user.connectedAccounts.filter((a) => a.connected).length;

  return (
    <section id="raffles" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              <Ticket className="h-3.5 w-3.5" />
              Community Raffles &amp; Giveaways
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live Community Draws
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Enter free community draws unlocked by verified club participation and connected
              creator accounts.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0b1020] p-1.5">
            {STATUS_FILTERS.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  filter === status
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Community vs VIP Scope Switcher + Entry Multiplier Luck Card */}
        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <div className="glass-panel flex flex-col justify-between rounded-2xl p-4 lg:col-span-5">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Raffle Track
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-xl bg-[#070b15] p-1">
                {(
                  [
                    ['all', 'All Draws'],
                    ['community', 'Community'],
                    ['vip', 'VIP Club'],
                  ] as const
                ).map(([scopeId, label]) => (
                  <button
                    key={scopeId}
                    type="button"
                    onClick={() => setRaffleScope(scopeId)}
                    className={`rounded-lg py-2 text-xs font-semibold transition ${
                      raffleScope === scopeId
                        ? 'bg-gradient-to-r from-emerald-500 to-sky-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-3 text-[11px] text-slate-400">
              Switch between free <strong className="text-slate-200">Community Raffles</strong> and
              milestone-unlocked <strong className="text-slate-200">VIP Club Draws</strong>.
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Your Free Demo Entry Multiplier Breakdown
              </p>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                {1 + (connectedPlatformsCount >= 3 ? 2 : 1)}× Demo Weight Active
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                { label: 'Verified Club', bonus: '+1 Entry', active: isAuthenticated },
                { label: 'Kick Linked', bonus: '+2 Bonus', active: user.connectedAccounts.some((a) => a.platform === 'Kick' && a.connected) },
                { label: 'Discord Role', bonus: '+1 Bonus', active: user.connectedAccounts.some((a) => a.platform === 'Discord' && a.connected) },
                { label: 'Platinum+ Tier', bonus: 'VIP Access', active: isAuthenticated },
              ].map((pill) => (
                <div
                  key={pill.label}
                  className={`rounded-xl border px-3 py-2 text-xs ${
                    pill.active
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-white/10 bg-[#070b15] text-slate-500'
                  }`}
                >
                  <p className="font-semibold">{pill.label}</p>
                  <p className="mt-0.5 font-mono text-[10px]">{pill.bonus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clear Simulation Notice */}
        <div className="mt-4 flex items-start gap-3 rounded-2xl border border-blue-500/25 bg-blue-500/[0.08] px-4 py-3.5 text-xs text-blue-200">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
          <p className="leading-relaxed">
            <strong className="text-white">Interactive Simulation Notice:</strong> All raffles and
            giveaways on NovaWave are free UI demonstrations using fictional entries. No real-money
            wagering, deposits, paid tickets, or cash payouts occur on this platform.
          </p>
        </div>

        {/* Raffle Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredRaffles.map((raffle) => {
            const userEntries = isAuthenticated ? user.raffleEntries[raffle.id] ?? 0 : 0;
            const isClosed = raffle.status === 'Completed';
            const maxedOut = userEntries >= raffle.maxDemoEntriesPerUser;

            return (
              <article
                key={raffle.id}
                className={`${
                  raffle.raffleType === 'vip' ? 'nw-card-gold' : 'nw-card'
                } glass-panel-hover group flex flex-col overflow-hidden sm:flex-row`}
              >
                {/* Left Thumbnail */}
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#070a14] sm:aspect-auto sm:w-52">
                  <img
                    src={raffle.image}
                    alt={raffle.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090e1d] via-transparent to-black/25 sm:bg-gradient-to-r sm:from-transparent sm:to-[#0a1020]/70" />
                  <span
                    className={`absolute left-3 top-3 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${badgeStyle(
                      raffle.status
                    )}`}
                  >
                    {raffle.status}
                  </span>
                </div>

                {/* Right Content */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-emerald-400">
                        <Trophy className="h-3.5 w-3.5" />
                        ${raffle.rewardValueUsd.toLocaleString()} Prize
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <CalendarClock className="h-3.5 w-3.5 text-sky-400" />
                        {raffle.closingLabel}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-display text-lg font-bold text-white">
                      {raffle.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {raffle.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#070b17] px-2.5 py-1.5 font-mono">
                        <Users className="h-3.5 w-3.5 text-sky-400" />
                        {raffle.entriesCount.toLocaleString()} entries
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#070b17] px-2.5 py-1.5">
                        <Ticket className="h-3.5 w-3.5 text-violet-400" />
                        Your Demo Entries:{' '}
                        <strong className="font-mono text-white">
                          {userEntries}/{raffle.maxDemoEntriesPerUser}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-white/[0.07] pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedRaffle(raffle)}
                      className="rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/[0.08]"
                    >
                      View Details
                    </button>

                    {!isClosed ? (
                      <button
                        type="button"
                        onClick={() => enterRaffleDemo(raffle.id)}
                        disabled={maxedOut}
                        className={`${
                          raffle.raffleType === 'vip' ? 'nw-btn-gold' : 'nw-btn-primary'
                        } inline-flex flex-1 items-center justify-center gap-1.5 px-3.5 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-55`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {maxedOut ? 'Max Entries Held' : 'Enter Demo Raffle'}
                      </button>
                    ) : (
                      <span className="flex-1 text-right text-xs font-medium text-slate-500">
                        Winners Posted Below
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Raffle Details & Simulated Entry Modal */}
      {selectedRaffle && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedRaffle(null)}
        >
          <div
            className="animate-modal max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-700/60 bg-[#0b101f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#070a14]">
              <img
                src={selectedRaffle.image}
                alt={selectedRaffle.title}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b101f] via-[#0b101f]/20 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedRaffle(null)}
                className="absolute right-4 top-4 rounded-xl border border-white/15 bg-black/60 p-2 text-white hover:bg-black/80"
                aria-label="Close raffle modal"
              >
                <X className="h-4 w-4" />
              </button>
              <span
                className={`absolute bottom-4 left-6 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${badgeStyle(
                  selectedRaffle.status
                )}`}
              >
                {selectedRaffle.status} • {selectedRaffle.winnerCount}{' '}
                {selectedRaffle.winnerCount === 1 ? 'Winner' : 'Winners'}
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedRaffle.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{selectedRaffle.closingLabel}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-bold text-emerald-400">
                    ${selectedRaffle.rewardValueUsd.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-slate-400">Fictional Value</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedRaffle.description}
              </p>

              {/* Entry Multiplier Breakdown */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#070b17] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Community Entry Weighting (Demo Rules)
                </p>
                <ul className="mt-3 space-y-2 text-xs text-slate-200">
                  <li className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      Verified Club Profile
                    </span>
                    <span className="font-mono text-emerald-300">+1 Base Entry</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-sky-400" />
                      Connected Creator Platforms ({connectedPlatformsCount}/4 linked)
                    </span>
                    <span className="font-mono text-sky-300">
                      {connectedPlatformsCount >= 3 ? '+1 Bonus Active' : 'Link 3+ for +1'}
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <Info className="h-4 w-4 text-violet-400" />
                      Total Simulated Entries in Draw
                    </span>
                    <span className="font-mono text-white">
                      {selectedRaffle.entriesCount.toLocaleString()}
                    </span>
                  </li>
                </ul>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
                * Simulation only: Entering increments your free demonstration entry count and logs
                the simulated action to your Member Hub and Activity Feed. No monetary cost.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedRaffle(null)}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.08]"
                >
                  Close
                </button>
                {selectedRaffle.status !== 'Completed' && (
                  <button
                    type="button"
                    onClick={() => {
                      const ok = enterRaffleDemo(selectedRaffle.id);
                      if (ok) {
                        setSelectedRaffle((prev) =>
                          prev ? { ...prev, entriesCount: prev.entriesCount + 1 } : null
                        );
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 hover:brightness-110"
                  >
                    <Ticket className="h-4 w-4" />
                    Confirm Free Demo Entry
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
