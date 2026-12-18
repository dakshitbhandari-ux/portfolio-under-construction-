import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Crown,
  Flame,
  Info,
  Medal,
  Minus,
  Search,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import type { LeaderboardParticipant, Timeframe } from '../types';

type SortKey = 'rank' | 'points' | 'activityScore' | 'rewardAmount';

const TIMEFRAME_TABS: { id: Timeframe; label: string }[] = [
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
  { id: 'all_time', label: 'All Time' },
];

const TIER_STYLES: Record<string, string> = {
  Obsidian: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
  Diamond: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
  Platinum: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  Gold: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  Silver: 'border-slate-400/30 bg-slate-500/15 text-slate-300',
};

export const LeaderboardSection: React.FC = () => {
  const { participants, user, isAuthenticated, competition } = usePlatform();
  const [timeframe, setTimeframe] = useState<Timeframe>('weekly');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('rank');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [visibleCount, setVisibleCount] = useState(10);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState<LeaderboardParticipant | null>(
    null
  );
  const [timer, setTimer] = useState({ days: 6, hours: 13, mins: 58, secs: 42 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(competition.endsAtIso).getTime() - Date.now());
      setTimer({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [competition.endsAtIso]);

  const rankedParticipants = useMemo(() => {
    const sorted = [...participants].sort((a, b) => {
      const diff = b.metrics[timeframe].points - a.metrics[timeframe].points;
      if (diff !== 0) return diff;
      return b.metrics[timeframe].activityScore - a.metrics[timeframe].activityScore;
    });
    return sorted.map((participant, index) => ({
      participant,
      rank: index + 1,
      stats: participant.metrics[timeframe],
    }));
  }, [participants, timeframe]);

  const podium = rankedParticipants.slice(0, 3);
  const podiumVisualOrder = useMemo(() => {
    if (podium.length < 3) return podium;
    return [podium[1], podium[0], podium[2]];
  }, [podium]);

  const filteredAndSorted = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? rankedParticipants.filter(
          (entry) =>
            entry.participant.username.toLowerCase().includes(q) ||
            entry.participant.displayName.toLowerCase().includes(q) ||
            entry.participant.tier.toLowerCase().includes(q)
        )
      : rankedParticipants;

    return [...list].sort((a, b) => {
      let cmp = 0;
      if (sortBy === 'rank') cmp = a.rank - b.rank;
      if (sortBy === 'points') cmp = b.stats.points - a.stats.points;
      if (sortBy === 'activityScore') cmp = b.stats.activityScore - a.stats.activityScore;
      if (sortBy === 'rewardAmount') cmp = b.stats.rewardAmount - a.stats.rewardAmount;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [rankedParticipants, searchQuery, sortBy, sortDir]);

  const displayedRows = filteredAndSorted.slice(0, visibleCount);
  const hasMore = visibleCount < filteredAndSorted.length;

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(key);
      setSortDir('asc');
    }
  };

  const renderRankMovement = (delta: number) => {
    if (delta > 0) {
      return (
        <span className="inline-flex items-center gap-0.5 rounded-md bg-[#37ff00]/10 px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#37ff00]">
          <ArrowUp className="h-3 w-3" />+{delta}
        </span>
      );
    }
    if (delta < 0) {
      return (
        <span className="inline-flex items-center gap-0.5 rounded-md bg-rose-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-rose-400">
          <ArrowDown className="h-3 w-3" />
          {delta}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-0.5 rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-[#7c8aa3]">
        <Minus className="h-3 w-3" />0
      </span>
    );
  };

  return (
    <section id="leaderboard" className="relative px-4 py-7 sm:px-6 lg:px-7">
      <div className="mx-auto max-w-6xl">
        {/* Centered Bokeh-Sky Leaderboard Hero */}
        <div className="nw-bokeh-bg mb-9 rounded-[20px] border border-[#1a2b46] bg-[#060c1a]/85 px-5 py-8 text-center">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#7c8aa3]">
            TOTAL PRIZE POOL · USD
          </p>
          <p className="nw-outlined-blue mt-2 text-5xl leading-none sm:text-6xl">
            ${competition.rewardPoolUsd.toLocaleString()}
          </p>
          <h1 className="mt-2 font-display text-xl font-extrabold italic uppercase tracking-wide text-white sm:text-2xl">
            SEASON 04 COMMUNITY LEADERBOARD
          </h1>
          <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0099ff]">
            TOP 15 WINNERS · SEASONAL STANDINGS
          </p>

          {/* Segmented Timeframe Pill Switcher */}
          <div className="mt-6 flex justify-center">
            <div
              className="inline-flex rounded-xl border border-[#29436a]/70 bg-[#050a15] p-1"
              role="tablist"
              aria-label="Leaderboard timeframe"
            >
              {TIMEFRAME_TABS.map((tab) => {
                const active = timeframe === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTimeframe(tab.id)}
                    className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                      active ? 'nw-btn-primary' : 'text-[#8a96ab] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2× Boost Callout + Collapsible Competition Rules */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#29436a]/60 bg-[#050a15] px-3 py-1 text-[11px] font-semibold text-[#b9c6db]">
              <Zap className="h-3 w-3 text-[#f4b740]" />
              <strong className="font-mono text-[#f4b740]">2×</strong> Weekend Creator Challenge Boost Active
            </span>
            <button
              type="button"
              onClick={() => setRulesOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#29436a]/60 bg-[#050a15] px-3 py-1 text-[11px] font-semibold text-[#68c0fc] transition hover:border-[#1583fa]"
            >
              <Info className="h-3 w-3" />
              Competition rules
              <ChevronDown className={`h-3 w-3 transition-transform ${rulesOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {rulesOpen && (
            <div className="mx-auto mt-4 max-w-2xl rounded-xl border border-[#1a2b46] bg-[#050a15] p-4 text-left text-xs leading-relaxed text-[#98a6be]">
              Rankings update based on total Season 04 competition points earned across verified
              community activities, weekly sprints, and club challenges. Ties are broken by Activity
              Score (0–100). Top 15 positions share the seasonal prize pool at cycle close.
            </div>
          )}
        </div>

        {/* Top 3 Metallic Podium */}
        <div
          key={timeframe}
          className="grid grid-cols-1 items-end gap-5 md:grid-cols-3 md:gap-6"
        >
          {podiumVisualOrder.map((entry) => {
            const { participant, rank, stats } = entry;
            const isFirst = rank === 1;
            const isSecond = rank === 2;

            const theme = isFirst
              ? {
                  border: 'border-[#f4b740]/55',
                  glow: 'from-[#f4b740]/16 via-[#f4b740]/4 to-transparent',
                  badge: 'bg-[#f4b740]/15 text-[#f4b740] border-[#f4b740]/35',
                  ring: 'ring-[#f4b740]/65',
                  anim: 'animate-podium-1 md:-translate-y-4',
                  label: '1ST PLACE · GOLD',
                }
              : isSecond
              ? {
                  border: 'border-[#a0b2c6]/40',
                  glow: 'from-[#a0b2c6]/14 via-[#a0b2c6]/4 to-transparent',
                  badge: 'bg-slate-300/12 text-slate-200 border-slate-300/30',
                  ring: 'ring-[#a0b2c6]/55',
                  anim: 'animate-podium-2',
                  label: '2ND PLACE · SILVER',
                }
              : {
                  border: 'border-[#d49b72]/40',
                  glow: 'from-[#d49b72]/14 via-[#d49b72]/4 to-transparent',
                  badge: 'bg-[#d49b72]/14 text-[#e2b08b] border-[#d49b72]/35',
                  ring: 'ring-[#d49b72]/55',
                  anim: 'animate-podium-3',
                  label: '3RD PLACE · BRONZE',
                };

            return (
              <div
                key={participant.id}
                onClick={() => setSelectedParticipant(participant)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedParticipant(participant);
                  }
                }}
                className={`group relative cursor-pointer overflow-hidden rounded-[18px] border ${theme.border} bg-[#070e1d] p-6 transition hover:-translate-y-1.5 hover:shadow-2xl ${theme.anim} ${
                  isFirst ? 'order-first md:order-none shadow-xl shadow-black/50' : ''
                }`}
              >
                <div
                  className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b ${theme.glow}`}
                />

                <div className="relative flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${theme.badge}`}
                  >
                    {isFirst ? <Crown className="h-3 w-3" /> : <Medal className="h-3 w-3" />}
                    {theme.label}
                  </span>
                  {renderRankMovement(stats.rankChange)}
                </div>

                <div className="relative mt-5 flex flex-col items-center text-center">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-b from-[#132444] to-[#060c1a] font-display text-lg font-bold text-white shadow-lg ring-2 ${theme.ring}`}
                  >
                    {participant.avatarInitials}
                  </div>

                  <div className="mt-3.5 flex items-center gap-1.5">
                    <h3 className="font-display text-lg font-bold text-white">
                      {participant.username}
                    </h3>
                    {participant.verified && (
                      <BadgeCheck className="h-4 w-4 text-[#0099ff]" aria-label="Verified member" />
                    )}
                  </div>

                  <span
                    className={`mt-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                      TIER_STYLES[participant.tier]
                    }`}
                  >
                    {participant.tier} Tier
                  </span>

                  <div className="nw-inset mt-5 grid w-full grid-cols-3 gap-2 p-3">
                    <div>
                      <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#6d7d96]">
                        Points
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-white sm:text-sm">
                        {stats.points.toLocaleString()}
                      </p>
                    </div>
                    <div className="border-x border-[#1a2b46]">
                      <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#6d7d96]">
                        Activity
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-bold text-[#68c0fc] sm:text-sm">
                        {stats.activityScore}/100
                      </p>
                    </div>
                    <div>
                      <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#6d7d96]">
                        Prize
                      </p>
                      <p className="mt-0.5 font-mono text-xs font-extrabold text-[#37ff00] sm:text-sm">
                        ${stats.rewardAmount.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Minimalist Giant Typographic Race Countdown */}
        <div className="my-9 flex flex-col items-center justify-center py-1 text-center">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#7c8aa3]">
            RACE ENDS IN
          </p>
          <div className="mt-2 flex items-baseline gap-3.5 font-mono text-3xl font-extrabold tracking-tight sm:gap-6 sm:text-5xl">
            <div className="flex flex-col items-center">
              <span className="text-white">{String(timer.days).padStart(2, '0')}</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#6d7d96]">Days</span>
            </div>
            <span className="text-[#29436a]">:</span>
            <div className="flex flex-col items-center">
              <span className="text-white">{String(timer.hours).padStart(2, '0')}</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#6d7d96]">Hours</span>
            </div>
            <span className="text-[#29436a]">:</span>
            <div className="flex flex-col items-center">
              <span className="text-white">{String(timer.mins).padStart(2, '0')}</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#6d7d96]">Mins</span>
            </div>
            <span className="text-[#29436a]">:</span>
            <div className="flex flex-col items-center">
              <span className="text-[#289dff]">{String(timer.secs).padStart(2, '0')}</span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#289dff]">Secs</span>
            </div>
          </div>
        </div>

        {/* Search & Sort Controls */}
        <div className="nw-card flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d7d96]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search username or tier..."
              aria-label="Search leaderboard by username"
              className="w-full rounded-lg border border-[#1a2b46] bg-[#050a15] py-2 pl-10 pr-9 text-xs text-white placeholder-[#6d7d96] transition focus:border-[#1583fa] focus:outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#7c8aa3] hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-medium text-[#7c8aa3]">Sort:</span>
            {[
              { key: 'rank' as SortKey, label: 'Rank' },
              { key: 'points' as SortKey, label: 'Points' },
              { key: 'activityScore' as SortKey, label: 'Activity' },
              { key: 'rewardAmount' as SortKey, label: 'Prize' },
            ].map((item) => {
              const active = sortBy === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => toggleSort(item.key)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-[#1583fa] bg-[#0c1d3d] text-[#68c0fc]'
                      : 'border-[#1a2b46] bg-[#050a15] text-[#98a6be] hover:border-[#29436a] hover:text-white'
                  }`}
                >
                  {item.label}
                  {active ? (
                    sortDir === 'asc' ? (
                      <ChevronUp className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )
                  ) : (
                    <ArrowUpDown className="h-3 w-3 opacity-60" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Standings Table Card */}
        <div className="nw-card mt-4 overflow-hidden">
          {displayedRows.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <Search className="h-8 w-8 text-[#5e6e87]" />
              <h3 className="mt-3 text-base font-semibold text-white">No matching competitors</h3>
              <p className="mt-1 text-xs text-[#7c8aa3]">
                No participants matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="nw-btn-secondary mt-4 px-4 py-2 text-xs"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#1a2b46] bg-[#050a15] font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c8aa3]">
                    <th className="px-5 py-3.5">Position</th>
                    <th className="px-4 py-3.5">Player</th>
                    <th className="px-4 py-3.5">Tier</th>
                    <th className="px-4 py-3.5 text-right">Competition Points</th>
                    <th className="px-4 py-3.5">Activity</th>
                    <th className="px-4 py-3.5 text-right">Prize</th>
                    <th className="px-5 py-3.5 text-right">Trend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a2b46]/70 text-sm">
                  {displayedRows.map(({ participant, rank, stats }) => {
                    const isTopThree = rank <= 3;
                    const isCurrentUser = isAuthenticated && participant.id === user.id;

                    return (
                      <tr
                        key={participant.id}
                        onClick={() => setSelectedParticipant(participant)}
                        className={`cursor-pointer transition hover:bg-[#0c1830]/75 ${
                          isCurrentUser
                            ? 'bg-[#2077f8]/[0.10]'
                            : isTopThree
                            ? 'bg-[#f4b740]/[0.025]'
                            : ''
                        }`}
                      >
                        <td className="px-5 py-3.5">
                          <span
                            className={`inline-flex h-7 w-7 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                              rank === 1
                                ? 'bg-[#f4b740]/20 text-[#f4b740]'
                                : rank === 2
                                ? 'bg-slate-300/15 text-slate-200'
                                : rank === 3
                                ? 'bg-[#d49b72]/15 text-[#e2b08b]'
                                : 'bg-[#0b152a] text-[#98a6be]'
                            }`}
                          >
                            #{rank}
                          </span>
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#29436a]/60 bg-[#0b152a] font-mono text-[11px] font-bold text-[#c8d8f0]">
                              {participant.avatarInitials}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="truncate text-xs font-bold text-white sm:text-sm">
                                  {participant.username}
                                </span>
                                {participant.verified && (
                                  <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#0099ff]" />
                                )}
                                {isCurrentUser && (
                                  <span className="rounded bg-[#2077f8]/25 px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase text-[#68c0fc]">
                                    You
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-[#6d7d96]">
                                {participant.streakDays}-day streak · {participant.completedChallenges} wins
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold ${
                              TIER_STYLES[participant.tier]
                            }`}
                          >
                            {participant.tier}
                          </span>
                        </td>

                        <td className="px-4 py-3.5 text-right font-mono text-xs font-bold text-white sm:text-sm">
                          {stats.points.toLocaleString()}
                        </td>

                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#0b152a]">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-[#2077f8] to-[#68c0fc]"
                                style={{ width: `${stats.activityScore}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs text-[#98a6be]">
                              {stats.activityScore}%
                            </span>
                          </div>
                        </td>

                        <td className="px-4 py-3.5 text-right font-mono text-xs font-extrabold text-[#37ff00] sm:text-sm">
                          ${stats.rewardAmount.toLocaleString()}
                        </td>

                        <td className="px-5 py-3.5 text-right">
                          {renderRankMovement(stats.rankChange)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Footer Bar */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#1a2b46] bg-[#050a15] px-5 py-3.5 sm:flex-row">
            <p className="text-xs text-[#7c8aa3]">
              Showing <span className="font-semibold text-white">{displayedRows.length}</span> of{' '}
              <span className="font-semibold text-white">{filteredAndSorted.length}</span> ranked
              competitors
            </p>

            <div className="flex items-center gap-2">
              {visibleCount > 10 && (
                <button
                  type="button"
                  onClick={() => setVisibleCount(10)}
                  className="nw-btn-secondary px-3.5 py-1.5 text-xs"
                >
                  Top 10
                </button>
              )}
              {hasMore && (
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 10)}
                  className="nw-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs"
                >
                  Load More
                  <ChevronDown className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Participant Breakdown Modal */}
      {selectedParticipant && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedParticipant(null)}
        >
          <div
            className="animate-modal nw-card w-full max-w-lg p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3.5">
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-[#29436a] bg-[#0c1930] font-display text-lg font-bold text-[#68c0fc]">
                  {selectedParticipant.avatarInitials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display text-xl font-bold text-white">
                      {selectedParticipant.username}
                    </h3>
                    {selectedParticipant.verified && (
                      <BadgeCheck className="h-4 w-4 text-[#0099ff]" />
                    )}
                  </div>
                  <p className="text-xs text-[#7c8aa3]">
                    {selectedParticipant.displayName} · Joined {selectedParticipant.joinedDate}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedParticipant(null)}
                className="rounded-lg border border-[#1a2b46] bg-[#050a15] p-2 text-[#7c8aa3] hover:text-white"
                aria-label="Close participant details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="nw-inset p-3.5">
                <p className="text-[10.5px] text-[#7c8aa3]">Tier</p>
                <p className="mt-1 font-display text-sm font-bold text-white">
                  {selectedParticipant.tier}
                </p>
              </div>
              <div className="nw-inset p-3.5">
                <p className="flex items-center gap-1 text-[10.5px] text-[#7c8aa3]">
                  <Flame className="h-3.5 w-3.5 text-[#f4b740]" /> Streak
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-white">
                  {selectedParticipant.streakDays} Days
                </p>
              </div>
              <div className="nw-inset p-3.5">
                <p className="flex items-center gap-1 text-[10.5px] text-[#7c8aa3]">
                  <Sparkles className="h-3.5 w-3.5 text-[#0099ff]" /> Challenges
                </p>
                <p className="mt-1 font-mono text-sm font-bold text-white">
                  {selectedParticipant.completedChallenges} Won
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c8aa3]">
                Season Performance Snapshot
              </p>
              {(['weekly', 'monthly', 'all_time'] as Timeframe[]).map((tf) => {
                const m = selectedParticipant.metrics[tf];
                const label = tf === 'weekly' ? 'Weekly' : tf === 'monthly' ? 'Monthly' : 'All Time';
                return (
                  <div
                    key={tf}
                    className="nw-inset flex items-center justify-between px-4 py-3"
                  >
                    <span className="text-xs font-semibold text-[#c8d8f0]">{label}</span>
                    <div className="flex items-center gap-4 font-mono text-xs">
                      <span className="text-white">{m.points.toLocaleString()} pts</span>
                      <span className="text-[#68c0fc]">{m.activityScore}%</span>
                      <span className="font-bold text-[#37ff00]">${m.rewardAmount.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
