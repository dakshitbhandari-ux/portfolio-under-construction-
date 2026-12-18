import React from 'react';
import {
  Activity,
  Award,
  BadgeCheck,
  Crown,
  Gift,
  Radio,
  Sparkles,
  Ticket,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { ActivityType } from '../types';

export const WinnersAndActivitySection: React.FC = () => {
  const { winners, activities } = usePlatform();

  const activityIcon = (type: ActivityType) => {
    switch (type) {
      case 'rank':
        return <TrendingUp className="h-4 w-4 text-emerald-400" />;
      case 'reward':
        return <Gift className="h-4 w-4 text-violet-400" />;
      case 'milestone':
        return <Sparkles className="h-4 w-4 text-amber-400" />;
      case 'raffle':
        return <Ticket className="h-4 w-4 text-sky-400" />;
      default:
        return <Trophy className="h-4 w-4 text-blue-400" />;
    }
  };

  return (
    <section id="winners" className="relative py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Recent Winners Showcase (7 cols) */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-300">
              <Crown className="h-3.5 w-3.5" />
              Verified Hall of Winners • Demo Archive
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recent Winners
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Transparent community log of recent fictional competition and giveaway recipients.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {winners.map((winner) => (
                <div
                  key={winner.id}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${winner.avatarGradient} text-sm font-bold text-white shadow-md`}
                      >
                        {winner.avatarInitials}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h3 className="truncate font-display text-sm font-bold text-white">
                            {winner.username}
                          </h3>
                          <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                        </div>
                        <p className="text-[11px] text-slate-400">{winner.date}</p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
                      ${winner.rewardValueUsd.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#070b17] p-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                      <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span className="truncate">{winner.rewardWon}</span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-slate-400">{winner.eventName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Live Simulated Activity Feed (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0a0f1f]/95 p-6 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-sky-400" />
                    <h3 className="font-display text-lg font-bold text-white">Recent Activity</h3>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Updates live when you claim demo rewards or enter raffles.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  <Radio className="h-3 w-3 animate-pulse" />
                  Simulated
                </span>
              </div>

              <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1 max-h-[480px]">
                {activities.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-3.5 transition hover:border-blue-400/25 hover:bg-white/[0.04]"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#070b17]">
                      {activityIcon(item.type)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold leading-snug text-white">
                          {item.title}
                        </p>
                        <span className="shrink-0 font-mono text-[10px] text-slate-500">
                          {item.timestamp}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 border-t border-white/[0.08] pt-3 text-center text-[11px] text-slate-500">
                All activity entries above are clearly labeled simulated demonstration events.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
