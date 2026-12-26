import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, ChevronRight, Flame, Play, ShieldCheck, Swords, Trophy, Upload } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { getBattleStatusMeta, getVotePercentages } from '../lib/battleStatus';
import { Trophy3D } from '../components/Trophy3D';

const LIFECYCLE_STEPS = [
  { num: '01', title: 'Submit Clips', desc: 'Send your best highlights with creator credit and category tags.', icon: Upload },
  { num: '02', title: 'Seed Bracket', desc: 'Organize finalists into 4 to 32-competitor elimination paths.', icon: ShieldCheck },
  { num: '03', title: 'Launch Battles', desc: 'Host head-to-head voting rounds with live stream overlays.', icon: Swords },
  { num: '04', title: 'Crown Champion', desc: 'Advance winners automatically and showcase them in the Trophy Room.', icon: Trophy },
];

export function HomePage() {
  const { state, getClip, getProfile } = useArena();
  const heroRef = useRef<HTMLDivElement>(null);

  const featuredBattle = state.battles.find((b) => b.status === 'active') ?? state.battles[0];
  const oClip = getClip(featuredBattle?.orangeClipId);
  const bClip = getClip(featuredBattle?.blueClipId);
  const oUser = getProfile(featuredBattle?.orangeCreatorId);
  const bUser = getProfile(featuredBattle?.blueCreatorId);
  const featVotes = featuredBattle ? getVotePercentages(featuredBattle.orangeVotes, featuredBattle.blueVotes) : { orangePct: 0, bluePct: 0, total: 0 };

  const activeCount = state.battles.filter((b) => b.status === 'active').length;

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.cf-hero-stagger', {
        y: 14,
        duration: 0.45,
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
      {/* FULL-SCREEN CINEMATIC ARENA HERO */}
      <section ref={heroRef} className="relative overflow-hidden bg-[#090909] cf-grid-bg border-b border-[#282A30]">
        {/* Stadium seating silhouettes backdrop */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-[58%] opacity-[0.09]"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 180 L220 90 L520 120 L720 60 L920 120 L1220 90 L1440 180 L1440 420 L0 420 Z" fill="#1b1f29" />
          <path d="M0 245 Q720 130 1440 245 L1440 420 L0 420 Z" fill="#12151c" />
          <line x1="0" y1="295" x2="1440" y2="295" stroke="#FF5722" strokeOpacity="0.35" strokeWidth="2" />
          <line x1="0" y1="340" x2="1440" y2="340" stroke="#00D9FF" strokeOpacity="0.3" strokeWidth="2" />
          <line x1="0" y1="382" x2="1440" y2="382" stroke="#F5F5F5" strokeOpacity="0.16" strokeWidth="1" />
        </svg>

        {/* Animated diagonal broadcast beams */}
        <div
          className="pointer-events-none cf-beam-left absolute -top-24 left-[18%] w-[220px] h-[140%]"
          style={{ background: 'linear-gradient(180deg, rgba(255,87,34,0.45), transparent 72%)', filter: 'blur(42px)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 right-[14%] w-[220px] h-[140%] opacity-20"
          style={{ background: 'linear-gradient(180deg, rgba(0,217,255,0.45), transparent 72%)', transform: 'rotate(16deg)', filter: 'blur(44px)' }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 cf-scanlines opacity-65" aria-hidden="true" />

        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[calc(100vh-124px)]">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col gap-6 z-10">
            <h1 className="cf-hero-stagger font-display text-[clamp(3.2rem,7.8vw,6.8rem)] leading-[1.02] sm:leading-[0.96] tracking-[0.02em] text-[#F5F5F5]">
              EVERY MOMENT
              <br />
              DESERVES AN
              <br />
              <span className="text-[#FF5722] inline-block drop-shadow-[0_0_40px_rgba(255,87,34,0.42)]">
                ARENA.
              </span>
            </h1>

            <p className="cf-hero-stagger text-base sm:text-lg text-[#B2B6C0] max-w-[540px] leading-relaxed">
              Turn your best clips into head-to-head competitions. Let your community vote, advance through
              the brackets and crown a champion.
            </p>

            <div className="cf-hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/battles"
                className="inline-flex items-center gap-2.5 min-h-[52px] px-7 cf-cut-btn cf-streak-wrap bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm sm:text-[15px] font-bold uppercase tracking-[0.08em] transition-colors"
              >
                <Swords className="w-4 h-4" />
                Enter the Arena
              </Link>
              <Link
                to="/control?tab=create"
                className="inline-flex items-center gap-2.5 min-h-[52px] px-7 cf-cut-btn bg-[#17181B] hover:bg-[#1E2026] border border-[#3F434F] hover:border-[#00D9FF] text-[#F5F5F5] font-heading text-sm sm:text-[15px] font-bold uppercase tracking-[0.08em] transition-colors"
              >
                Host a Battle
                <ArrowRight className="w-4 h-4 text-[#00D9FF]" />
              </Link>
              {featuredBattle && (
                <Link
                  to={`/battles/${featuredBattle.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-[#00D9FF] hover:text-[#F5F5F5] underline underline-offset-4 ml-1"
                >
                  Watch a Demo Battle
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>

            {/* Functional Linked Homepage Statistics */}
            <div className="cf-hero-stagger grid grid-cols-3 gap-3 max-w-[520px] pt-5 border-t border-[#282A30]">
              <Link to="/battles?filter=active" className="group">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-[#B2B6C0] group-hover:text-[#F5F5F5]">
                  Active Battles
                </p>
                <p className="font-display text-3xl sm:text-4xl text-[#F5F5F5] group-hover:text-[#FF5722] tabular-nums mt-0.5 transition-colors">
                  {activeCount}
                </p>
              </Link>
              <Link to="/rankings" className="group">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-[#B2B6C0] group-hover:text-[#F5F5F5]">
                  Competitors
                </p>
                <p className="font-display text-3xl sm:text-4xl text-[#00D9FF] tabular-nums mt-0.5">
                  {state.profiles.length}
                </p>
              </Link>
              <Link to="/tournaments" className="group">
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.1em] text-[#B2B6C0] group-hover:text-[#F5F5F5]">
                  Tournaments
                </p>
                <p className="font-display text-3xl sm:text-4xl text-[#FF8A00] tabular-nums mt-0.5">
                  {state.competitions.length}
                </p>
              </Link>
            </div>
          </div>

          {/* Right Expanded Interactive 3D Trophy Stage */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            <Trophy3D
              variant="grand_champion"
              metal="gold"
              engravedText="CLASHFRAME · SEASON 04"
              heightClass="h-[380px] sm:h-[470px] lg:h-[580px]"
              showInspectToggle
              heroMode
            />
          </div>
        </div>
      </section>

      {/* LIVE BATTLE TICKER */}
      <div className="bg-[#111214] border-b border-[#282A30] overflow-hidden" aria-label="Battle ticker">
        <div className="flex items-center">
          <div className="shrink-0 z-10 px-4 py-3 bg-[#FF5722] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em] flex items-center gap-1.5">
            <Flame className="w-4 h-4" />
            Live Feed
          </div>
          <div className="overflow-hidden flex-1 py-3">
            <div className="cf-ticker-track">
              {tickerItems.map((b, i) => {
                const left = getProfile(b.orangeCreatorId);
                const right = getProfile(b.blueCreatorId);
                const meta = getBattleStatusMeta(b);
                return (
                  <Link
                    key={`${b.id}-${i}`}
                    to={`/battles/${b.id}`}
                    className="inline-flex items-center gap-3 px-6 border-r border-[#282A30] hover:text-[#FF8A00] transition-colors whitespace-nowrap"
                  >
                    <span className="font-mono-tech text-xs text-[#FF8A00] font-semibold">{b.battleCode}</span>
                    <span className="font-heading text-sm font-semibold text-[#F5F5F5]">
                      {left?.displayName ?? 'TBD'} <span className="text-[#B2B6C0] mx-1">vs</span> {right?.displayName ?? 'TBD'}
                    </span>
                    <span className="font-mono-tech text-xs text-[#00D9FF] tabular-nums">
                      {meta.showPercentages ? `${b.orangeVotes}–${b.blueVotes}` : meta.summaryText}
                    </span>
                    <span className={`font-mono-tech text-xs px-2 py-0.5 border ${meta.toneClass}`}>
                      {meta.badgeLabel}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* FEATURED ACTIVE CLASH */}
      {featuredBattle && (
        <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#FF8A00]">
                Featured Battle · {featuredBattle.battleCode} · {featuredBattle.category}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mt-1">
                {featuredBattle.roundLabel}
              </h2>
            </div>
            <Link
              to={`/battles/${featuredBattle.id}`}
              className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-[#00D9FF] hover:text-[#F5F5F5] transition-colors"
            >
              Vote Now <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <Link
            to={`/battles/${featuredBattle.id}`}
            className="group block cf-cut bg-[#111214] border border-[#282A30] hover:border-[#FF5722] transition-colors overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 relative">
              <div className="relative aspect-video overflow-hidden bg-black">
                <img
                  src={oClip?.posterUrl}
                  alt={oClip?.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-transparent to-black/20" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-xs uppercase px-2.5 py-0.5 bg-[#FF5722] text-[#090909] font-bold">
                      Team Orange · {featVotes.orangePct}%
                    </span>
                    <p className="font-heading text-lg sm:text-xl font-bold text-[#F5F5F5] mt-1.5">{oClip?.title}</p>
                    <p className="text-sm text-[#B2B6C0]">{oUser?.displayName}</p>
                  </div>
                  <span className="w-11 h-11 bg-[#090909]/85 border border-[#FF5722] flex items-center justify-center">
                    <Play className="w-5 h-5 text-[#FF5722]" fill="#FF5722" />
                  </span>
                </div>
              </div>

              <div className="relative aspect-video overflow-hidden bg-black border-t md:border-t-0 md:border-l border-[#282A30]">
                <img
                  src={bClip?.posterUrl}
                  alt={bClip?.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-transparent to-black/20" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-xs uppercase px-2.5 py-0.5 bg-[#00D9FF] text-[#090909] font-bold">
                      Team Blue · {featVotes.bluePct}%
                    </span>
                    <p className="font-heading text-lg sm:text-xl font-bold text-[#F5F5F5] mt-1.5">{bClip?.title}</p>
                    <p className="text-sm text-[#B2B6C0]">{bUser?.displayName}</p>
                  </div>
                  <span className="w-11 h-11 bg-[#090909]/85 border border-[#00D9FF] flex items-center justify-center">
                    <Play className="w-5 h-5 text-[#00D9FF]" fill="#00D9FF" />
                  </span>
                </div>
              </div>

              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 cf-cut-sm bg-[#090909] border-2 border-[#F5F5F5] items-center justify-center shadow-2xl">
                <span className="font-display text-2xl text-[#F5F5F5]">VS</span>
              </div>
            </div>

            <div className="h-2.5 w-full flex bg-[#17181B]">
              <div className="h-full bg-[#FF5722]" style={{ width: `${featVotes.orangePct}%` }} />
              <div className="h-full bg-[#00D9FF]" style={{ width: `${featVotes.bluePct}%` }} />
            </div>
          </Link>
        </section>
      )}

      {/* HOW IT WORKS */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24">
        <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5] mb-8">
          How Competitions Run
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIFECYCLE_STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className="cf-cut bg-[#111214] border border-[#282A30] p-6 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[#FF8A00] font-semibold">{s.num}</span>
                  <Icon className="w-5 h-5 text-[#00D9FF]" />
                </div>
                <h3 className="font-display text-2xl text-[#F5F5F5]">{s.title}</h3>
                <p className="text-sm sm:text-base text-[#B2B6C0] leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CALLOUT */}
      <section className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-24">
        <div className="cf-cut bg-gradient-to-r from-[#241109] via-[#111214] to-[#081f27] border border-[#3F434F] p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F5F5F5]">
              Ready to Host Your Next Clip Battle?
            </h2>
            <p className="text-base text-[#B2B6C0] mt-2 max-w-xl">
              Launch brackets, review community submissions, and display live vote percentages right inside your stream.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/overlay/comp-neon-open"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-6 flex items-center cf-cut-btn bg-[#17181B] border border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.08em] transition-colors"
            >
              Preview Overlay
            </Link>
            <Link
              to="/control?tab=create"
              className="min-h-[48px] px-6 flex items-center cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.08em] transition-colors"
            >
              Host a Battle
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
