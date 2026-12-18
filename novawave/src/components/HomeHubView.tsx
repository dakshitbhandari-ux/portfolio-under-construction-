import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Plus,
  Radio,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { FAQ_ITEMS } from '../data/mockData';
import type { OriginalGameId } from '../types';
import { OriginalPreviewArt } from './originals/OriginalPreviewArt';

function computeTimeRemaining(endsAtIso: string) {
  const diff = Math.max(0, new Date(endsAtIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const HomeHubView: React.FC = () => {
  const {
    competition,
    participants,
    winners,
    setViewMode,
    isAuthenticated,
    openAuthModal,
    copyCreatorCode,
  } = usePlatform();

  const [countdown, setCountdown] = useState(() => computeTimeRemaining(competition.endsAtIso));
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(computeTimeRemaining(competition.endsAtIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [competition.endsAtIso]);

  const weeklyTop3 = useMemo(
    () =>
      [...participants]
        .sort((a, b) => b.metrics.weekly.points - a.metrics.weekly.points)
        .slice(0, 3),
    [participants]
  );

  const monthlyTop3 = useMemo(
    () =>
      [...participants]
        .sort((a, b) => b.metrics.monthly.points - a.metrics.monthly.points)
        .slice(0, 3),
    [participants]
  );

  const pad = (n: number) => String(n).padStart(2, '0');

  const handleCopy = () => {
    copyCreatorCode();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="space-y-10 px-4 py-6 sm:px-6 lg:px-7">
      {/* 1. TOP 2-CARD PRIZE POOLS BAR */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4" aria-label="Active prize pools">
        <button
          type="button"
          onClick={() => setViewMode('leaderboard')}
          className="nw-card group flex items-center justify-between gap-3 p-3.5 text-left transition hover:border-[#1583fa] sm:p-5"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#29436a]/60 bg-[#0b162c] text-[#289dff] sm:flex">
              <Trophy className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-[#7c8aa3] sm:text-xs">
                Creator leaderboards
              </p>
              <p className="nw-outlined-blue mt-0.5 text-2xl leading-none sm:text-3xl md:text-[2.3rem]">
                ${competition.rewardPoolUsd.toLocaleString()}
              </p>
              <p className="mt-1 truncate text-[10.5px] text-[#7c8aa3] sm:text-xs">
                In seasonal prizes
              </p>
            </div>
          </div>
          <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-[#0099ff] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
        </button>

        <button
          type="button"
          onClick={() => setViewMode('jackpot')}
          className="nw-card-green group flex items-center justify-between gap-3 p-3.5 text-left transition hover:brightness-110 sm:p-5"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#2e8545]/70 bg-[#081a10] font-mono text-xs font-extrabold text-[#37ff00] sm:flex">
              777
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium text-[#7c8aa3] sm:text-xs">
                777 community jackpot
              </p>
              <p className="nw-outlined-green mt-0.5 text-2xl leading-none sm:text-3xl md:text-[2.3rem]">
                ${competition.currentJackpotUsd.toLocaleString()}
              </p>
              <p className="mt-1 truncate text-[10.5px] text-[#7c8aa3] sm:text-xs">
                Current prize pool
              </p>
            </div>
          </div>
          <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-[#37ff00] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
        </button>
      </section>

      {/* 2. ROUNDED-22PX HERO CARD WITH SUBTLE BLUE GRID + MASCOT */}
      <section className="relative overflow-hidden rounded-[22px] border border-[#1a2b46] bg-[#060c1a] p-6 shadow-2xl shadow-black/60 sm:p-8 lg:p-10">
        <div className="nw-hero-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full bg-[#2077f8]/20 blur-[110px]" />

        <div className="relative grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <h1 className="font-display text-4xl font-extrabold italic uppercase leading-[0.94] tracking-wide sm:text-5xl lg:text-[3.85rem]">
              <span className="block text-white">YOUR COMMUNITY.</span>
              <span className="block text-white">YOUR COMPETITION.</span>
              <span className="nw-outlined-blue mt-0.5 block">YOUR REWARDS.</span>
            </h1>

            <p className="mt-4 max-w-md text-[13.5px] leading-relaxed text-[#98a6be]">
              Run the weekly board, stack points while the stream is live, and pull drops straight
              from the club vault.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode('leaderboard')}
                className="nw-btn-primary inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-[13px]"
              >
                Explore Leaderboard
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setViewMode('rewards')}
                className="nw-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-[13px]"
              >
                Explore Rewards
                <ArrowDown className="h-3.5 w-3.5 text-[#0099ff]" />
              </button>
            </div>

            <div className="mt-7 border-t border-[#1a2b46] pt-5">
              <h2 className="font-display text-base font-bold uppercase tracking-wide text-white">
                How it works
              </h2>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-[#7c8aa3]">
                Stay active in weekly sprints, link your accounts for bonus draw weight, and trade
                points for gear or wheel spins.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setViewMode('rank_rewards')}
                  className="text-[#0099ff] underline decoration-[#0099ff]/40 underline-offset-4 hover:text-[#68c0fc]"
                >
                  Rank rewards
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('wheel_jackpot')}
                  className="text-[#0099ff] underline decoration-[#0099ff]/40 underline-offset-4 hover:text-[#68c0fc]"
                >
                  Wheel jackpot
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 font-mono text-[#37ff00] hover:underline"
                >
                  CODE: NOVAWAVE
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3 w-3" />}
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative w-full max-w-[320px]">
              {/* Soft atmospheric stage halo */}
              <div className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(32,119,248,0.28),transparent_68%)] blur-2xl" />

              <div className="relative overflow-hidden rounded-[26px] bg-[#060c1a]">
                <img
                  src="./images/novawave-mascot.jpg"
                  alt="NovaWave Creator Club Mascot"
                  className="aspect-square w-full object-cover"
                />
                {/* Seamless vignette blending edges into the #060c1a hero */}
                <div className="pointer-events-none absolute inset-0 rounded-[26px] shadow-[inset_0_0_48px_22px_#060c1a]" />
              </div>

              {/* Floating live telemetry badges */}
              <div className="relative -mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#29436a]/70 bg-[#050a15]/95 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold text-[#d2dff2] shadow-lg backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#37ff00]" />
                  Watch · Play · Earn
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#29436a]/60 bg-[#050a15]/95 px-3 py-1.5 font-mono text-[10px] font-bold text-[#68c0fc] shadow-lg">
                  #1 {weeklyTop3[0]?.username}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MADE FOR THE COMMUNITY / Find your next reward. (3D Studio Render Cards!) */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
              MADE FOR THE COMMUNITY
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-[2.1rem]">
              Find your next reward.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setViewMode('rewards')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0099ff] hover:text-[#68c0fc]"
          >
            Rewards vault <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              eyebrow: 'ENTER THE DRAW',
              title: 'Community Raffles',
              desc: 'Drop your points in the hat. Daily & weekly gear draws.',
              cta: 'Explore raffles',
              image: './images/feature-ticket-3d.jpg',
              target: 'raffles' as const,
            },
            {
              eyebrow: 'GROW IT TOGETHER',
              title: '777 Community Jackpot',
              desc: 'Every stream feeds the pot. Hit the cap, split the drop.',
              cta: 'View jackpot',
              image: './images/feature-vault-3d.jpg',
              target: 'jackpot' as const,
            },
            {
              eyebrow: 'LEVEL UP',
              title: 'VIP Rank Rewards',
              desc: 'Seven club tiers. Hit a new rank, grab the bonus.',
              cta: 'View rank ladder',
              image: './images/feature-trophy-3d.jpg',
              target: 'rank_rewards' as const,
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => setViewMode(card.target)}
              className="nw-card glass-panel-hover group flex flex-col overflow-hidden text-left"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#040812]">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070e1d] to-transparent" />
                <ArrowUpRight className="absolute right-3.5 top-3.5 h-4 w-4 text-[#7c8aa3] transition group-hover:text-[#0099ff]" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 pt-2">
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0099ff]">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#7c8aa3]">{card.desc}</p>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0099ff] group-hover:text-[#68c0fc]">
                  {card.cta}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4. THE RACE IS ON / Community leaderboards. */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
              THE RACE IS ON
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-[2.1rem]">
              Community leaderboards.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setViewMode('leaderboard')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0099ff] hover:text-[#68c0fc]"
          >
            All standings <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {[
            {
              freq: 'WEEKLY SPRINT',
              title: 'Weekly Creator Race',
              places: 'Top 15 prize positions',
              leaders: weeklyTop3,
              tf: 'weekly' as const,
            },
            {
              freq: 'MONTHLY CUP',
              title: 'Season 04 Apex Cup',
              places: '$75,000 seasonal pool · 18 active competitors',
              leaders: monthlyTop3,
              tf: 'monthly' as const,
            },
          ].map((race) => (
            <div key={race.title} className="nw-card flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#0099ff]">
                      {race.freq}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-white">
                      {race.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#7c8aa3]">{race.places}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#29436a]/50 bg-[#0b152a] text-[#f4b740]">
                    <Trophy className="h-5 w-5" />
                  </span>
                </div>

                <div className="nw-inset mt-4 flex items-center justify-between px-3.5 py-2.5 text-xs">
                  <span className="text-[#7c8aa3]">Ends in</span>
                  <span className="font-mono font-bold text-[#289dff]">
                    {pad(countdown.days)}d : {pad(countdown.hours)}h : {pad(countdown.minutes)}m :{' '}
                    {pad(countdown.seconds)}s
                  </span>
                </div>

                <div className="mt-3 space-y-2">
                  {race.leaders.map((member, idx) => (
                    <div
                      key={member.id}
                      className="nw-inset flex items-center justify-between gap-3 px-3 py-2.5"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-extrabold ${
                            idx === 0
                              ? 'bg-[#f4b740]/20 text-[#f4b740]'
                              : idx === 1
                              ? 'bg-slate-300/15 text-slate-200'
                              : 'bg-[#d49b72]/15 text-[#d49b72]'
                          }`}
                        >
                          #{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">{member.username}</p>
                          <p className="font-mono text-[10px] text-[#7c8aa3]">
                            {member.metrics[race.tf].points.toLocaleString()} pts
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-extrabold text-[#37ff00]">
                        ${member.metrics[race.tf].rewardAmount.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewMode('leaderboard')}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0099ff] hover:text-[#68c0fc]"
              >
                Explore the competition <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 5. A LITTLE FRIENDLY COMPETITION / NovaWave originals. (Real Miniature UI Previews!) */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
              A LITTLE FRIENDLY COMPETITION
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase tracking-wide text-white sm:text-[2.1rem]">
              NovaWave originals.
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#7c8aa3]">Play with community points.</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {(
            [
              { id: 'dice', name: 'Dice' },
              { id: 'mines', name: 'Mines' },
              { id: 'blackjack', name: 'Blackjack' },
              { id: 'plinko', name: 'Plinko' },
              { id: 'keno', name: 'Keno' },
              { id: 'aviator', name: 'Aviator' },
              { id: 'tower', name: 'Tower' },
              { id: 'snake', name: 'Snake' },
              { id: 'limbo', name: 'Limbo' },
              { id: 'coinflip', name: 'Coin Flip' },
            ] as { id: OriginalGameId; name: string }[]
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setViewMode(`game:${g.id}`)}
              className="nw-card glass-panel-hover group flex flex-col justify-between p-3 text-left"
            >
              <div className="nw-inset flex h-24 items-center justify-center overflow-hidden bg-[#050a16]">
                <OriginalPreviewArt id={g.id} />
              </div>
              <div className="mt-2.5 flex items-center justify-between px-0.5">
                <p className="truncate font-display text-xs font-bold text-white">{g.name}</p>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#0099ff] transition group-hover:translate-x-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. 2-COLUMN SPLIT: Stream Crew Promo + Recent Rewards */}
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="nw-card flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="nw-outlined-blue text-lg uppercase">NOVAWAVE</span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#2e8545]/60 bg-[#37ff00]/10 px-2.5 py-1 font-mono text-[10px] font-bold text-[#37ff00]">
                <Radio className="h-3 w-3 animate-pulse" />
                CREATOR CLUB
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold uppercase leading-[0.98] tracking-wide text-white">
              Come for the stream. Stay for the crew.
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-[#7c8aa3]">
              Hang out in chat, stack points while the stream is live, and jump into Wheel nights
              and weekend sprints with the crew.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <button
              type="button"
              onClick={() => (isAuthenticated ? setViewMode('member') : openAuthModal('join'))}
              className="nw-btn-primary flex w-full items-center justify-center gap-2 py-2.5 text-xs"
            >
              {isAuthenticated ? 'Open Member Dashboard' : 'Join the community'}
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setViewMode('schedule')}
                className="nw-btn-secondary py-2 text-xs"
              >
                Weekly schedule
              </button>
              <button
                type="button"
                onClick={() => setViewMode('wheel_jackpot')}
                className="nw-btn-secondary py-2 text-xs"
              >
                Wheel jackpot
              </button>
            </div>
          </div>
        </div>

        <div className="nw-card p-6 lg:col-span-7">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
                AROUND THE COMMUNITY
              </p>
              <h3 className="mt-1 flex items-center gap-2 font-display text-xl font-bold tracking-tight text-white">
                <Sparkles className="h-4 w-4 text-[#0099ff]" />
                Recent rewards.
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('winners')}
              className="text-xs font-semibold text-[#0099ff] hover:text-[#68c0fc]"
            >
              All winners &rarr;
            </button>
          </div>

          <div className="mt-4 space-y-2">
            {winners.slice(0, 5).map((w) => (
              <div
                key={w.id}
                className="nw-inset flex items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#29436a]/60 bg-[#0b162c] font-mono text-[11px] font-bold text-[#c8d8f0]">
                    {w.avatarInitials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-white">{w.username}</p>
                    <p className="truncate text-[11px] text-[#7c8aa3]">
                      {w.rewardWon} · {w.date}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-mono text-xs font-extrabold text-[#37ff00]">
                    +${w.rewardValueUsd.toLocaleString()}
                  </p>
                  <p className="font-mono text-[9.5px] text-[#6d7d96]">USD</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GETTING STARTED + FAQ */}
      <section className="grid gap-6 border-t border-[#1a2b46] pt-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
            GETTING STARTED
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
            Three simple steps.
          </h2>

          <div className="mt-5 space-y-3.5">
            {[
              {
                num: '01',
                title: 'Create your club profile',
                desc: 'Sign in instantly or pick your community handle to start tracking points.',
              },
              {
                num: '02',
                title: 'Link accounts & compete',
                desc: 'Connect Kick, Discord, or Twitch to unlock entry weight and streak boosts.',
              },
              {
                num: '03',
                title: 'Claim rewards & rank bonuses',
                desc: 'Redeem gear in the Rewards Vault, enter raffles, and climb 7 club tiers.',
              },
            ].map((step) => (
              <div key={step.num} className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#29436a]/60 bg-[#0b152a] font-mono text-xs font-bold text-[#0099ff]">
                  {step.num}
                </span>
                <div>
                  <h3 className="text-xs font-bold text-white">{step.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#7c8aa3]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => (isAuthenticated ? setViewMode('member') : openAuthModal('join'))}
            className="nw-btn-secondary mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-xs"
          >
            {isAuthenticated ? 'Manage your account' : 'Create your account'}
            <ArrowRight className="h-3.5 w-3.5 text-[#0099ff]" />
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
                FAQ
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                A few good answers.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('faq')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0099ff] hover:text-[#68c0fc]"
            >
              Help center <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-5 divide-y divide-[#1a2b46] border-y border-[#1a2b46]">
            {FAQ_ITEMS.slice(0, 4).map((item) => {
              const open = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(open ? null : item.id)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-white">{item.question}</span>
                    <Plus
                      className={`h-4 w-4 shrink-0 text-[#0099ff] transition-transform duration-200 ${
                        open ? 'rotate-45' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <p className="pb-4 text-xs leading-relaxed text-[#98a6be]">{item.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
