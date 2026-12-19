import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Pause,
  Play,
  Radio,
  Trophy,
  Tv,
  Users,
  X,
} from 'lucide-react';
import { RACE_STANDINGS, type KairoTab } from '../data/kairoData';

type ConsoleSlide = 'stream' | 'race' | 'rewards';

interface HeroConsoleProps {
  onNavigate: (tab: KairoTab) => void;
}

const SLIDE_ORDER: ConsoleSlide[] = ['stream', 'race', 'rewards'];

export const HeroConsole: React.FC<HeroConsoleProps> = ({ onNavigate }) => {
  const [slide, setSlide] = useState<ConsoleSlide>('stream');
  const [paused, setPaused] = useState(false);
  const [watchingStream, setWatchingStream] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, lx: 50, ly: 35, hovering: false });
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Auto-rotate Stream -> Race -> Rewards unless paused or watching stream
  useEffect(() => {
    if (paused || watchingStream) return;
    const id = window.setInterval(() => {
      setSlide((prev) => {
        const nextIdx = (SLIDE_ORDER.indexOf(prev) + 1) % SLIDE_ORDER.length;
        return SLIDE_ORDER[nextIdx];
      });
    }, 6200);
    return () => window.clearInterval(id);
  }, [paused, watchingStream]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 11;
    const rx = (0.5 - py) * 9;
    setTilt({ rx, ry, lx: px * 100, ly: py * 100, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, lx: 50, ly: 35, hovering: false });
  };

  const selectSlide = (next: ConsoleSlide) => {
    setWatchingStream(false);
    setSlide(next);
  };

  return (
    <div className="console-perspective relative mx-auto w-full max-w-[540px]">
      {/* Tilted back shadow frame */}
      <div className="console-shadow-card" aria-hidden="true" />

      {/* Main 3D Beveled Hardware Slab */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="console-stage"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        }}
      >
        {/* Inner Screen Viewport (465px tall on desktop) */}
        <div className="relative h-[420px] w-full overflow-hidden rounded-[10px_10px_4px_4px] border border-black/60 bg-[#08110f] sm:h-[465px]">
          {/* Pointer-reactive specular glass reflection */}
          <div
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              opacity: tilt.hovering ? 0.45 : 0.14,
              mixBlendMode: 'screen',
              background: `radial-gradient(circle 280px at ${tilt.lx}% ${tilt.ly}%, rgba(237, 207, 119, 0.28), rgba(148, 237, 200, 0.08) 45%, transparent 72%)`,
            }}
          />

          {/* SLIDE 1: STREAM / USER CHARACTER PORTRAIT */}
          {slide === 'stream' && (
            <div className="relative h-full w-full bg-[#091210]">
              {!watchingStream ? (
                <>
                  {/* Giant faint KR monogram watermark behind portrait */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center font-display text-[260px] italic leading-none text-[#edcf77]/[0.11] select-none"
                  >
                    KR
                  </span>

                  {/* User's Provided Illustrated Character Portrait */}
                  <img
                    src="./images/kairo-avatar.jpg"
                    alt="Kairo illustrated creator portrait with blue headphones and hoodie"
                    className="relative z-10 h-full w-full object-cover object-[center_22%]"
                  />

                  {/* Bottom & edge studio vignette */}
                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(3,12,11,0.16) 0%, rgba(3,12,11,0) 38%, rgba(3,12,11,0.92) 100%)',
                    }}
                  />

                  {/* Bottom Overlay Controls: Brush Nameplate Left + Watch Here Pill Right */}
                  <div className="absolute inset-x-5 bottom-5 z-20 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#53fc18]/40 bg-[#06130b]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#53fc18] backdrop-blur-sm">
                        <Radio className="h-3 w-3 animate-pulse" />
                        Live on Kick
                      </span>
                      <p className="mt-1 font-brush text-3xl tracking-tight text-[#edcf77] drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)] sm:text-4xl">
                        KAIRO
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setWatchingStream(true)}
                      className="group inline-flex items-center gap-2 rounded-full border border-[#e3eee5]/45 bg-[#06130b]/85 px-4 py-2.5 text-xs font-bold text-[#f0fff8] backdrop-blur-md transition hover:border-[#53fc18] hover:bg-[#53fc18] hover:text-[#102009]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Watch here</span>
                    </button>
                  </div>
                </>
              ) : (
                /* In-Place Simulated Stream Broadcast Preview */
                <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#071510] via-[#050d0c] to-[#0a1a28] p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#53fc18] px-2 py-0.5 text-[10px] font-extrabold uppercase text-[#0d1c07]">
                        LIVE
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#c5d0ca] tabular-nums">
                        <Users className="h-3.5 w-3.5 text-[#53fc18]" /> 1,842 watching
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setWatchingStream(false)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b5cebd]/35 bg-black/60 text-[#f0fff8] transition hover:border-[#53fc18] hover:text-[#53fc18]"
                      aria-label="Close stream preview"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Center Stream Stage Preview */}
                  <div className="my-auto flex flex-col items-center text-center">
                    <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[#53fc18] shadow-[0_0_30px_rgba(83,252,24,0.3)]">
                      <img
                        src="./images/kairo-avatar.jpg"
                        alt="Kairo live cam"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <h3 className="heading-condensed mt-4 text-2xl text-[#f0fff8]">
                      $25,000 MONTHLY RACE NIGHT · BONUS HUNTS
                    </h3>
                    <p className="mt-1 max-w-xs text-xs text-[#9ab0a5]">
                      Interactive stream preview player. In production, this embeds the live Kick
                      broadcast directly inside the 3D console.
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#b5cebd]/15 pt-3 text-[11px] text-[#9ab0a5]">
                    <span>Code: KAIRO</span>
                    <button
                      type="button"
                      onClick={() => onNavigate('leaderboard')}
                      className="inline-flex items-center gap-1 font-semibold text-[#53fc18] hover:underline"
                    >
                      Check live race <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SLIDE 2: RACE MINI-SCOREBOARD */}
          {slide === 'race' && (
            <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#0d1c15] via-[#08130f] to-[#050c0a] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="num-gold text-5xl sm:text-[56px]">$25,000</p>
                  <p className="heading-condensed mt-1 text-lg text-[#f0fff8]">MONTHLY RACE</p>
                </div>
                <img
                  src="./images/award-trophy.jpg"
                  alt="Gold crowned trophy"
                  className="h-20 w-20 rounded-xl object-cover mix-blend-lighten"
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-[#b8c2a8]/20 bg-[#050d0a] px-3.5 py-2 text-xs tabular-nums">
                <span className="font-semibold text-[#edcf77]">$12,500 paid weekly</span>
                <span className="text-[#9ab0a5]">20 paid places</span>
              </div>

              <div className="space-y-2">
                {RACE_STANDINGS.slice(0, 3).map((row) => (
                  <div
                    key={row.rank}
                    className={`flex items-center justify-between rounded-lg border px-3 py-2.5 ${
                      row.rank === 1
                        ? 'border-[#edcf77]/45 bg-[#edcf77]/12'
                        : 'border-[#b8c2a8]/18 bg-[#0f211a]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-condensed text-lg font-bold italic ${
                          row.rank === 1 ? 'text-[#edcf77]' : 'text-[#9ab0a5]'
                        }`}
                      >
                        0{row.rank}
                      </span>
                      <div>
                        <p className="text-xs font-bold text-[#f0fff8]">{row.maskedName}</p>
                        <p className="text-[10px] text-[#9ab0a5] tabular-nums">
                          {row.pointsVolume.toLocaleString()} pts
                        </p>
                      </div>
                    </div>
                    <span className="font-condensed text-xl font-bold italic text-[#edcf77] tabular-nums">
                      ${row.prizeUsd.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <p className="text-center text-[10.5px] text-[#8ca398] tabular-nums">
                  Updated 05:55 AM UTC · Demo standings
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('leaderboard')}
                  className="gold-btn flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
                >
                  <span>View leaderboard</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* SLIDE 3: REWARDS 20-SEGMENT COMMISSION VISUALIZER */}
          {slide === 'rewards' && (
            <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-b from-[#13251a] via-[#0a1711] to-[#060e0b] p-5 sm:p-6">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="num-mint text-6xl sm:text-[74px]">90%</p>
                  <p className="heading-condensed mt-1 text-xl text-[#f0fff8]">
                    COMMISSION BACK.
                  </p>
                </div>
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#94edc8]/30 bg-[#0d1f16] text-[#edcf77]">
                  <Award className="h-7 w-7" />
                </span>
              </div>

              {/* 20-Segment Glowing Green Meter (18/20 = 90%) */}
              <div className="rounded-xl border border-[#b8c2a8]/20 bg-[#050d0a] p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#b5c4bd]">Your share of club commission</span>
                  <span className="font-bold text-[#53fc18] tabular-nums">90%</span>
                </div>
                <div className="mt-3 grid grid-cols-20 gap-1" aria-label="90 percent meter">
                  {Array.from({ length: 20 }).map((_, idx) => {
                    const lit = idx < 18;
                    return (
                      <span
                        key={idx}
                        className={`h-5 rounded-[3px] ${
                          lit
                            ? 'bg-gradient-to-t from-[#258d05] to-[#53fc18] shadow-[0_0_8px_rgba(83,252,24,0.4)]'
                            : 'bg-[#162920]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg border border-[#b8c2a8]/20 bg-[#0b1812] p-3">
                  <p className="font-condensed text-xl font-bold italic text-[#edcf77]">10–20%</p>
                  <p className="mt-0.5 text-[11px] text-[#9ab0a5]">Starting cashback</p>
                </div>
                <div className="rounded-lg border border-[#b8c2a8]/20 bg-[#0b1812] p-3">
                  <p className="font-condensed text-xl font-bold italic text-[#c3efca]">INSTANT</p>
                  <p className="mt-0.5 text-[11px] text-[#9ab0a5]">Claimable perk pool</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('rewards')}
                className="gold-btn flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
              >
                <span>Explore rewards</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Bottom Console 3-Segment Tab Dock */}
        <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-[8px] bg-[#060f0d] p-1">
          {(
            [
              { id: 'stream', label: 'Stream', icon: Tv },
              { id: 'race', label: 'Race', icon: Trophy },
              { id: 'rewards', label: 'Rewards', icon: Award },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = slide === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectSlide(t.id)}
                className={`flex items-center justify-center gap-1.5 rounded-[6px] py-2 text-xs font-semibold transition ${
                  active ? 'console-tab-active' : 'text-[#9ab0a5] hover:text-[#f0fff8]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#94edc8]' : 'text-[#738a7e]'}`} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tiny Pause Rotation Control Underneath */}
      <div className="mt-3 flex justify-center">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8ba196] transition hover:text-[#f0fff8]"
        >
          {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          <span>{paused ? 'Resume rotation' : 'Pause rotation'}</span>
        </button>
      </div>
    </div>
  );
};
