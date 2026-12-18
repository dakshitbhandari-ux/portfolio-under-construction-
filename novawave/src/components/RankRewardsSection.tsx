import React from 'react';
import { CheckCircle2, Lock, ShieldCheck, Sparkles, Trophy } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { RANK_MILESTONES } from '../data/mockData';

export const RankRewardsSection: React.FC = () => {
  const { user, isAuthenticated, claimMilestoneDemo, copyCreatorCode } = usePlatform();

  const totalPool = RANK_MILESTONES.reduce((sum, m) => sum + m.demoBonusUsd, 0);
  const currentPoints = isAuthenticated ? user.points : 0;

  return (
    <section className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header Banner */}
        <div className="nw-bokeh-bg relative overflow-hidden rounded-[20px] border border-[#29436a] bg-[#060c1a] p-6 text-center sm:p-8">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#8a96ab]">
            VIP MILESTONE POOL · DEMO
          </p>
          <p className="nw-outlined-blue mt-2 text-5xl leading-none sm:text-6xl">
            ${totalPool.toLocaleString()}
          </p>
          <h1 className="mt-2 font-display text-xl font-extrabold italic uppercase tracking-wide text-white sm:text-2xl">
            BONUS RANK REWARDS
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#a1abbc] sm:text-sm">
            Progress through NovaWave Club Tiers from Bronze to Obsidian using demo code{' '}
            <button
              type="button"
              onClick={copyCreatorCode}
              className="font-mono font-bold text-[#37ff00] underline decoration-[#37ff00]/50 underline-offset-2"
            >
              NOVAWAVE
            </button>
            . Current Balance:{' '}
            <strong className="font-mono text-[#37ff00]">{currentPoints.toLocaleString()} pts</strong>{' '}
            ({isAuthenticated ? `${user.claimedMilestones.length}/${RANK_MILESTONES.length} claimed` : 'Demo guest'}).
          </p>
        </div>

        {/* Compliance Banner */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-500/25 bg-blue-500/[0.08] px-4 py-3 text-xs text-blue-200">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
          <p>
            <strong className="text-white">Simulated Progression:</strong> Claiming an unlocked
            milestone logs the demo tier badge to your account and awards +1,500 bonus demonstration
            points. No real monetary payouts occur.
          </p>
        </div>

        {/* Tier Cards Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {RANK_MILESTONES.map((tier, index) => {
            const isClaimed = isAuthenticated && user.claimedMilestones.includes(tier.id);
            const progress = Math.min(100, Math.round((currentPoints / tier.pointsRequired) * 100));
            const isUnlocked = currentPoints >= tier.pointsRequired;

            return (
              <article
                key={tier.id}
                className={`glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-5 transition ${
                  isUnlocked && !isClaimed
                    ? 'border-emerald-400/50 shadow-lg shadow-emerald-950/30'
                    : ''
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tier.accentGradient}`}
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${tier.accentGradient} font-mono text-xs font-bold text-white shadow-md`}
                    >
                      T{index + 1}
                    </span>

                    {isClaimed ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Claimed
                      </span>
                    ) : isUnlocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/40 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-200">
                        <Sparkles className="h-3.5 w-3.5" />
                        Ready to Claim
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-400">
                        <Lock className="h-3 w-3" />
                        Locked
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-display text-xl font-bold text-white">
                    {tier.tierName}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{tier.perkSummary}</p>

                  <div className="mt-4 rounded-2xl border border-white/[0.07] bg-[#070b15] p-3.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Demo Tier Bonus</span>
                      <span className="font-mono text-base font-extrabold text-[#37ff00]">
                        ${tier.demoBonusUsd.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Milestone Target</span>
                      <span className="font-mono text-slate-200">
                        {tier.pointsRequired.toLocaleString()} pts
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${tier.accentGradient} transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  {isClaimed ? (
                    <button
                      type="button"
                      disabled
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-300 opacity-80"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Milestone Claimed (Demo)
                    </button>
                  ) : isUnlocked ? (
                    <button
                      type="button"
                      onClick={() =>
                        claimMilestoneDemo(tier.id, tier.tierName, tier.demoBonusUsd)
                      }
                      className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 via-sky-500 to-blue-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition hover:brightness-110"
                    >
                      <Trophy className="h-4 w-4" />
                      Claim {tier.tierName} Bonus (Demo)
                    </button>
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] py-2.5 text-center font-mono text-[11px] text-slate-400">
                      Need {(tier.pointsRequired - currentPoints).toLocaleString()} more pts
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
