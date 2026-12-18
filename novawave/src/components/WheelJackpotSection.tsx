import React, { useState } from 'react';
import { Award, Play, Plus, Sparkles, TrendingUp, Trophy } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

const WHEEL_OUTCOMES = [
  { label: 'Level 2 Upgrade', pts: 1500 },
  { label: 'Cobalt Bonus', pts: 750 },
  { label: 'Club Multiplier', pts: 500 },
  { label: 'Apex Wheel Hit', pts: 2500 },
  { label: 'Stream Perks', pts: 400 },
  { label: 'VIP Drop Bonus', pts: 1000 },
];

const INITIAL_HISTORY = [
  { id: 'h1', label: 'Friday Creator Stream Rollover', delta: '+$1,250.00', date: 'Dec 17, 2026' },
  { id: 'h2', label: 'Community Goal Level-2 Boost', delta: '+$875.00', date: 'Dec 15, 2026' },
  { id: 'h3', label: 'Weekly Squad Night Contribution', delta: '+$1,500.00', date: 'Dec 12, 2026' },
  { id: 'h4', label: 'Season 04 Opening Seed Pool', delta: '+$16,500.00', date: 'Dec 01, 2026' },
];

const WHEEL_LEVELS = [
  { id: 1, name: 'Level 1 · Club', mult: 1, label: 'Base Wheel', accent: 'text-[#68c0fc]' },
  { id: 2, name: 'Level 2 · Apex', mult: 2, label: '2× Upgrade', accent: 'text-[#f4b740]' },
  { id: 3, name: 'Level 3 · Grand', mult: 4, label: 'Jackpot Tier', accent: 'text-[#37ff00]' },
];

