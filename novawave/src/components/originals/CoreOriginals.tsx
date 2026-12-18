import React, { useState } from 'react';
import { Bomb, Coins, Dices, Gem, RotateCcw, TrendingUp } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

/* =========================================================
   1. DICE (schneckyirl.com/minigames/dice exact 2-col feel)
   ========================================================= */
export const DiceGame: React.FC = () => {
  const { user, adjustDemoPoints } = usePlatform();
  const [stake, setStake] = useState(100);
  const [target, setTarget] = useState(50);
  const [mode, setMode] = useState<'under' | 'over'>('under');
  const [lastRoll, setLastRoll] = useState<number | null>(50.0);
  const [lastWon, setLastWon] = useState<boolean | null>(null);
  const [history, setHistory] = useState<{ val: number; win: boolean }[]>([]);

  const winChance = mode === 'under' ? target : 100 - target;
  const multiplier = Number((99 / Math.max(1, winChance)).toFixed(4));
  const netWin = Math.round(stake * multiplier) - stake;

  const handleRoll = () => {
    const clampedStake = Math.min(Math.max(10, stake), Math.max(10, user.points));
    if (user.points < clampedStake) return;
    const roll = Number((Math.random() * 100).toFixed(2));
    const won = mode === 'under' ? roll < target : roll > target;
    setLastRoll(roll);
    setLastWon(won);
    setHistory((prev) => [{ val: roll, win: won }, ...prev.slice(0, 9)]);
    adjustDemoPoints(won ? Math.round(clampedStake * multiplier) - clampedStake : -clampedStake);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left Control Rail */}
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-mono uppercase text-[#8a96ab]">Available Balance</span>
          <span className="font-mono font-bold text-[#37ff00]">{user.points.toLocaleString()} pts</span>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Amount</label>
          <div className="mt-1.5 flex items-center gap-1.5">
            <input
              type="number"
              min={10}
              max={5000}
              value={stake}
              onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
              className="w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white focus:border-[#1583fa] focus:outline-none"
            />
            <button type="button" onClick={() => setStake((s) => Math.max(10, Math.floor(s / 2)))} className="nw-btn-secondary px-2.5 py-2 font-mono text-xs">½</button>
            <button type="button" onClick={() => setStake((s) => Math.min(5000, s * 2))} className="nw-btn-secondary px-2.5 py-2 font-mono text-xs">2×</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#29436a] bg-[#050a16] p-1">
          <button
            type="button"
            onClick={() => setMode('under')}
            className={`rounded-md py-1.5 text-xs font-bold transition ${mode === 'under' ? 'nw-btn-primary' : 'text-[#8a96ab]'}`}
          >
            Roll Under
          </button>
          <button
            type="button"
            onClick={() => setMode('over')}
            className={`rounded-md py-1.5 text-xs font-bold transition ${mode === 'over' ? 'nw-btn-primary' : 'text-[#8a96ab]'}`}
          >
            Roll Over
          </button>
        </div>

        <div className="nw-inset space-y-1.5 p-3 text-xs">
          <div className="flex justify-between">
            <span className="text-[#8a96ab]">Potential Demo Gain</span>
            <span className="font-mono font-bold text-[#37ff00]">+{netWin.toLocaleString()} pts</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#8a96ab]">Multiplier</span>
            <span className="font-mono font-bold text-white">{multiplier.toFixed(2)}×</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRoll}
          className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm"
        >
          <Dices className="h-4 w-4" />
          Roll Dice
        </button>
      </div>

      {/* Right Visual Arena */}
      <div className="nw-card flex flex-col justify-between p-6 lg:col-span-8">
        <div className="py-6 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8a96ab]">
            ROLLED RESULT
          </p>
          <p
            className={`mt-2 font-mono text-6xl font-extrabold tracking-tight sm:text-7xl ${
              lastWon === null ? 'text-white' : lastWon ? 'text-[#37ff00]' : 'text-rose-400'
            }`}
          >
            {(lastRoll ?? 50).toFixed(2)}
          </p>
        </div>

        {/* Green/Coral Split Track + Floating Landed-Result Marker Pill */}
        <div className="my-4 pt-6">
          <div className="relative">
            {lastRoll !== null && (
              <div
                className="pointer-events-none absolute -top-8 -translate-x-1/2 transition-all duration-300 ease-out"
                style={{ left: `${Math.min(96, Math.max(4, lastRoll))}%` }}
              >
                <span
                  className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[11px] font-extrabold shadow-lg ${
                    lastWon === null
                      ? 'border-[#29436a] bg-[#0b152a] text-white'
                      : lastWon
                      ? 'border-[#37ff00] bg-[#091c12] text-[#37ff00]'
                      : 'border-rose-500 bg-[#220a14] text-rose-300'
                  }`}
                >
                  {lastRoll.toFixed(2)}
                </span>
              </div>
            )}
            <div className="relative h-3.5 w-full overflow-hidden rounded-full border border-[#29436a] bg-[#050a16]">
              <div
                className={`absolute inset-y-0 left-0 ${mode === 'under' ? 'bg-[#37ff00]/80' : 'bg-rose-500/75'}`}
                style={{ width: `${target}%` }}
              />
              <div
                className={`absolute inset-y-0 right-0 ${mode === 'under' ? 'bg-rose-500/75' : 'bg-[#37ff00]/80'}`}
                style={{ width: `${100 - target}%` }}
              />
            </div>
          </div>
          <input
            type="range"
            min={5}
            max={95}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            aria-label="Target roll value"
            className="mt-3 w-full accent-[#2077f8]"
          />
          <div className="mt-1 flex justify-between font-mono text-[10px] text-[#8a96ab]">
            <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
          </div>
        </div>

        {/* 3 Dark Stat Boxes */}
        <div className="grid grid-cols-3 gap-3">
          <div className="nw-inset p-3">
            <p className="font-mono text-[10px] uppercase text-[#8a96ab]">Multiplier</p>
            <p className="mt-1 font-mono text-sm font-bold text-white">{multiplier.toFixed(2)}×</p>
          </div>
          <div className="nw-inset p-3">
            <p className="font-mono text-[10px] uppercase text-[#8a96ab]">
              Roll {mode === 'under' ? 'Under' : 'Over'}
            </p>
            <p className="mt-1 font-mono text-sm font-bold text-[#68c0fc]">{target.toFixed(2)}</p>
          </div>
          <div className="nw-inset p-3">
            <p className="font-mono text-[10px] uppercase text-[#8a96ab]">Win Chance</p>
            <p className="mt-1 font-mono text-sm font-bold text-white">{winChance.toFixed(0)}%</p>
          </div>
        </div>

        {/* Recent Results */}
        <div className="mt-5 border-t border-[#29436a]/60 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#8a96ab]">
            Your Recent Results
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {history.length === 0 ? (
              <span className="text-xs text-[#6b7891]">Roll the dice to record demo results.</span>
            ) : (
              history.map((h, i) => (
                <span
                  key={i}
                  className={`rounded-md border px-2 py-1 font-mono text-[11px] font-bold ${
                    h.win
                      ? 'border-[#2e8545] bg-[#37ff00]/10 text-[#37ff00]'
                      : 'border-rose-500/35 bg-rose-500/10 text-rose-300'
                  }`}
                >
                  {h.val.toFixed(2)}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   2. MINES (5×5 Interactive Grid)
   ========================================================= */
export const MinesGame: React.FC = () => {
  const { user, adjustDemoPoints, pushToast } = usePlatform();
  const [stake, setStake] = useState(100);
  const [mineCount, setMineCount] = useState(4);
  const [active, setActive] = useState(false);
  const [mines, setMines] = useState<number[]>([]);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [busted, setBusted] = useState(false);

  const safeHits = revealed.filter((i) => !mines.includes(i)).length;
  const currentMult = Number((1 + safeHits * (0.18 + mineCount * 0.06)).toFixed(2));

  const startRound = () => {
    if (user.points < stake) return;
    adjustDemoPoints(-stake);
    const chosen = new Set<number>();
    while (chosen.size < mineCount) chosen.add(Math.floor(Math.random() * 25));
    setMines(Array.from(chosen));
    setRevealed([]);
    setBusted(false);
    setActive(true);
  };

  const revealTile = (idx: number) => {
    if (!active || revealed.includes(idx)) return;
    const next = [...revealed, idx];
    setRevealed(next);
    if (mines.includes(idx)) {
      setBusted(true);
      setActive(false);
    }
  };

  const cashOut = () => {
    if (!active || safeHits === 0) return;
    const payout = Math.round(stake * currentMult);
    adjustDemoPoints(payout);
    setActive(false);
    pushToast('success', `Mines Cashout: ${currentMult}×`, `Collected ${payout.toLocaleString()} demo points!`);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div className="flex justify-between text-xs">
          <span className="text-[#8a96ab]">Demo Balance</span>
          <span className="font-mono font-bold text-[#37ff00]">{user.points.toLocaleString()} pts</span>
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Entry</label>
          <input
            type="number"
            min={10}
            max={2500}
            disabled={active}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>

        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">
            Mines ({mineCount})
          </label>
          <div className="mt-1.5 grid grid-cols-4 gap-1.5">
            {[1, 3, 5, 10].map((preset) => (
              <button
                key={preset}
                type="button"
                disabled={active}
                onClick={() => setMineCount(preset)}
                className={`rounded-md border py-1 font-mono text-xs font-bold transition ${
                  mineCount === preset
                    ? 'border-[#1583fa] bg-[#0c1d3d] text-[#68c0fc]'
                    : 'border-[#1a2b46] bg-[#050a15] text-[#8a96ab] hover:text-white'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <input
            type="range"
            min={1}
            max={12}
            disabled={active}
            value={mineCount}
            onChange={(e) => setMineCount(Number(e.target.value))}
            className="mt-2 w-full accent-[#2077f8]"
          />
        </div>

        <div className="nw-inset p-3 text-xs">
          <div className="flex justify-between">
            <span className="text-[#8a96ab]">Current Multiplier</span>
            <span className="font-mono font-bold text-[#68c0fc]">{currentMult}×</span>
          </div>
          <div className="mt-1 flex justify-between">
            <span className="text-[#8a96ab]">Cashout Value</span>
            <span className="font-mono font-bold text-[#37ff00]">
              {Math.round(stake * currentMult).toLocaleString()} pts
            </span>
          </div>
        </div>

        {active ? (
          <button
            type="button"
            onClick={cashOut}
            disabled={safeHits === 0}
            className="nw-btn-gold w-full py-3 text-sm disabled:opacity-50"
          >
            Cash Out ({Math.round(stake * currentMult)} pts)
          </button>
        ) : (
          <button type="button" onClick={startRound} className="nw-btn-primary w-full py-3 text-sm">
            Start Demo Round
          </button>
        )}
      </div>

      <div className="nw-card flex flex-col items-center justify-center p-6 lg:col-span-8">
        <div className="grid w-full max-w-[360px] grid-cols-5 gap-2.5">
          {Array.from({ length: 25 }).map((_, idx) => {
            const isRev = revealed.includes(idx) || busted;
            const isMine = mines.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => revealTile(idx)}
                disabled={!active || revealed.includes(idx)}
                className={`flex aspect-square items-center justify-center rounded-xl border transition ${
                  isRev
                    ? isMine
                      ? 'border-rose-500/60 bg-rose-500/20 text-rose-400'
                      : 'border-[#2e8545] bg-[#37ff00]/15 text-[#37ff00]'
                    : 'border-[#29436a] bg-[#0c1930] hover:border-[#1583fa] hover:bg-[#13284d]'
                }`}
              >
                {isRev ? (
                  isMine ? <Bomb className="h-5 w-5" /> : <Gem className="h-5 w-5" />
                ) : (
                  <span className="h-2 w-2 rounded-full bg-[#29436a]" />
                )}
              </button>
            );
          })}
        </div>
        {busted && (
          <p className="mt-4 font-mono text-xs font-bold text-rose-400">
            Hit a mine! Click Start Demo Round to try again.
          </p>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   3. LIMBO (Target Multiplier Reveal)
   ========================================================= */
export const LimboGame: React.FC = () => {
  const { user, adjustDemoPoints } = usePlatform();
  const [stake, setStake] = useState(100);
  const [targetMult, setTargetMult] = useState(2.0);
  const [result, setResult] = useState<number>(2.48);
  const [won, setWon] = useState<boolean | null>(null);
  const [recent, setRecent] = useState<{ val: number; win: boolean }[]>([]);

  const handlePlay = () => {
    if (user.points < stake) return;
    // Generate realistic Pareto-style multiplier curve
    const raw = 0.98 / Math.max(0.01, Math.random());
    const rolled = Number(Math.min(100, Math.max(1.0, raw)).toFixed(2));
    const isWin = rolled >= targetMult;
    setResult(rolled);
    setWon(isWin);
    setRecent((prev) => [{ val: rolled, win: isWin }, ...prev.slice(0, 8)]);
    adjustDemoPoints(isWin ? Math.round(stake * targetMult) - stake : -stake);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Entry</label>
          <input
            type="number"
            min={10}
            max={2500}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Target Multiplier</label>
          <input
            type="number"
            step={0.1}
            min={1.1}
            max={50}
            value={targetMult}
            onChange={(e) => setTargetMult(Math.max(1.1, Number(e.target.value) || 1.5))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        <div className="nw-inset p-3 text-xs">
          <div className="flex justify-between">
            <span className="text-[#8a96ab]">Win Chance</span>
            <span className="font-mono font-bold text-[#68c0fc]">{Math.min(95, (98 / targetMult)).toFixed(1)}%</span>
          </div>
        </div>
        <button type="button" onClick={handlePlay} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm">
          <TrendingUp className="h-4 w-4" />
          Launch Limbo (Demo)
        </button>
      </div>

      <div className="nw-card flex flex-col items-center justify-between p-8 lg:col-span-8">
        <div className="my-auto py-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a96ab]">
            RESULT MULTIPLIER
          </p>
          <p className={`mt-2 font-mono text-6xl font-extrabold sm:text-7xl ${won === null ? 'text-white' : won ? 'text-[#37ff00]' : 'text-rose-400'}`}>
            {result.toFixed(2)}×
          </p>
        </div>

        <div className="flex w-full flex-wrap justify-center gap-2 border-t border-[#29436a]/60 pt-4">
          {recent.map((r, i) => (
            <span
              key={i}
              className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold ${
                r.win ? 'border-[#2e8545] bg-[#37ff00]/10 text-[#37ff00]' : 'border-rose-500/35 bg-rose-500/10 text-rose-300'
              }`}
            >
              {r.val.toFixed(2)}×
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   4. COIN FLIP (Heads / Tails Streak Simulator)
   ========================================================= */
export const CoinFlipGame: React.FC = () => {
  const { user, adjustDemoPoints } = usePlatform();
  const [stake, setStake] = useState(100);
  const [pick, setPick] = useState<'heads' | 'tails'>('heads');
  const [flipping, setFlipping] = useState(false);
  const [face, setFace] = useState<'heads' | 'tails'>('heads');
  const [streak, setStreak] = useState(0);
  const [lastWin, setLastWin] = useState<boolean | null>(null);

  const flip = () => {
    if (flipping || user.points < stake) return;
    setFlipping(true);
    window.setTimeout(() => {
      const outcome: 'heads' | 'tails' = Math.random() < 0.5 ? 'heads' : 'tails';
      const win = outcome === pick;
      setFace(outcome);
      setLastWin(win);
      setStreak((s) => (win ? s + 1 : 0));
      adjustDemoPoints(win ? Math.round(stake * 0.96) : -stake);
      setFlipping(false);
    }, 550);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Entry</label>
          <input
            type="number"
            min={10}
            max={2500}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {(['heads', 'tails'] as const).map((side) => (
            <button
              key={side}
              type="button"
              onClick={() => setPick(side)}
              className={`rounded-lg py-2.5 text-xs font-bold uppercase transition ${
                pick === side ? 'nw-btn-primary' : 'nw-btn-secondary'
              }`}
            >
              {side}
            </button>
          ))}
        </div>
        <div className="nw-inset flex items-center justify-between p-3 text-xs">
          <span className="text-[#8a96ab]">Win Streak</span>
          <span className="font-mono font-bold text-[#f4b740]">{streak}×</span>
        </div>
        <button type="button" onClick={flip} disabled={flipping} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm">
          {flipping ? <RotateCcw className="h-4 w-4 animate-spin" /> : <Coins className="h-4 w-4" />}
          {flipping ? 'Flipping...' : 'Flip Demo Coin (1.96×)'}
        </button>
      </div>

      <div className="nw-card flex flex-col items-center justify-center p-8 lg:col-span-8">
        <div
          className={`flex h-36 w-36 items-center justify-center rounded-full border-4 font-display text-2xl font-extrabold uppercase tracking-wider shadow-2xl transition duration-500 ${
            flipping ? 'scale-90 rotate-180' : ''
          } ${
            face === 'heads'
              ? 'border-[#68c0fc] bg-gradient-to-br from-[#2077f8] to-[#0a1b3d] text-white shadow-blue-600/40'
              : 'border-[#f4b740] bg-gradient-to-br from-[#f4b740] to-[#5c3d08] text-white shadow-amber-600/35'
          }`}
        >
          {face}
        </div>
        {lastWin !== null && (
          <p className={`mt-5 font-mono text-sm font-bold ${lastWin ? 'text-[#37ff00]' : 'text-rose-400'}`}>
            {lastWin ? `Landed ${face.toUpperCase()} — You won +${Math.round(stake * 0.96)} demo pts!` : `Landed ${face.toUpperCase()} — Try again!`}
          </p>
        )}
      </div>
    </div>
  );
};
