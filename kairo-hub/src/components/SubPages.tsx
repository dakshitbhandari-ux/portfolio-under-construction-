import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Coins,
  Radio,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  CREW_MEMBERS,
  RACE_STANDINGS,
  SPRINT_STANDINGS,
  VAULT_TIERS,
} from '../data/kairoData';

/* =========================================================
   1. LEADERBOARD VIEW (Winged Art Deco Scoreboard + 20 Rows)
   ========================================================= */
export const LeaderboardView: React.FC<{ onOpenSignup: () => void }> = ({ onOpenSignup }) => {
  const [query, setQuery] = useState('');
  const [secs, setSecs] = useState(5 * 86400 + 14 * 3600 + 27 * 60 + 44);

  useEffect(() => {
    const id = window.setInterval(() => setSecs((s) => (s > 1 ? s - 1 : 5 * 86400)), 1000);
    return () => window.clearInterval(id);
  }, []);

  const d = Math.floor(secs / 86400);
  const h = Math.floor((secs % 86400) / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return RACE_STANDINGS;
    return RACE_STANDINGS.filter(
      (r) =>
        r.maskedName.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        String(r.rank) === q
    );
  }, [query]);

  return (
    <section className="animate-page-fade mx-auto max-w-[1300px] px-4 py-10 sm:px-8">
      {/* Art Deco Winged Emerald-Gold Scoreboard */}
      <div className="arena-card p-6 text-center sm:p-10">
        <div className="pointer-events-none absolute inset-0">
          <img
            src="./images/award-arena.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-[#07130e]/80" />
        </div>

        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#53fc18]/35 bg-[#0a1d13] px-3 py-1 text-[11px] font-semibold text-[#94edc8]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#53fc18]" />
            Synced live · Updated 05:55 AM UTC
          </div>

          <div className="mx-auto mt-6 grid max-w-3xl items-center gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[#edcf77]/45 bg-[#07120e]/90 p-5 shadow-[inset_0_1px_0_rgba(237,207,119,0.25)]">
              <p className="num-gold text-5xl sm:text-6xl">$25,000</p>
              <p className="heading-condensed mt-1.5 text-lg text-[#f0fff8]">
                TWO PAYOUTS A MONTH*
              </p>
            </div>
            <div className="rounded-xl border border-[#94edc8]/40 bg-[#07120e]/90 p-5 shadow-[inset_0_1px_0_rgba(148,237,200,0.2)]">
              <p className="num-mint text-5xl sm:text-6xl">$12,500</p>
              <p className="heading-condensed mt-1.5 text-lg text-[#f0fff8]">CURRENT RACE POOL</p>
            </div>
          </div>

          {/* Countdown Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs tabular-nums">
            <span className="text-[#9ab0a5]">Current sprint ends in:</span>
            <span className="rounded-lg border border-[#b8c2a8]/25 bg-[#050d0a] px-3.5 py-1.5 font-condensed text-xl font-bold italic text-[#edcf77]">
              {String(d).padStart(2, '0')}D : {String(h).padStart(2, '0')}H :{' '}
              {String(m).padStart(2, '0')}M : {String(s).padStart(2, '0')}S
            </span>
            <button type="button" onClick={onOpenSignup} className="gold-btn px-4 py-1.5 text-xs">
              Use Code KAIRO ↗
            </button>
          </div>
        </div>
      </div>

      {/* Search + Full 20-Place Standings */}
      <div className="mt-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="heading-condensed text-3xl text-[#f0fff8]">ALL 20 PAID PLACES</h2>
          <p className="text-xs text-[#9ab0a5]">
            Fictional demonstration standings · Names partially masked for privacy
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7c998b]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter player or code..."
            className="w-full rounded-lg border border-[#b8c2a8]/25 bg-[#081410] py-2 pl-9 pr-3 text-xs text-[#f0fff8] placeholder-[#7c998b] focus:border-[#94edc8] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-[#b8c2a8]/20 bg-[#081410]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[#b8c2a8]/15 bg-[#050d0a] uppercase tracking-wider text-[#8ba196]">
                <th className="px-5 py-3.5">Place</th>
                <th className="px-4 py-3.5">Player</th>
                <th className="px-4 py-3.5">Code</th>
                <th className="px-4 py-3.5 text-right">Points Volume</th>
                <th className="px-5 py-3.5 text-right">Prize (Demo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#b8c2a8]/10">
              {filtered.map((row) => (
                <tr
                  key={row.rank}
                  className={row.rank === 1 ? 'bg-[#edcf77]/[0.08]' : 'hover:bg-[#10231d]/55'}
                >
                  <td className="px-5 py-3.5 font-condensed text-xl font-bold italic text-[#edcf77]">
                    {String(row.rank).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-[#f0fff8]">{row.maskedName}</td>
                  <td className="px-4 py-3.5">
                    <span className="rounded border border-[#94edc8]/30 bg-[#0d1f18] px-2 py-0.5 text-[10px] font-bold text-[#94edc8]">
                      {row.code}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-right text-[#c5d0ca]">
                    {row.pointsVolume.toLocaleString()} pts
                  </td>
                  <td className="px-5 py-3.5 text-right font-condensed text-xl font-bold italic text-[#edcf77]">
                    ${row.prizeUsd.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   2. REWARDS VIEW (Split Two-Tone Anton Hero + Calculator)
   ========================================================= */
export const RewardsView: React.FC<{ onOpenSignup: () => void }> = ({ onOpenSignup }) => {
  const [monthlyPts, setMonthlyPts] = useState(50000);
  const commissionBack = Math.round(monthlyPts * 0.0225);
  const cashbackEst = Math.round(monthlyPts * 0.015);

  return (
    <section className="animate-page-fade mx-auto max-w-[1300px] px-4 py-10 sm:px-8">
      <div className="arena-card grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-6xl uppercase leading-[0.9] sm:text-7xl lg:text-[88px]">
            <span className="block text-[#f0fff8]">VEXA</span>
            <span className="block text-[#94edc8]">REWARDS</span>
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#b5c4bd]">
            Sign up with creator code <strong className="text-[#edcf77]">KAIRO</strong> to unlock
            90% club commission return, starting cashback tiers, and instant entry into the $25,000
            monthly crew race.
          </p>
          <button
            type="button"
            onClick={onOpenSignup}
            className="gold-btn mt-6 inline-flex items-center gap-2 px-6 py-3 text-sm"
          >
            <span>Activate Code KAIRO</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex justify-center lg:col-span-5">
          <img
            src="./images/award-trophy.jpg"
            alt="Vexa Rewards Crowned Trophy"
            className="h-64 w-64 rounded-2xl object-contain mix-blend-lighten sm:h-72 sm:w-72"
          />
        </div>
      </div>

      {/* Interactive Demo Rewards Estimator */}
      <div className="mt-8 grid gap-5 lg:grid-cols-12">
        <div className="reward-vip-card p-6 sm:p-8 lg:col-span-7">
          <p className="heading-condensed text-2xl text-[#f0fff8]">
            INTERACTIVE REWARD ESTIMATOR (DEMO)
          </p>
          <p className="mt-1 text-xs text-[#9ab0a5]">
            Slide to preview fictional club commission &amp; cashback tiers.
          </p>

          <div className="mt-6">
            <div className="flex justify-between text-xs tabular-nums">
              <span className="text-[#b5c4bd]">Monthly Club Points Activity</span>
              <span className="font-bold text-[#edcf77]">{monthlyPts.toLocaleString()} pts</span>
            </div>
            <input
              type="range"
              min={5000}
              max={250000}
              step={5000}
              value={monthlyPts}
              onChange={(e) => setMonthlyPts(Number(e.target.value))}
              className="mt-3 w-full accent-[#53fc18]"
            />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#94edc8]/25 bg-[#050d0a] p-4">
              <div className="flex items-center gap-2 text-xs text-[#9ab0a5]">
                <Coins className="h-4 w-4 text-[#edcf77]" />
                90% Commission Return
              </div>
              <p className="num-mint mt-2 text-4xl tabular-nums">
                ${commissionBack.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-[#edcf77]/25 bg-[#050d0a] p-4">
              <div className="flex items-center gap-2 text-xs text-[#9ab0a5]">
                <ShieldCheck className="h-4 w-4 text-[#94edc8]" />
                15% Cashback Estimate
              </div>
              <p className="num-gold mt-2 text-4xl tabular-nums">
                ${cashbackEst.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="reward-vip-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
          <div>
            <h2 className="heading-condensed text-2xl text-[#f0fff8]">ELIGIBILITY CHECKLIST</h2>
            <ul className="mt-4 space-y-3 text-xs text-[#c5d0ca]">
              {[
                'Verified profile linked under creator code KAIRO',
                'Weekly points snapshot taken every Sunday 23:59 UTC',
                'Instant perk claiming directly from your club hub',
                'Portfolio demonstration mode — zero real-money transactions',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#53fc18]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

/* =========================================================
   3. THE CREW VIEW (3-Column Framed Collectible Cards)
   ========================================================= */
export const CrewView: React.FC<{ onShowToast: (t: string, d: string) => void }> = ({
  onShowToast,
}) => {
  return (
    <section className="animate-page-fade mx-auto max-w-[1300px] px-4 py-10 sm:px-8">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#94edc8]">ROSTER</p>
        <h1 className="heading-condensed mt-1 text-4xl text-[#f0fff8] sm:text-5xl">
          MEET THE CREW.
        </h1>
        <p className="mt-2 max-w-xl text-sm text-[#a6b5a9]">
          Six creators sharing the $25,000 monthly race, live bonus hunts, and late-night Kick
          streams.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CREW_MEMBERS.map((member) => (
          <article
            key={member.id}
            className="group overflow-hidden rounded-2xl border bg-[#07120e] p-3 shadow-xl transition hover:-translate-y-1"
            style={{ borderColor: `${member.accent}55` }}
          >
            <div
              className={`relative h-64 overflow-hidden rounded-xl bg-gradient-to-br ${member.frameStyle}`}
            >
              {member.avatar ? (
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="h-full w-full object-cover object-[center_20%] transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center">
                  <span
                    className="font-display text-8xl italic opacity-90"
                    style={{ color: member.accent }}
                  >
                    {member.initials}
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050d0a] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="font-brush text-2xl" style={{ color: member.accent }}>
                    {member.name}
                  </p>
                  <p className="text-[11px] font-semibold text-[#c5d0ca]">{member.role}</p>
                </div>
                {member.isMain && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#53fc18] px-2 py-0.5 text-[10px] font-extrabold text-[#102009]">
                    <Radio className="h-3 w-3" /> HOST
                  </span>
                )}
              </div>
            </div>

            <div className="p-3.5">
              <p className="text-xs leading-relaxed text-[#a6b5a9]">{member.bio}</p>
              <div className="mt-4 flex items-center justify-between border-t border-[#b8c2a8]/15 pt-3 text-[11px]">
                <span className="text-[#8ba196]">{member.liveSchedule}</span>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast(`${member.name} Stream`, `Channel link: ${member.handle} (Demo)`)
                  }
                  className="inline-flex items-center gap-1 font-semibold text-[#94edc8] hover:text-[#53fc18]"
                >
                  Channel <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

/* =========================================================
   4. SPRINT LB & 5. VAULT VIEWS (Obsidian-Violet Partner Theme)
   ========================================================= */
export const SprintView: React.FC = () => (
  <section className="animate-page-fade mx-auto max-w-[1100px] px-4 py-10 sm:px-8">
    <div className="partner-violet-card p-7 sm:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b99ae3]">
        KAIRO × PULSE.GG
      </p>
      <h1 className="heading-condensed mt-1 text-4xl text-[#f7f2ff] sm:text-5xl">
        5,000 PT WEEKLY SPRINT.
      </h1>
      <p className="mt-2 max-w-lg text-sm text-[#b9a8d1]">
        Fast-paced 7-day partner community sprint awarding weekly rank-up bonuses to the top 5
        contributors.
      </p>

      <div className="mt-7 space-y-2.5">
        {SPRINT_STANDINGS.map((row) => (
          <div
            key={row.rank}
            className="flex items-center justify-between rounded-xl border border-[#7d629d]/35 bg-[#120b1c]/90 px-4 py-3.5 text-sm tabular-nums"
          >
            <div className="flex items-center gap-4">
              <span className="font-condensed text-2xl font-bold italic text-[#c4a1ff]">
                0{row.rank}
              </span>
              <div>
                <p className="font-bold text-white">{row.name}</p>
                <p className="text-xs text-[#9c8ab8]">{row.score}</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 font-condensed text-xl font-bold italic text-[#edcf77]">
              <Trophy className="h-4 w-4 text-[#c4a1ff]" />
              {row.reward}
            </span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const VaultView: React.FC<{ onShowToast: (t: string, d: string) => void }> = ({
  onShowToast,
}) => (
  <section className="animate-page-fade mx-auto max-w-[1200px] px-4 py-10 sm:px-8">
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b99ae3]">
        KAIRO × PULSE.GG
      </p>
      <h1 className="heading-condensed mt-1 text-4xl text-[#f7f2ff] sm:text-5xl">
        BRONZE TO CELESTIAL+ VAULT.
      </h1>
      <p className="mt-1.5 text-sm text-[#b9a8d1]">
        Claim milestone perks as your club tier advances across the seasonal vault ladder.
      </p>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {VAULT_TIERS.map((tier) => (
        <div
          key={tier.name}
          className="partner-violet-card flex flex-col justify-between p-6"
          style={{ borderColor: `${tier.accent}50` }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="heading-condensed text-2xl" style={{ color: tier.accent }}>
                {tier.name}
              </span>
              <Award className="h-5 w-5" style={{ color: tier.accent }} />
            </div>
            <p className="mt-3 text-xs text-[#b9a8d1]">Target: {tier.ptsTarget}</p>
            <p className="mt-1 font-condensed text-3xl font-bold italic text-white">
              {tier.bonus}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onShowToast(`${tier.name} Vault Checked`, `Milestone preview: ${tier.bonus} (Demo).`)
            }
            className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#7d629d] bg-[#271d35] py-2 text-xs font-semibold text-[#f3ecff] transition hover:border-[#c4a1ff] hover:bg-[#3c2b50]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#c4a1ff]" />
            Inspect Tier
          </button>
        </div>
      ))}
    </div>
  </section>
);
