import React, { useEffect, useState } from 'react';
import {
  Clock,
  Layers,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export const JackpotSection: React.FC = () => {
  const { competition, simulatePoolContribution } = usePlatform();
  const [secondsLeft, setSecondsLeft] = useState(competition.nextPoolUpdateMinutes * 60 + 18);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : competition.nextPoolUpdateMinutes * 60));
    }, 1000);
    return () => window.clearInterval(id);
  }, [competition.nextPoolUpdateMinutes]);

  const progressPct = Math.min(
    100,
    Math.round((competition.currentJackpotUsd / competition.jackpotGoalUsd) * 1000) / 10
  );

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const distribution = [
    {
      label: 'Top 15 Leaderboard Pool',
      share: '50%',
      amount: Math.round(competition.jackpotGoalUsd * 0.5),
      color: 'from-sky-400 to-blue-600',
    },
    {
      label: 'Community Milestone Drops',
      share: '30%',
      amount: Math.round(competition.jackpotGoalUsd * 0.3),
      color: 'from-violet-400 to-purple-600',
    },
    {
      label: 'Active Free Raffle Vault',
      share: '20%',
      amount: Math.round(competition.jackpotGoalUsd * 0.2),
      color: 'from-emerald-400 to-teal-500',
    },
  ];

  return (
    <section id="jackpot" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="nw-card-green relative overflow-hidden rounded-[22px] p-6 shadow-2xl shadow-black/50 sm:p-10">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/20 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Community Reward Pool • Simulated Meter
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Season 04 Community Jackpot
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
                Every verified challenge completion and community streak grows the shared Season 04
                reward pool. Once the community goal hits 100%, bonus hardware drops unlock for all
                eligible tiers.
              </p>

              {/* Main Pool Progress Visualization */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-[#070b17]/90 p-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Current Fictional Pool
                    </p>
                    <p className="mt-1 font-mono text-3xl font-bold text-white sm:text-4xl">
                      ${competition.currentJackpotUsd.toLocaleString()}
                      <span className="ml-2 text-sm font-medium text-slate-400">
                        / ${competition.jackpotGoalUsd.toLocaleString()} Goal
                      </span>
                    </p>
                  </div>
                  <span className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 font-mono text-sm font-bold text-emerald-300">
                    {progressPct}% Unlocked
                  </span>
                </div>

                {/* Animated Glowing Progress Bar */}
                <div className="relative mt-4 h-4 w-full overflow-hidden rounded-full bg-slate-800/90 p-0.5 ring-1 ring-white/10">
                  <div
                    className="relative h-full overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-indigo-500 to-emerald-400 transition-all duration-700 ease-out"
                    style={{ width: `${progressPct}%` }}
                  >
                    <div className="animate-shimmer absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-sky-400" />
                      <strong className="text-white">
                        {competition.eligibleParticipants.toLocaleString()}
                      </strong>{' '}
                      Eligible Members
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-violet-400" />
                      Next Snapshot:{' '}
                      <strong className="font-mono text-white">
                        {mins}:{secs}
                      </strong>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={simulatePoolContribution}
                    disabled={competition.currentJackpotUsd >= competition.jackpotGoalUsd}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-blue-400/40 bg-blue-500/15 px-3.5 py-1.5 text-xs font-semibold text-sky-200 transition hover:bg-blue-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Zap className="h-3.5 w-3.5 text-emerald-400" />
                    {competition.currentJackpotUsd >= competition.jackpotGoalUsd
                      ? 'Goal Reached (100%)'
                      : 'Simulate Activity (+$1,250)'}
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Distribution Breakdown Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#080d1b]/90 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="h-4 w-4 text-sky-400" />
                    <h3 className="font-display text-base font-bold text-white">
                      Reward Distribution Plan
                    </h3>
                  </div>
                  <Target className="h-4 w-4 text-violet-400" />
                </div>

                <p className="mt-1.5 text-xs text-slate-400">
                  Transparent seasonal allocation across leaderboard finishers, community goals, and
                  free member raffles.
                </p>

                <div className="mt-5 space-y-4">
                  {distribution.map((tier) => (
                    <div
                      key={tier.label}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-white">{tier.label}</span>
                        <span className="font-mono font-bold text-emerald-400">
                          ${tier.amount.toLocaleString()} ({tier.share})
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${tier.color}`}
                          style={{ width: tier.share }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 px-3.5 py-2.5 text-xs text-blue-200">
                  <TrendingUp className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    All pool values are <strong>fictional demonstration figures</strong> showcasing
                    live UI state updates.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
