import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Gift,
  Lock,
  ShieldCheck,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { RewardItem, RewardStatus } from '../types';

type FilterOption = 'All' | RewardStatus;

const FILTERS: FilterOption[] = ['All', 'Available', 'Upcoming', 'Completed'];

export const RewardsSection: React.FC = () => {
  const { rewards, user, isAuthenticated, claimRewardDemo } = usePlatform();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedReward, setSelectedReward] = useState<RewardItem | null>(null);

  const filteredRewards = useMemo(() => {
    if (activeFilter === 'All') return rewards;
    return rewards.filter((r) => r.status === activeFilter);
  }, [activeFilter, rewards]);

  const statusBadge = (status: RewardStatus) => {
    if (status === 'Available') {
      return 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300';
    }
    if (status === 'Upcoming') {
      return 'border-blue-400/40 bg-blue-500/15 text-sky-300';
    }
    return 'border-slate-500/40 bg-slate-500/15 text-slate-300';
  };

  const isClaimedByUser = (rewardId: string) =>
    isAuthenticated && user.claimedRewards.some((c) => c.rewardId === rewardId);

  return (
    <section id="rewards" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-violet-300">
              <Gift className="h-3.5 w-3.5" />
              Rewards &amp; Prizes Vault
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Exclusive Community Rewards
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
              Redeem fictional competition points for creator hardware setups, esports peripherals,
              limited merch vaults, and VIP community passes.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/10 bg-[#0b1020] p-1.5">
            {FILTERS.map((status) => {
              const active = activeFilter === status;
              const count =
                status === 'All'
                  ? rewards.length
                  : rewards.filter((r) => r.status === status).length;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setActiveFilter(status)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {status}
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Rewards Grid */}
        {filteredRewards.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/10 bg-[#0a0f1f] py-16 text-center">
            <Gift className="mx-auto h-9 w-9 text-slate-600" />
            <p className="mt-3 text-sm font-semibold text-white">No rewards in this category</p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="mt-3 rounded-xl border border-blue-500/30 bg-blue-500/15 px-4 py-2 text-xs font-semibold text-sky-300"
            >
              Show All Rewards
            </button>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredRewards.map((reward) => {
              const claimed = isClaimedByUser(reward.id);
              const canAfford = isAuthenticated && user.points >= reward.pointsRequired;

              return (
                <article
                  key={reward.id}
                  className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
                >
                  {/* Visual Cover */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070a14]">
                    <img
                      src={reward.image}
                      alt={reward.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090e1d] via-transparent to-black/25" />

                    <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${statusBadge(
                          reward.status
                        )}`}
                      >
                        {reward.status}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-md">
                        {reward.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3.5 rounded-xl border border-white/15 bg-[#070b17]/85 px-3 py-1 font-mono text-xs font-bold text-emerald-400 backdrop-blur-md">
                      ${reward.valueUsd.toLocaleString()} Value
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-lg font-bold text-white">{reward.title}</h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                      {reward.description}
                    </p>

                    <div className="mt-4 space-y-2 rounded-2xl border border-white/[0.07] bg-[#070b17] p-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Redemption Cost</span>
                        <span className="font-mono font-bold text-sky-300">
                          {reward.pointsRequired.toLocaleString()} pts
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Claim Status</span>
                        <span className="font-medium text-slate-200">
                          {claimed
                            ? 'Claimed (Demo)'
                            : reward.status === 'Available'
                            ? `${reward.stockRemaining} of ${reward.totalStock} left`
                            : reward.status}
                        </span>
                      </div>
                      <div className="border-t border-white/[0.06] pt-2 text-[11px] text-slate-400">
                        <span className="font-medium text-slate-300">Eligibility:</span>{' '}
                        {reward.eligibility}
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedReward(reward)}
                        className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:border-blue-400/50 hover:bg-white/[0.08]"
                      >
                        View Details
                      </button>

                      {reward.status === 'Available' ? (
                        <button
                          type="button"
                          onClick={() => claimRewardDemo(reward.id)}
                          className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                            canAfford
                              ? 'bg-gradient-to-r from-blue-500 to-violet-600 text-white shadow-lg shadow-blue-600/20 hover:brightness-110'
                              : 'border border-blue-500/30 bg-blue-500/15 text-sky-200 hover:bg-blue-500/25'
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          {claimed ? 'Claim Again' : 'Demo Claim'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedReward(reward)}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs font-semibold text-slate-400"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          {reward.status}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Reward Detail Modal */}
      {selectedReward && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedReward(null)}
        >
          <div
            className="animate-modal max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-700/60 bg-[#0b101f] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-[#070a14]">
              <img
                src={selectedReward.image}
                alt={selectedReward.title}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b101f] via-[#0b101f]/25 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedReward(null)}
                className="absolute right-4 top-4 rounded-xl border border-white/15 bg-black/60 p-2 text-white backdrop-blur-md hover:bg-black/80"
                aria-label="Close reward details"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${statusBadge(
                    selectedReward.status
                  )}`}
                >
                  {selectedReward.status}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur-md">
                  <Tag className="h-3 w-3 text-sky-400" />
                  {selectedReward.category}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    {selectedReward.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Eligibility: {selectedReward.eligibility}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-2xl font-bold text-emerald-400">
                    ${selectedReward.valueUsd.toLocaleString()}
                  </p>
                  <p className="font-mono text-xs text-sky-300">
                    {selectedReward.pointsRequired.toLocaleString()} demo points
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedReward.longDescription}
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-[#070b17] p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Included Highlights
                </p>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selectedReward.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-500/20 bg-blue-500/10 px-4 py-3 text-xs text-blue-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-sky-400" />
                  <span>
                    Simulated demo claim — deducts fictional points and records to Member Hub.
                  </span>
                </div>
                {isAuthenticated && (
                  <span className="font-mono font-semibold text-white">
                    Balance: {user.points.toLocaleString()} pts
                  </span>
                )}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedReward(null)}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/[0.08]"
                >
                  Close
                </button>
                {selectedReward.status === 'Available' && (
                  <button
                    type="button"
                    onClick={() => {
                      const ok = claimRewardDemo(selectedReward.id);
                      if (ok) setSelectedReward(null);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
                  >
                    <Sparkles className="h-4 w-4" />
                    Simulate Claim ({selectedReward.pointsRequired.toLocaleString()} pts)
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
