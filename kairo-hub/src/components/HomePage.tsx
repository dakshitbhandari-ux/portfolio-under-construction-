import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Coins,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { CREW_MEMBERS, RACE_STANDINGS, type KairoTab } from '../data/kairoData';
import { HeroConsole } from './HeroConsole';

interface HomePageProps {
  onNavigate: (tab: KairoTab) => void;
  onOpenSignup: () => void;
  onShowToast: (title: string, desc: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenSignup,
  onShowToast,
}) => {
  return (
    <div className="animate-page-fade">
      {/* =======================================================
          SECTION 1: SPLIT HERO WITH ATMOSPHERIC ARENA BACKDROP
         ======================================================= */}
      <section className="relative overflow-hidden">
        {/* Full-bleed dark award arena hall + golden spotlights + smoke */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="./images/award-arena.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-65"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(3,12,11,0.94) 0%, rgba(3,12,11,0.48) 56%, rgba(3,12,11,0.72) 100%)',
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-44"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, #030c0b 100%)',
            }}
          />
          {/* Subtle animated emerald-gold mist */}
          <div
            className="animate-smoke absolute right-[8%] top-[10%] h-[420px] w-[520px] rounded-full blur-[110px]"
            style={{
              background:
                'radial-gradient(ellipse, rgba(237, 207, 119, 0.22) 0%, rgba(148, 237, 200, 0.1) 55%, transparent 75%)',
            }}
          />
        </div>

        <div className="relative mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-12 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-14 lg:pb-24 lg:pt-16">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <h1 className="kairo-brush-title text-[58px] sm:text-[74px] lg:text-[88px]">
              KAIRO
            </h1>

            <p className="mt-4 max-w-[470px] text-[15.5px] leading-[1.8] text-[#c5d0ca]">
              Late-night hunts, squad races and live chat with Kairo. Watch on Kick, follow the
              monthly crew race and explore the Vexa rewards.
            </p>

            {/* Primary Kick 3D Push Button + Frosted Glass Signup */}
            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() =>
                  onShowToast(
                    'Opening Kairo on Kick (Demo)',
                    'In production, this opens kick.com/kairo live channel.'
                  )
                }
                className="kick-btn inline-flex min-h-[54px] items-center justify-center gap-2.5 px-6 text-[14px]"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#102009] font-display text-xs text-[#53fc18]">
                  K
                </span>
                <span>Watch on Kick</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onOpenSignup}
                className="signup-btn inline-flex min-h-[54px] items-center justify-center gap-2 px-6 text-[14px]"
              >
                <span>Sign up on Vexa</span>
                <ArrowUpRight className="h-4 w-4 text-[#94edc8]" />
              </button>
            </div>

            <p className="mt-3 text-[11px] text-[#9ab0a5]">
              Follow on Kick for go-live notifications.
            </p>

            {/* Signature Clickable Race Ticket Strip */}
            <button
              type="button"
              onClick={() => onNavigate('leaderboard')}
              className="group mt-10 flex w-full max-w-[420px] items-center justify-between gap-4 border-y border-t-[#b5cebd]/30 border-b-[#b5cebd]/15 py-4 text-left transition hover:border-t-[#edcf77]/70"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#edcf77]/30 bg-[#1a180d] text-[#edcf77]">
                  <Trophy className="h-5 w-5" />
                </span>
                <div>
                  <p className="heading-condensed text-2xl text-[#f0fff8] tabular-nums">
                    $25,000 Monthly Race
                  </p>
                  <p className="text-xs text-[#9ab0a5]">Weekly leaderboard · Live cycle</p>
                </div>
              </div>
              <ArrowRight className="h-5 w-5 shrink-0 text-[#edcf77] transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right 3D Pointer-Tracking Interactive Console */}
          <div className="lg:col-span-6">
            <HeroConsole onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 2: THE MONTHLY RACE ARENA CARD
         ======================================================= */}
      <section className="mx-auto max-w-[1300px] px-4 py-8 sm:px-8">
        <div className="arena-card p-6 sm:p-10">
          {/* Subtle arena image wash behind card */}
          <div className="pointer-events-none absolute inset-0">
            <img
              src="./images/award-arena.jpg"
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover opacity-35"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(10,23,17,0.88) 0%, rgba(10,23,17,0.72) 50%, rgba(10,23,17,0.94) 100%)',
              }}
            />
          </div>

          <div className="relative">
            {/* Header Row */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#b8c2a8]/15 pb-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="heading-condensed text-3xl text-[#f0fff8] sm:text-[40px]">
                  THE MONTHLY RACE.
                </h2>
                <p className="mt-1 text-xs text-[#a6b5a9] tabular-nums">
                  This week: Live cycle · Updated 05:55 AM UTC
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('leaderboard')}
                className="gold-btn inline-flex items-center justify-center gap-1.5 self-start px-5 py-2.5 text-xs sm:self-auto"
              >
                <span>Full leaderboard</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* 3-Zone Arena Body */}
            <div className="mt-7 grid items-center gap-8 lg:grid-cols-12">
              {/* Left Monumental Prize + 2 Stat Tiles */}
              <div className="lg:col-span-4">
                <p className="num-gold text-6xl sm:text-[76px]">$25,000</p>
                <p className="heading-condensed mt-1.5 text-2xl text-[#f0fff8]">
                  MONTHLY RACE PRIZES
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-[#b8c2a8]/20 border-l-2 border-l-[#edcf77] bg-[#06110d]/90 p-3.5">
                    <p className="heading-condensed text-2xl text-[#f0fff8] tabular-nums">
                      $12,500
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#9ab0a5]">paid weekly</p>
                  </div>
                  <div className="rounded-lg border border-[#b8c2a8]/20 border-l-2 border-l-[#94edc8] bg-[#06110d]/90 p-3.5">
                    <p className="heading-condensed text-2xl text-[#f0fff8] tabular-nums">20</p>
                    <p className="mt-0.5 text-[11px] text-[#9ab0a5]">paid places</p>
                  </div>
                </div>
              </div>

              {/* Center Floating 3D Crowned Gold-Emerald Trophy */}
              <div className="flex justify-center lg:col-span-3">
                <div className="relative h-56 w-56 sm:h-64 sm:w-64">
                  <div className="pointer-events-none absolute inset-4 rounded-full bg-[#edcf77]/20 blur-3xl" />
                  <img
                    src="./images/award-trophy.jpg"
                    alt="Crowned gold and emerald championship trophy"
                    className="relative h-full w-full rounded-2xl object-contain mix-blend-lighten drop-shadow-[0_18px_36px_rgba(0,0,0,0.85)]"
                  />
                </div>
              </div>

              {/* Right Top-3 Stack */}
              <div className="space-y-2.5 lg:col-span-5">
                {RACE_STANDINGS.slice(0, 3).map((row) => (
                  <div
                    key={row.rank}
                    onClick={() => onNavigate('leaderboard')}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 transition hover:border-[#edcf77]/65 ${
                      row.rank === 1
                        ? 'border-[#edcf77]/50 bg-gradient-to-r from-[#edcf77]/16 via-[#edcf77]/6 to-transparent'
                        : 'border-[#b8c2a8]/20 bg-[#10231d]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-condensed text-2xl font-bold italic ${
                          row.rank === 1 ? 'text-[#edcf77]' : 'text-[#a6b5a9]'
                        }`}
                      >
                        0{row.rank}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#f0fff8]">{row.maskedName}</p>
                        <p className="text-[11px] text-[#9ab0a5] tabular-nums">
                          {row.pointsVolume.toLocaleString()} club pts · Code {row.code}
                        </p>
                      </div>
                    </div>
                    <span className="font-condensed text-2xl font-bold italic text-[#edcf77] tabular-nums">
                      ${row.prizeUsd.toLocaleString()}
                    </span>
                  </div>
                ))}

                <p className="pt-1 text-[11px] text-[#8ca398]">
                  Same race across the crew. See all 20 prize spots and eligible codes on the
                  leaderboard.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 3: CLUB REWARDS 2-COLUMN TACTILE VIP CARDS
         ======================================================= */}
      <section className="mx-auto max-w-[1300px] px-4 py-10 sm:px-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="heading-condensed text-3xl text-[#f0fff8] sm:text-[40px]">
            VEXA REWARDS.
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="signup-btn inline-flex items-center gap-1.5 self-start px-4 py-2 text-xs sm:self-auto"
          >
            <span>Details &amp; eligibility</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#94edc8]" />
          </button>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Card 1: 90% Commission Back */}
          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="reward-vip-card group flex flex-col justify-between p-6 text-left sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="num-mint text-6xl sm:text-[78px]">90%</p>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#edcf77]/35 bg-[#19291b] text-[#edcf77] shadow-lg">
                  <Coins className="h-7 w-7" />
                </span>
              </div>

              <h3 className="heading-condensed mt-3 text-2xl text-[#f0fff8] sm:text-[28px]">
                OF COMMISSION BACK
              </h3>

              <div className="mt-4 rounded-lg border border-[#94edc8]/20 border-l-[3px] border-l-[#53fc18] bg-[#06110c]/90 px-4 py-3 text-xs font-medium text-[#d4e8dc]">
                Instantly claimable after any qualifying creator session.
              </div>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="text-[11px] text-[#8ca398]">Based on verified creator code KAIRO.</p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#94edc8]/35 bg-[#0a1711] text-[#94edc8] transition group-hover:border-[#53fc18] group-hover:bg-[#53fc18] group-hover:text-[#102009]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>

          {/* Card 2: 10-20% Starting Cashback */}
          <button
            type="button"
            onClick={() => onNavigate('rewards')}
            className="reward-vip-card group flex flex-col justify-between p-6 text-left sm:p-8"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="num-gold text-6xl sm:text-[78px]">10–20%</p>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#94edc8]/35 bg-[#19291b] text-[#94edc8] shadow-lg">
                  <ShieldCheck className="h-7 w-7" />
                </span>
              </div>

              <h3 className="heading-condensed mt-3 text-2xl text-[#f0fff8] sm:text-[28px]">
                STARTING CASHBACK
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#a6b5a9]">
                Tiered club perk rate scaling up as you climb weekly crew milestones and maintain
                active streaks.
              </p>
            </div>

            <div className="mt-6 flex items-end justify-between gap-4">
              <p className="text-[11px] text-[#8ca398]">Subject to club tier eligibility.</p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#94edc8]/35 bg-[#0a1711] text-[#94edc8] transition group-hover:border-[#53fc18] group-hover:bg-[#53fc18] group-hover:text-[#102009]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* =======================================================
          SECTION 4: MEET THE CREW COLLECTOR-DECK STRIP
         ======================================================= */}
      <section className="mx-auto max-w-[1300px] px-4 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => onNavigate('crew')}
          className="group relative flex w-full flex-col items-center justify-between gap-6 overflow-hidden rounded-2xl border border-[#b8c2a8]/25 bg-gradient-to-r from-[#0d1c15] via-[#091510] to-[#0a1711] px-6 py-6 text-left transition hover:border-[#94edc8]/50 md:flex-row sm:px-9"
        >
          {/* Subtle bottom-left lime edge highlight */}
          <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-40 bg-gradient-to-r from-[#53fc18] via-[#94edc8] to-transparent" />

          {/* 6 Fanned / Overlapping Mini Collector Trading Cards */}
          <div className="flex items-center -space-x-3 pl-2">
            {CREW_MEMBERS.map((member, idx) => {
              const rot = [-7, -3, 2, -4, 4, 7][idx] ?? 0;
              return (
                <div
                  key={member.id}
                  style={{ transform: `rotate(${rot}deg)` }}
                  className={`relative h-16 w-12 overflow-hidden rounded-lg border bg-gradient-to-b shadow-xl transition duration-300 group-hover:translate-y-[-4px] sm:h-[74px] sm:w-[54px] ${member.frameStyle} ${
                    member.isMain ? 'z-10 border-[#edcf77]' : 'border-[#b8c2a8]/35'
                  }`}
                >
                  {member.avatar ? (
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center">
                      <span
                        className="font-condensed text-base font-bold italic"
                        style={{ color: member.accent }}
                      >
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex-1 text-center md:pl-4 md:text-left">
            <h2 className="heading-condensed text-3xl text-[#f0fff8]">MEET THE CREW</h2>
            <p className="mt-0.5 text-xs text-[#a6b5a9]">
              Streams, team hunts and IRL content across 6 creators.
            </p>
          </div>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#b8c2a8]/30 bg-[#06110c] text-[#f0fff8] transition group-hover:border-[#53fc18] group-hover:bg-[#53fc18] group-hover:text-[#102009]">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </button>
      </section>

      {/* =======================================================
          SECTION 5: CONTRASTING OBSIDIAN-VIOLET PARTNER PROMO
         ======================================================= */}
      <section className="mx-auto max-w-[1300px] px-4 pb-16 pt-6 sm:px-8">
        <div className="partner-violet-card flex flex-col justify-between gap-6 p-6 sm:p-9 md:flex-row md:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#b99ae3]">
              KAIRO × PULSE.GG
            </p>
            <h2 className="mt-1.5 font-condensed text-3xl font-bold italic uppercase text-[#f7f2ff] sm:text-4xl">
              The climb continues.
            </h2>
            <p className="mt-1 text-sm text-[#b9a8d1]">
              5,000 PT weekly sprint. Rank-up perks from Bronze to Celestial+.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('sprint')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#7d629d] bg-[#271d35] px-5 py-3 text-xs font-semibold text-[#f3ecff] transition hover:border-[#c4a1ff] hover:bg-[#3c2b50]"
            >
              <span>Sprint leaderboard</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#c4a1ff]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('vault')}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#7d629d] bg-[#271d35] px-5 py-3 text-xs font-semibold text-[#f3ecff] transition hover:border-[#c4a1ff] hover:bg-[#3c2b50]"
            >
              <span>Rank-up rewards</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#c4a1ff]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