export const WheelJackpotSection: React.FC = () => {
  const { adjustDemoPoints, pushToast, user } = usePlatform();
  const [poolAmount, setPoolAmount] = useState(20125);
  const [level, setLevel] = useState(1);
  const [spinning, setSpinning] = useState(false);
  const [tickerText, setTickerText] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<string | null>(null);
  const [prizesWonCount, setPrizesWonCount] = useState(14);
  const [winnersList, setWinnersList] = useState([
    { id: 'w1', name: 'rexon', prize: 'Level 2 Upgrade (+1,500 pts)', date: 'Dec 16, 2026' },
    { id: 'w2', name: 'nina_v', prize: 'VIP Drop Bonus (+1,000 pts)', date: 'Dec 13, 2026' },
  ]);
  const [history, setHistory] = useState(INITIAL_HISTORY);

  const handleSpin = () => {
    if (spinning) return;
    setSpinning(true);
    setLastResult(null);

    const activeLevel = WHEEL_LEVELS.find((l) => l.id === level) ?? WHEEL_LEVELS[0];
    let step = 0;
    const ticker = window.setInterval(() => {
      const sample = WHEEL_OUTCOMES[step % WHEEL_OUTCOMES.length];
      setTickerText(`${sample.label} · +${(sample.pts * activeLevel.mult).toLocaleString()} pts`);
      step += 1;
    }, 95);

    const landed = WHEEL_OUTCOMES[Math.floor(Math.random() * WHEEL_OUTCOMES.length)];
    const finalPts = landed.pts * activeLevel.mult;
    window.setTimeout(() => {
      window.clearInterval(ticker);
      setSpinning(false);
      setTickerText(null);
      setLastResult(`${landed.label} (${activeLevel.label} · +${finalPts.toLocaleString()} pts)`);
      setPrizesWonCount((c) => c + 1);
      adjustDemoPoints(finalPts, `Wheel Jackpot: ${landed.label}`);
      setWinnersList((prev) => [
        {
          id: `w-${Date.now()}`,
          name: user.username,
          prize: `${landed.label} (+${finalPts.toLocaleString()} pts)`,
          date: 'Just now',
        },
        ...prev.slice(0, 5),
      ]);
      pushToast(
        'success',
        `Wheel Hit: ${landed.label}!`,
        `Awarded +${finalPts.toLocaleString()} community points on ${activeLevel.name}.`
      );
    }, 1850);
  };

  const handleBoostPool = () => {
    setPoolAmount((p) => p + 250);
    setHistory((prev) => [
      {
        id: `h-${Date.now()}`,
        label: 'Live Stream Rollover Added',
        delta: '+$250.00',
        date: 'Just now',
      },
      ...prev.slice(0, 6),
    ]);
    pushToast('info', 'Wheel Jackpot Updated', '+$250.00 added to the progressive jackpot pool.');
  };

  return (
    <section className="px-4 py-6 sm:px-6 lg:px-7">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Editorial Metadata Strip (matches schneckyirl.com/wheel-jackpot) */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em]">
          <span className="text-[#0099ff]">LIVESTREAM PRIZES</span>
          <span className="text-[#6d7d96]">NOVAWAVE / WHEEL OF FORTUNE</span>
        </div>

        {/* Full-Bleed Editorial Split Hero Card */}
        <div className="relative overflow-hidden rounded-[18px] border border-[#1a2b46] bg-[#060c1a] shadow-2xl shadow-black/60">
          <div className="grid items-stretch lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#7c8aa3]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#289dff] shadow-[0_0_8px_#289dff]" />
                JACKPOT ACTIVE
              </span>

              <h1 className="mt-4 font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-wide sm:text-[4.4rem]">
                <span className="block text-white">Wheel</span>
                <span className="block text-[#68c0fc]">jackpot.</span>
              </h1>

              <div className="mt-6">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#7c8aa3]">
                  <span>CURRENT PRIZE POOL</span>
                  <span className="rounded border border-[#29436a]/70 bg-[#0b152a] px-1.5 py-0.5 text-[9px] text-[#98a6be]">
                    USD
                  </span>
                </div>
                <p className="nw-outlined-blue mt-1.5 text-4xl leading-none sm:text-[3.1rem]">
                  ${poolAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>

              <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-[#8a96ab]">
                Three levels. One growing jackpot.
                <br />
                Watch the wheel. Be there for the next big hit.
              </p>

              {/* 3-Level Wheel Selector */}
              <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-[#1a2b46] bg-[#050a15] p-1">
                {WHEEL_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    disabled={spinning}
                    onClick={() => setLevel(lvl.id)}
                    className={`rounded-lg py-1.5 text-center transition ${
                      level === lvl.id
                        ? 'border border-[#1583fa] bg-[#0c1d3d] text-white'
                        : 'border border-transparent text-[#6d7d96] hover:text-white'
                    }`}
                  >
                    <span className="block font-mono text-[10px] font-bold">LVL {lvl.id}</span>
                    <span className={`block text-[9.5px] font-semibold ${lvl.accent}`}>
                      {lvl.label}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSpin}
                  disabled={spinning}
                  className="nw-btn-primary inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-[13px] disabled:opacity-65"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {spinning ? 'Spinning Studio Wheel...' : 'Spin the Wheel'}
                </button>
                <button
                  type="button"
                  onClick={handleBoostPool}
                  className="nw-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-3 text-xs"
                >
                  <Plus className="h-3.5 w-3.5 text-[#37ff00]" />
                  +$250 Rollover
                </button>
              </div>

              {lastResult && (
                <div className="mt-4 inline-flex w-fit items-center gap-2 rounded-lg border border-[#2e8545]/70 bg-[#37ff00]/10 px-3 py-1.5 font-mono text-xs font-bold text-[#37ff00]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Hit: {lastResult}
                </div>
              )}

              <p className="mt-6 text-[10.5px] text-[#5e6e87]">
                All livestream points &amp; pool figures are tracked live in the NovaWave Studio.
              </p>
            </div>

            {/* Right Full-Bleed Photorealistic 3D Studio Wheel Render */}
            <div className="relative min-h-[320px] overflow-hidden bg-[#040812] lg:col-span-7 lg:min-h-[450px]">
              <img
                src="./images/studio-wheel.jpg"
                alt="NovaWave Illuminated Studio Wheel of Fortune"
                className={`h-full w-full object-cover object-center transition duration-700 ${
                  spinning ? 'scale-105 brightness-125' : 'scale-100'
                }`}
              />
              {/* Seamless left vignette blending image directly into #060c1a card background */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060c1a] via-[#060c1a]/25 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060c1a] to-transparent" />

              {spinning && (
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#050a15]/40 backdrop-blur-[2px]">
                  <div className="h-24 w-24 animate-spin rounded-full border-2 border-transparent border-t-[#68c0fc] border-r-[#2077f8] shadow-[0_0_28px_rgba(32,119,248,0.6)]" />
                  {tickerText && (
                    <span className="mt-4 rounded-lg border border-[#1583fa]/70 bg-[#060c1a]/95 px-4 py-1.5 font-mono text-xs font-bold text-[#68c0fc] shadow-xl">
                      {tickerText}
                    </span>
                  )}
                </div>
              )}

              <div className="pointer-events-none absolute bottom-3 left-5 right-5 flex items-center justify-between font-mono text-[9.5px] font-semibold uppercase tracking-[0.22em] text-[#6d7d96]">
                <span>THE NOVAWAVE STUDIO</span>
                <span>WHEEL OF FORTUNE</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Column Horizontal KPI Bar */}
        <div className="nw-card grid divide-y divide-[#1a2b46] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            {
              label: 'Total added',
              value: `$${poolAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
              accent: 'text-white',
            },
            { label: 'Prizes won', value: String(prizesWonCount), accent: 'text-[#37ff00]' },
            { label: 'Winners', value: String(winnersList.length + 10), accent: 'text-[#68c0fc]' },
          ].map((kpi) => (
            <div key={kpi.label} className="p-5 text-center">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7c8aa3]">
                {kpi.label}
              </p>
              <p className={`mt-1.5 font-mono text-2xl font-extrabold ${kpi.accent}`}>
                {kpi.value}
              </p>
            </div>
          ))}
        </div>

        {/* 2-Column Bottom Cards */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="nw-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold text-white">
                <Trophy className="h-4 w-4 text-[#f4b740]" />
                Latest winners
              </h2>
              <span className="font-mono text-[10px] text-[#6d7d96]">RECENT HITS</span>
            </div>
            <div className="mt-4 space-y-2">
              {winnersList.map((w) => (
                <div
                  key={w.id}
                  className="nw-inset flex items-center justify-between px-3.5 py-2.5 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-[#68c0fc]" />
                    <div>
                      <p className="font-semibold text-white">{w.name}</p>
                      <p className="text-[11px] text-[#7c8aa3]">{w.prize}</p>
                    </div>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#6d7d96]">{w.date}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="nw-card p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-sm font-bold text-white">
                <TrendingUp className="h-4 w-4 text-[#0099ff]" />
                Prize increase history
              </h2>
              <span className="font-mono text-[10px] text-[#37ff00]">LIVE</span>
            </div>
            <div className="mt-4 space-y-3 border-l border-[#1a2b46] pl-4">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="relative flex items-center justify-between gap-3 text-xs"
                >
                  <span className="absolute -left-[21px] h-2.5 w-2.5 rounded-full border border-[#68c0fc] bg-[#2077f8]" />
                  <div>
                    <p className="font-semibold text-white">{item.label}</p>
                    <p className="text-[10.5px] text-[#6d7d96]">{item.date}</p>
                  </div>
                  <span className="font-mono font-extrabold text-[#37ff00]">{item.delta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
