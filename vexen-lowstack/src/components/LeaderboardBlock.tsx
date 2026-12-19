import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Crown,
  Flame,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import {
  LEADERBOARD_NOTICES,
  SPONSOR_BOARDS,
  type LeaderboardEntry,
} from '../data/mockData';

interface LeaderboardBlockProps {
  fullPage?: boolean;
  onNotify: (msg: string) => void;
}

function formatCountdown(totalSeconds: number) {
  const safe = Math.max(0, totalSeconds);
  const days = Math.floor(safe / 86400);
  const hours = Math.floor((safe % 86400) / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

function PodiumCard({
  entry,
  position,
}: {
  entry: LeaderboardEntry;
  position: 1 | 2 | 3;
}) {
  const isFirst = position === 1;
  const isSecond = position === 2;

  const cardClass = isFirst
    ? 'podium-rank-1 md:-translate-y-4 order-1 md:order-2'
    : isSecond
    ? 'podium-rank-2 order-2 md:order-1'
    : 'podium-rank-3 order-3 md:order-3';

  const medalGradient = isFirst
    ? 'linear-gradient(135deg, #ffd700 0%, #ffa500 100%)'
    : isSecond
    ? 'linear-gradient(135deg, #d8dde6 0%, #808080 100%)'
    : 'linear-gradient(135deg, #cd7f32 0%, #8b4513 100%)';

  const bandClass = isFirst
    ? 'ls-card-band-violet'
    : isSecond
    ? 'ls-card-band-magenta'
    : 'ls-card-band-cyan';

  const prizeColor = isFirst
    ? 'text-[#f6c453]'
    : isSecond
    ? 'text-[#ff6cb7]'
    : 'text-[#38bdf8]';

  return (
    <div
      className={`ls-card flex flex-col justify-between bg-[#0a0a0a]/85 ${cardClass}`}
    >
      {/* Upper dark chamber */}
      <div className="px-5 pt-7 pb-6 flex flex-col items-center text-center relative">
        {isFirst && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#7c3aed]/25 border border-[#7c3aed]/50 text-[11px] font-bold uppercase tracking-[0.08em] text-[#c4b5fd]">
            <Crown className="w-3 h-3 text-[#ffd700]" />
            Leader
          </div>
        )}

        {/* Circular avatar + rank medal */}
        <div className="relative mb-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-extrabold text-white border-2 border-white/15 shadow-xl"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${entry.avatarTint}, #090512 85%)`,
            }}
          >
            {entry.avatarInitials}
          </div>
          <span
            className="absolute -bottom-1.5 -right-1.5 w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-black text-black border-2 border-[#0a0a0a] shadow-lg"
            style={{ background: medalGradient }}
          >
            #{position}
          </span>
        </div>

        <h3 className="font-display text-[28px] leading-none text-white tracking-[0.06em]">
          {entry.username}
        </h3>
        <span className="mt-1 text-[11.5px] uppercase tracking-[0.12em] text-white/45 font-semibold">
          Rank #{position} Finisher
        </span>
      </div>

      {/* Lower tinted chamber with stacked Prize & Volume mini-wells */}
      <div className={`${bandClass} p-4 space-y-2.5`}>
        <div className="rounded-lg bg-black/55 border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">
            PRIZE
          </span>
          <span className={`text-[20px] font-black tabular-nums ${prizeColor}`}>
            {entry.prize}
          </span>
        </div>

        <div className="rounded-lg bg-black/55 border border-white/[0.08] px-3.5 py-2.5 flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">
            POINTS
          </span>
          <span className="text-[16px] font-extrabold tabular-nums text-[#a78bfa]">
            {entry.volume.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}

export function LeaderboardBlock({
  fullPage = false,
  onNotify,
}: LeaderboardBlockProps) {
  const [tier, setTier] = useState<'creator-cup' | 'crate-drops'>('creator-cup');
  const [selectedSponsorId, setSelectedSponsorId] = useState<string>('stackdrop');
  const [period, setPeriod] = useState<'current' | 'previous'>('current');
  const [tick, setTick] = useState(0);
  const [openNotice, setOpenNotice] = useState<number | null>(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const tierSponsors = useMemo(
    () => SPONSOR_BOARDS.filter((s) => s.category === tier),
    [tier],
  );

  const activeBoard = useMemo(() => {
    const found = tierSponsors.find((s) => s.id === selectedSponsorId);
    return found ?? tierSponsors[0];
  }, [tierSponsors, selectedSponsorId]);

  const entries =
    period === 'current'
      ? activeBoard.currentEntries
      : activeBoard.previousEntries;

  const topThree = entries.slice(0, 3);
  const restEntries = entries.slice(3);
  const countdown = formatCountdown(activeBoard.endsInSeconds - tick);

  const handleTierSwitch = (nextTier: 'creator-cup' | 'crate-drops') => {
    setTier(nextTier);
    const first = SPONSOR_BOARDS.find((s) => s.category === nextTier);
    if (first) setSelectedSponsorId(first.id);
  };

  return (
    <div className="space-y-6">
      {/* Row 1: 50/50 Primary Category Switcher */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleTierSwitch('creator-cup')}
          className={`h-12 rounded-xl font-display text-[22px] tracking-[0.07em] border transition-all cursor-pointer ${
            tier === 'creator-cup'
              ? 'bg-[#7c3aed]/22 border-[#7c3aed] text-white ls-glow-violet'
              : 'bg-[#0a0a0a]/75 border-white/10 text-white/60 hover:text-white hover:border-white/25'
          }`}
        >
          CREATOR CUP
        </button>
        <button
          type="button"
          onClick={() => handleTierSwitch('crate-drops')}
          className={`h-12 rounded-xl font-display text-[22px] tracking-[0.07em] border transition-all cursor-pointer ${
            tier === 'crate-drops'
              ? 'bg-[#7c3aed]/22 border-[#7c3aed] text-white ls-glow-violet'
              : 'bg-[#0a0a0a]/75 border-white/10 text-white/60 hover:text-white hover:border-white/25'
          }`}
        >
          CRATE DROPS
        </button>
      </div>

      {/* Row 2: Glowing Sponsor Bar (1-col or 3-col) */}
      <div
        className={`grid gap-3 ${
          tierSponsors.length === 1
            ? 'grid-cols-1'
            : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        {tierSponsors.map((sponsor) => {
          const isSelected = sponsor.id === activeBoard.id;
          return (
            <button
              key={sponsor.id}
              type="button"
              onClick={() => setSelectedSponsorId(sponsor.id)}
              className={`px-5 py-3.5 rounded-xl flex items-center justify-center gap-3 border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#8c0a52] border-[#ff4da6]/55 text-white ls-glow-magenta'
                  : 'bg-[#0a0a0a]/75 border-white/10 text-white/70 hover:text-white hover:border-[#8c0a52]/60'
              }`}
            >
              <Flame className="w-4 h-4 shrink-0" />
              <span className="font-display text-[23px] tracking-[0.08em] leading-none">
                {sponsor.name}
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded bg-black/35 text-white/90">
                {sponsor.prizePool}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3-Column Split-Tone KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="ls-card">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/55">
              TOTAL PLAYERS
            </span>
            <Users className="w-4 h-4 text-[#0082c3]" />
          </div>
          <div className="ls-card-band-cyan px-5 py-4">
            <p className="text-[28px] font-black tabular-nums leading-none text-white">
              {activeBoard.totalUsers.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="ls-card">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/55">
              PRIZE POOL
            </span>
            <Trophy className="w-4 h-4 text-[#ff4da6]" />
          </div>
          <div className="ls-card-band-magenta px-5 py-4">
            <p className="text-[28px] font-black tabular-nums leading-none text-[#ff6cb7]">
              {activeBoard.prizePool}
            </p>
          </div>
        </div>

        <div className="ls-card">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-white/55">
              TOTAL VOLUME
            </span>
            <Sparkles className="w-4 h-4 text-[#a78bfa]" />
          </div>
          <div className="ls-card-band-violet px-5 py-4">
            <p className="text-[28px] font-black tabular-nums leading-none text-[#c4b5fd]">
              {activeBoard.totalVolume}
            </p>
          </div>
        </div>
      </div>

      {/* Period Toggle (on full Leaderboards view) */}
      {fullPage && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-sm text-white/60">
            Active Cycle: <span className="text-white font-semibold">{activeBoard.tagline}</span>
          </p>
          <div className="inline-flex p-1 rounded-xl bg-[#0a0a0a]/90 border border-white/10">
            <button
              type="button"
              onClick={() => setPeriod('current')}
              className={`px-4 py-1.5 rounded-lg text-[12px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer ${
                period === 'current'
                  ? 'bg-[#8c0a52] text-white shadow-[0_0_16px_rgba(140,10,82,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              CURRENT PERIOD
            </button>
            <button
              type="button"
              onClick={() => setPeriod('previous')}
              className={`px-4 py-1.5 rounded-lg text-[12px] font-bold uppercase tracking-[0.08em] transition-all cursor-pointer ${
                period === 'previous'
                  ? 'bg-[#8c0a52] text-white shadow-[0_0_16px_rgba(140,10,82,0.5)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              PREVIOUS PERIOD
            </button>
          </div>
        </div>
      )}

      {/* Staggered 3-Card Podium */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 md:pt-6">
        <PodiumCard entry={topThree[0]} position={1} />
        <PodiumCard entry={topThree[1]} position={2} />
        <PodiumCard entry={topThree[2]} position={3} />
      </div>

      {/* 4-Tile Split-Tone Countdown Strip */}
      <div className="pt-2">
        <p className="text-center text-[11.5px] font-bold uppercase tracking-[0.18em] text-white/50 mb-3">
          {period === 'current' ? 'RACE ENDS IN' : 'CYCLE COMPLETED — ARCHIVED STANDINGS'}
        </p>
        <div className="grid grid-cols-4 gap-3 max-w-[640px] mx-auto">
          {[
            { label: 'DAYS', value: period === 'current' ? countdown.days : '00' },
            { label: 'HOURS', value: period === 'current' ? countdown.hours : '00' },
            { label: 'MIN', value: period === 'current' ? countdown.minutes : '00' },
            { label: 'SEC', value: period === 'current' ? countdown.seconds : '00' },
          ].map((tile) => (
            <div key={tile.label} className="ls-card text-center">
              <div className="py-3.5 px-2">
                <span className="font-display text-[36px] sm:text-[42px] leading-none text-[#a78bfa] tabular-nums">
                  {tile.value}
                </span>
              </div>
              <div className="ls-card-band-violet py-1.5 px-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                  {tile.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Full Leaderboard Table (#4 - #10) + How To Compete + Notices Accordion */}
      {fullPage && (
        <div className="space-y-10 pt-4">
          <div className="ls-card">
            <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
              <span className="font-display text-[22px] tracking-[0.06em] text-white">
                TOP 10 STANDINGS
              </span>
              <button
                type="button"
                onClick={() =>
                  onNotify(`Code VEXEN copied — link it on ${activeBoard.name} to track points!`)
                }
                className="px-3.5 py-1.5 rounded-lg bg-[#240037] hover:bg-[#350052] border border-[#7c3aed]/45 text-[12px] font-bold uppercase tracking-[0.08em] text-white cursor-pointer"
              >
                USE CODE VEXEN
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/[0.025] text-[11px] font-bold uppercase tracking-[0.12em] text-white/50 border-b border-white/[0.06]">
                    <th className="py-3.5 px-5">RANK</th>
                    <th className="py-3.5 px-5">PLAYER</th>
                    <th className="py-3.5 px-5 text-right">POINTS</th>
                    <th className="py-3.5 px-5 text-right">REWARD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.05]">
                  {restEntries.map((row) => (
                    <tr
                      key={row.rank}
                      className="hover:bg-[#7c3aed]/[0.08] transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 text-xs font-extrabold text-white/85 tabular-nums">
                          #{row.rank}
                        </span>
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-extrabold text-white border border-white/15 shrink-0"
                            style={{ background: row.avatarTint }}
                          >
                            {row.avatarInitials}
                          </span>
                          <span className="font-semibold tracking-[0.05em] text-white">
                            {row.username}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-5 text-right font-bold tabular-nums text-[#a78bfa]">
                        {row.volume.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-5 text-right font-extrabold tabular-nums text-[#ff6cb7]">
                        {row.prize}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3-Step How to Compete Strip */}
          <div>
            <h3 className="font-display text-[28px] tracking-[0.05em] text-white mb-4">
              HOW TO COMPETE
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  num: '1',
                  title: 'ACTIVATE CODE VEXEN',
                  desc: `Enter creator code VEXEN on ${activeBoard.name} so every eligible session counts toward this race.`,
                },
                {
                  num: '2',
                  title: 'CLIMB THE TOP 10',
                  desc: 'Standings refresh automatically throughout the cycle. Track your gap to the podium in real time.',
                },
                {
                  num: '3',
                  title: 'CLAIM CYCLE REWARD',
                  desc: 'When the countdown hits zero, top finishers receive confirmation pings inside Discord.',
                },
              ].map((step) => (
                <div key={step.num} className="ls-card flex flex-col">
                  <div className="px-5 py-4 flex items-center justify-between">
                    <span className="font-display text-[44px] leading-none text-[#7c3aed]">
                      {step.num}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">
                      STEP 0{step.num}
                    </span>
                  </div>
                  <div className="ls-card-band-violet p-5 flex-1">
                    <h4 className="font-display text-[22px] tracking-[0.05em] text-white mb-1.5">
                      {step.title}
                    </h4>
                    <p className="text-sm text-white/72 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* IMPORTANT NOTICES Accordion */}
          <div className="ls-card">
            <div className="px-5 py-4 border-b border-white/[0.07] flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#7c3aed]" />
              <h3 className="font-display text-[24px] tracking-[0.05em] text-white">
                IMPORTANT NOTICES
              </h3>
            </div>
            <div className="divide-y divide-white/[0.07]">
              {LEADERBOARD_NOTICES.map((item, idx) => {
                const open = openNotice === idx;
                return (
                  <div key={item.title}>
                    <button
                      type="button"
                      onClick={() => setOpenNotice(open ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.02] cursor-pointer"
                    >
                      <span className="text-[15px] font-semibold text-white">
                        {item.title}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-white/60 transition-transform shrink-0 ${
                          open ? 'rotate-180 text-[#7c3aed]' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-5 pb-4 text-sm text-white/70 leading-relaxed">
                        {item.body}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
