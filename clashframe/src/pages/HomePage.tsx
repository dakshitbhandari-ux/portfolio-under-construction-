import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ChevronRight, Flame, Play, Radio, ShieldCheck, Swords, Trophy, Upload } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { Trophy3D } from '../components/Trophy3D';

const LIFECYCLE_STEPS = [
  { num: '01', title: 'Submit Clips', desc: 'Upload MP4/WebM moments or vetted links with creator attribution.', icon: Upload },
  { num: '02', title: 'Seed Bracket', desc: 'Approve finalists and generate 4 to 32-team elimination paths.', icon: ShieldCheck },
  { num: '03', title: 'Launch Battles', desc: 'Go live head-to-head with synchronized audience voting & overlays.', icon: Swords },
  { num: '04', title: 'Crown Champion', desc: 'Advance winners automatically and engrave the 3D Trophy Room.', icon: Trophy },
];

export function HomePage() {
  const { state, getClip, getProfile } = useArena();
  const heroRef = useRef<HTMLDivElement>(null);

  const featuredBattle = state.battles.find((b) => b.status === 'active') ?? state.battles[0];
  const oClip = getClip(featuredBattle?.orangeClipId);
  const bClip = getClip(featuredBattle?.blueClipId);
  const oUser = getProfile(featuredBattle?.orangeCreatorId);
  const bUser = getProfile(featuredBattle?.blueCreatorId);
  const totalVotes = (featuredBattle?.orangeVotes ?? 0) + (featuredBattle?.blueVotes ?? 0);
  const orangePct = totalVotes > 0 ? Math.round(((featuredBattle?.orangeVotes ?? 0) / totalVotes) * 100) : 50;

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.cf-hero-stagger', {
        y: 14,
        duration: 0.48,
        stagger: 0.05,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const tickerItems = [...state.battles, ...state.battles];

  return (
    <div className="flex flex-col">
      {/* FULL-SCREEN CINEMATIC HERO */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-[#090909] cf-grid-bg border-b border-[#282A30]"
      >
        {/* Subtle broadcast scanlines & opposing team lighting */}
        <div className="pointer-events-none absolute inset-0 cf-scanlines opacity-80" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-28 -left-24 w-[520px] h-[520px] rounded-full opacity-20 blur-[120px]"
          style={{ background: '#FF5722' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-28 right-[-8%] w-[520px] h-[520px] rounded-full opacity-18 blur-[120px]"
          style={{ background: '#00D9FF' }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[calc(100vh-124px)]">
          {/* Left Copy Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 z-10">
            <div className="cf-hero-stagger inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 bg-[#111214] border border-[#282A30] cf-cut-sm">
              <Radio className="w-3.5 h-3.5 text-[#FF5722]" />
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#F5F5F5]">
                Season 04 Broadcast Live · Sample Demo Data
              </span>
            </div>

            <h1 className="cf-hero-stagger font-display text-[clamp(3.1rem,8vw,6.6rem)] leading-[1.02] sm:leading-[0.96] tracking-[0.02em] text-[#F5F5F5]">
              EVERY MOMENT
              <br />
              DESERVES AN
              <br />
              <span className="text-[#FF5722] inline-block drop-shadow-[0_0_38px_rgba(255,87,34,0.38)]">
                ARENA.
              </span>
            </h1>

            <p className="cf-hero-stagger text-base sm:text-lg text-[#94979E] max-w-[540px] leading-relaxed">
              Submit your greatest moments, challenge the community and let the audience decide who takes the crown.
            </p>

            <div className="cf-hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/battles"
                className="inline-flex items-center gap-2.5 min-h-[52px] px-7 cf-cut-btn cf-streak-wrap bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Swords className="w-4 h-4" />
                Enter The Arena
              </Link>
              <Link
                to="/control"
                className="inline-flex items-center gap-2.5 min-h-[52px] px-7 cf-cut-btn bg-[#17181B] hover:bg-[#1E2026] border border-[#393C46] hover:border-[#00D9FF] text-[#F5F5F5] font-heading text-sm font-bold uppercase tracking-[0.14em] transition-colors"
              >
                Host A Battle
                <ArrowRight className="w-4 h-4 text-[#00D9FF]" />
              </Link>
            </div>

            {/* Compact Broadcast Readout Strip */}
            <div className="cf-hero-stagger grid grid-cols-3 gap-3 max-w-[520px] pt-4 border-t border-[#282A30]">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#94979E]">Active Battles</p>
                <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5] tabular-nums mt-0.5">
                  {state.battles.filter((b) => b.status === 'active').length}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#94979E]">Competitors</p>
                <p className="font-display text-2xl sm:text-3xl text-[#00D9FF] tabular-nums mt-0.5">
                  {state.profiles.length}
                </p>
              </div>
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#94979E]">Tournaments</p>
                <p className="font-display text-2xl sm:text-3xl text-[#FF8A00] tabular-nums mt-0.5">
                  {state.competitions.length}
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D Trophy Stage */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            <Trophy3D metal="gold" engravedText="CLASHFRAME S04" />
          </div>
        </div>
      </section>

      {/* LIVE BATTLE TICKER */}
      <div className="bg-[#111214] border-b border-[#282A30] overflow-hidden" aria-label="Live battle ticker">
        <div className="flex items-center">
          <div className="shrink-0 z-10 px-4 py-3 bg-[#FF5722] text-[#090909] font-mono-tech text-[10.5px] font-bold uppercase tracking-[0.18em] flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5" />
            Live Feed
          </div>
          <div className="overflow-hidden flex-1 py-3">
            <div className="cf-ticker-track">
              {tickerItems.map((b, i) => {
                const left = getProfile(b.orangeCreatorId);
                const right = getProfile(b.blueCreatorId);
                return (
                  <Link
                    key={`${b.id}-${i}`}
                    to={`/battles/${b.id}`}
                    className="inline-flex items-center gap-3 px-6 border-r border-[#282A30] hover:text-[#FF8A00] transition-colors whitespace-nowrap"
                  >
                    <span className="font-mono-tech text-[10.5px] text-[#FF5722]">{b.battleCode}</span>
                    <span className="font-heading text-xs font-semibold text-[#F5F5F5]">
                      @{left?.username ?? 'tbd'} <span className="text-[#94979E] mx-1">vs</span> @{right?.username ?? 'tbd'}
                    </span>
                    <span className="font-mono-tech text-[10.5px] text-[#00D9FF] tabular-nums">
                      {b.orangeVotes}–{b.blueVotes}
                    </span>
                    <span className={`font-mono-tech text-[9.5px] uppercase px-1.5 py-0.5 ${b.status === 'active' ? 'bg-[#42FF87]/15 text-[#42FF87]' : 'bg-[#282A30] text-[#94979E]'}`}>
                      {b.status}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED ACTIVE CLASH PREVIEW */}
      {featuredBattle && (
        <section className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#FF5722]">
                Broadcast Feature · {featuredBattle.battleCode}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-1">
                {featuredBattle.roundLabel} Spotlight
              </h2>
            </div>
            <Link
              to={`/battles/${featuredBattle.id}`}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#00D9FF] hover:text-[#F5F5F5] transition-colors"
            >
              Launch Full Arena <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <Link
            to={`/battles/${featuredBattle.id}`}
            className="group block cf-cut bg-[#111214] border border-[#282A30] hover:border-[#FF5722]/70 transition-colors overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 relative">
              {/* Orange Side Preview */}
              <div className="relative aspect-[16/9] overflow-hidden bg-black">
                <img
                  src={oClip?.posterUrl}
                  alt={oClip?.title ?? 'Orange contender clip'}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/30" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#FF5722] text-[#090909] font-bold">
                      Orange · {orangePct}%
                    </span>
                    <p className="font-heading text-lg font-bold text-[#F5F5F5] mt-1.5">{oClip?.title}</p>
                    <p className="font-mono-tech text-xs text-[#94979E]">@{oUser?.username}</p>
                  </div>
                  <span className="w-10 h-10 bg-[#090909]/80 border border-[#FF5722] flex items-center justify-center">
                    <Play className="w-4 h-4 text-[#FF5722]" fill="#FF5722" />
                  </span>
                </div>
              </div>

              {/* Blue Side Preview */}
              <div className="relative aspect-[16/9] overflow-hidden bg-black border-t md:border-t-0 md:border-l border-[#282A30]">
                <img
                  src={bClip?.posterUrl}
                  alt={bClip?.title ?? 'Blue contender clip'}
                  className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-transparent to-black/30" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 bg-[#00D9FF] text-[#090909] font-bold">
                      Blue · {100 - orangePct}%
                    </span>
                    <p className="font-heading text-lg font-bold text-[#F5F5F5] mt-1.5">{bClip?.title}</p>
                    <p className="font-mono-tech text-xs text-[#94979E]">@{bUser?.username}</p>
                  </div>
                  <span className="w-10 h-10 bg-[#090909]/80 border border-[#00D9FF] flex items-center justify-center">
                    <Play className="w-4 h-4 text-[#00D9FF]" fill="#00D9FF" />
                  </span>
                </div>
              </div>

              {/* Floating VS Badge */}
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 cf-cut-sm bg-[#090909] border-2 border-[#F5F5F5] items-center justify-center shadow-2xl">
                <span className="font-display text-2xl text-[#F5F5F5]">VS</span>
              </div>
            </div>

            {/* Live Split Bar */}
            <div className="h-2.5 w-full flex bg-[#17181B]">
              <div className="h-full bg-[#FF5722] transition-all duration-500" style={{ width: `${orangePct}%` }} />
              <div className="h-full bg-[#00D9FF] transition-all duration-500" style={{ width: `${100 - orangePct}%` }} />
            </div>
          </Link>
        </section>
      )}

      {/* COMPETITION LIFECYCLE */}
      <section className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24">
        <p className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#00D9FF]">
          Full Lifecycle Engine
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-1 mb-8">
          From Clip Upload to Grand Champion
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIFECYCLE_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[#FF5722] tracking-[0.2em]">{s.num}</span>
                  <Icon className="w-5 h-5 text-[#00D9FF]" />
                </div>
                <h3 className="font-display text-2xl text-[#F5F5F5]">{s.title}</h3>
                <p className="text-sm text-[#94979E] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM ARENA CALLOUT */}
      <section className="max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24">
        <div className="cf-cut bg-gradient-to-r from-[#241109] via-[#111214] to-[#081f27] border border-[#393C46] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-[#FF8A00]">
              Built for Creators &amp; Live Broadcasts
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-1">
              Ready to Run Your Own Bracket?
            </h2>
            <p className="text-sm text-[#94979E] mt-2 max-w-xl">
              Generate transparent OBS Browser-Source overlays, manage clip reviews, and sync real-time audience votes
              directly from the Creator Control Room.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/overlay/comp-neon-open"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-6 flex items-center cf-cut-btn bg-[#17181B] border border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.14em] transition-colors"
            >
              Preview OBS Overlay
            </Link>
            <Link
              to="/control"
              className="min-h-[48px] px-6 flex items-center cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.14em] transition-colors"
            >
              Open Control Room
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
