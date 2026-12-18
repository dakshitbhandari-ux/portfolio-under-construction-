import React, { useState } from 'react';
import { Bomb, Gem, Grid3X3, Spade, Sparkles, Triangle } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

/* =========================================================
   5. BLACKJACK (Demo 21 Card Table)
   ========================================================= */
interface Card {
  rank: string;
  suit: string;
  val: number;
}

const RANKS: [string, number][] = [
  ['A', 11], ['2', 2], ['3', 3], ['4', 4], ['5', 5], ['6', 6],
  ['7', 7], ['8', 8], ['9', 9], ['10', 10], ['J', 10], ['Q', 10], ['K', 10],
];
const SUITS = ['♠', '♥', '♦', '♣'];

function drawCard(): Card {
  const [rank, val] = RANKS[Math.floor(Math.random() * RANKS.length)];
  const suit = SUITS[Math.floor(Math.random() * SUITS.length)];
  return { rank, suit, val };
}

function handTotal(cards: Card[]): number {
  let sum = cards.reduce((s, c) => s + c.val, 0);
  let aces = cards.filter((c) => c.rank === 'A').length;
  while (sum > 21 && aces > 0) {
    sum -= 10;
    aces -= 1;
  }
  return sum;
}

export const BlackjackGame: React.FC = () => {
  const { user, adjustDemoPoints } = usePlatform();
  const [stake, setStake] = useState(100);
  const [player, setPlayer] = useState<Card[]>([]);
  const [dealer, setDealer] = useState<Card[]>([]);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [outcome, setOutcome] = useState<string>('');

  const deal = () => {
    if (user.points < stake) return;
    adjustDemoPoints(-stake);
    const p = [drawCard(), drawCard()];
    const d = [drawCard(), drawCard()];
    setPlayer(p);
    setDealer(d);
    if (handTotal(p) === 21) {
      adjustDemoPoints(Math.round(stake * 2.5));
      setOutcome('Blackjack! +1.5× demo bonus points.');
      setPhase('done');
    } else {
      setOutcome('');
      setPhase('playing');
    }
  };

  const hit = () => {
    if (phase !== 'playing') return;
    const next = [...player, drawCard()];
    setPlayer(next);
    if (handTotal(next) > 21) {
      setOutcome('Bust (> 21). Deal another demo hand!');
      setPhase('done');
    }
  };

  const stand = () => {
    if (phase !== 'playing') return;
    const d = [...dealer];
    while (handTotal(d) < 17) d.push(drawCard());
    setDealer(d);
    const pt = handTotal(player);
    const dt = handTotal(d);
    if (dt > 21 || pt > dt) {
      adjustDemoPoints(stake * 2);
      setOutcome(`You win ${pt} vs ${dt}! (+${stake} demo pts)`);
    } else if (pt === dt) {
      adjustDemoPoints(stake);
      setOutcome(`Push (${pt} vs ${dt}) — demo points returned.`);
    } else {
      setOutcome(`Dealer wins (${dt} vs ${pt}).`);
    }
    setPhase('done');
  };

  const renderCard = (c: Card, hidden = false, key = 0) => (
    <div
      key={key}
      className={`flex h-24 w-16 flex-col items-center justify-center rounded-xl border font-mono text-lg font-extrabold shadow-lg ${
        hidden
          ? 'border-[#1583fa] bg-gradient-to-br from-[#0c1930] to-[#1647a1] text-[#68c0fc]'
          : 'border-[#29436a] bg-[#0a1428] text-white'
      }`}
    >
      {hidden ? (
        'NW'
      ) : (
        <>
          <span>{c.rank}</span>
          <span className={c.suit === '♥' || c.suit === '♦' ? 'text-rose-400' : 'text-[#68c0fc]'}>
            {c.suit}
          </span>
        </>
      )}
    </div>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Entry</label>
          <input
            type="number"
            min={10}
            max={2500}
            disabled={phase === 'playing'}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        {phase === 'playing' ? (
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={hit} className="nw-btn-primary py-3 text-xs">Hit</button>
            <button type="button" onClick={stand} className="nw-btn-gold py-3 text-xs">Stand</button>
          </div>
        ) : (
          <button type="button" onClick={deal} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm">
            <Spade className="h-4 w-4" />
            Deal Demo Hand
          </button>
        )}
      </div>

      <div className="nw-card flex flex-col justify-between gap-6 p-6 lg:col-span-8">
        <div>
          <p className="font-mono text-[11px] uppercase text-[#8a96ab]">
            Dealer ({phase === 'playing' ? '?' : dealer.length ? handTotal(dealer) : 0})
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {dealer.length === 0 ? (
              <span className="text-xs text-[#6b7891]">Click Deal Demo Hand to start.</span>
            ) : (
              dealer.map((c, i) => renderCard(c, phase === 'playing' && i === 1, i))
            )}
          </div>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase text-[#68c0fc]">
            Your Hand ({player.length ? handTotal(player) : 0})
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {player.map((c, i) => renderCard(c, false, i))}
          </div>
        </div>

        {outcome && (
          <div className="nw-inset px-4 py-2.5 font-mono text-xs font-bold text-[#37ff00]">
            {outcome}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================
   6. PLINKO (Peg Pyramid Drop)
   ========================================================= */
const PLINKO_SLOTS = [8.5, 3.2, 1.6, 1.1, 0.5, 1.1, 1.6, 3.2, 8.5];

export const PlinkoGame: React.FC = () => {
  const { user, adjustDemoPoints } = usePlatform();
  const [stake, setStake] = useState(100);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const [balls, setBalls] = useState<{ id: number; row: number; col: number }[]>([]);
  const [recent, setRecent] = useState<number[]>([]);

  const dropBall = () => {
    if (user.points < stake || balls.length >= 6) return;
    adjustDemoPoints(-stake);
    const id = Date.now() + Math.random();
    let col = 0;
    let row = 0;
    setBalls((prev) => [...prev, { id, row: 0, col: 0 }]);
    const step = window.setInterval(() => {
      row += 1;
      col += Math.random() < 0.5 ? 0 : 1;
      if (row >= 8) {
        window.clearInterval(step);
        const slotIdx = Math.min(PLINKO_SLOTS.length - 1, col);
        const mult = PLINKO_SLOTS[slotIdx];
        setBalls((prev) => prev.filter((b) => b.id !== id));
        setActiveSlot(slotIdx);
        setRecent((prev) => [mult, ...prev.slice(0, 7)]);
        adjustDemoPoints(Math.round(stake * mult));
      } else {
        setBalls((prev) => prev.map((b) => (b.id === id ? { ...b, row, col } : b)));
      }
    }, 95);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <div className="nw-card space-y-4 p-5 lg:col-span-4">
        <div>
          <label className="block font-mono text-[10px] uppercase text-[#8a96ab]">Points Amount</label>
          <input
            type="number"
            min={10}
            max={2500}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        <button type="button" onClick={dropBall} disabled={balls.length >= 6} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm disabled:opacity-60">
          <Triangle className="h-4 w-4" />
          Drop Ball {balls.length > 0 ? `(${balls.length} active)` : ''}
        </button>
        <p className="text-[11px] text-[#7c8aa3]">Tip: Tap rapidly to drop up to 6 balls simultaneously.</p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          {recent.map((m, i) => (
            <span key={i} className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${m >= 1.5 ? 'border-[#2e8545] bg-[#37ff00]/10 text-[#37ff00]' : 'border-[#29436a] bg-[#050a16] text-[#a1abbc]'}`}>
              {m}×
            </span>
          ))}
        </div>
      </div>

      <div className="nw-card flex flex-col items-center justify-center p-6 lg:col-span-8">
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, r) => (
            <div key={r} className="flex items-center justify-center gap-5 sm:gap-7">
              {Array.from({ length: r + 2 }).map((__, c) => {
                const isBall = balls.some((b) => b.row === r && b.col === c);
                return (
                  <span
                    key={c}
                    className={`h-2.5 w-2.5 rounded-full transition duration-100 ${
                      isBall
                        ? 'scale-150 bg-[#37ff00] shadow-[0_0_14px_#37ff00]'
                        : 'bg-[#68c0fc]/55'
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-6 grid w-full max-w-md grid-cols-9 gap-1">
          {PLINKO_SLOTS.map((mult, idx) => (
            <div
              key={idx}
              className={`rounded-md border py-1.5 text-center font-mono text-[10px] font-extrabold transition ${
                activeSlot === idx
                  ? 'scale-110 border-[#37ff00] bg-[#37ff00]/20 text-[#37ff00]'
                  : mult >= 3
                  ? 'border-[#f4b740]/50 bg-[#f4b740]/15 text-[#f4b740]'
                  : 'border-[#29436a] bg-[#0c1930] text-[#68c0fc]'
              }`}
            >
              {mult}×
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   7. KENO (40-Tile Number Draw)
   ========================================================= */
export const KenoGame: React.FC = () => {
  const { user, adjustDemoPoints } = usePlatform();
  const [stake, setStake] = useState(100);
  const [picks, setPicks] = useState<number[]>([3, 12, 19, 27, 34]);
  const [drawn, setDrawn] = useState<number[]>([]);

  const togglePick = (n: number) => {
    setDrawn([]);
    setPicks((prev) =>
      prev.includes(n) ? prev.filter((x) => x !== n) : prev.length < 8 ? [...prev, n] : prev
    );
  };

  const quickPick = () => {
    setDrawn([]);
    const set = new Set<number>();
    while (set.size < 6) set.add(1 + Math.floor(Math.random() * 40));
    setPicks(Array.from(set));
  };

  const playKeno = () => {
    if (picks.length === 0 || user.points < stake) return;
    adjustDemoPoints(-stake);
    const set = new Set<number>();
    while (set.size < 10) set.add(1 + Math.floor(Math.random() * 40));
    const arr = Array.from(set);
    setDrawn(arr);
    const hits = picks.filter((p) => arr.includes(p)).length;
    const mult = hits === 0 ? 0 : hits === 1 ? 0.5 : hits === 2 ? 1.5 : hits === 3 ? 3.2 : hits * 2.5;
    if (mult > 0) adjustDemoPoints(Math.round(stake * mult));
  };

  const hitCount = picks.filter((p) => drawn.includes(p)).length;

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
        <button type="button" onClick={quickPick} className="nw-btn-secondary w-full py-2 text-xs">
          Quick Pick (6 Tiles)
        </button>
        <button type="button" onClick={playKeno} disabled={picks.length === 0} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm disabled:opacity-50">
          <Grid3X3 className="h-4 w-4" />
          Draw 10 Numbers (Demo)
        </button>
        {drawn.length > 0 && (
          <div className="nw-inset p-3 text-center font-mono text-xs font-bold text-[#37ff00]">
            Matched {hitCount} of {picks.length} picked tiles!
          </div>
        )}
      </div>

      <div className="nw-card p-5 lg:col-span-8">
        <div className="grid grid-cols-8 gap-2">
          {Array.from({ length: 40 }, (_, i) => i + 1).map((num) => {
            const picked = picks.includes(num);
            const hit = picked && drawn.includes(num);
            const missedDraw = !picked && drawn.includes(num);
            return (
              <button
                key={num}
                type="button"
                onClick={() => togglePick(num)}
                className={`aspect-square rounded-lg border font-mono text-xs font-bold transition ${
                  hit
                    ? 'border-[#37ff00] bg-[#37ff00]/25 text-[#37ff00]'
                    : picked
                    ? 'border-[#1583fa] bg-[#2077f8]/35 text-white'
                    : missedDraw
                    ? 'border-amber-400/40 bg-amber-500/15 text-amber-300'
                    : 'border-[#29436a] bg-[#050a16] text-[#a1abbc] hover:border-[#68c0fc]'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================
   8. TOWER (Climb 6 Floors, Pick Safe Gems)
   ========================================================= */
const TOWER_MULTS = [1.4, 2.0, 2.9, 4.2, 6.4, 9.8];

export const TowerGame: React.FC = () => {
  const { user, adjustDemoPoints, pushToast } = usePlatform();
  const [stake, setStake] = useState(100);
  const [active, setActive] = useState(false);
  const [floor, setFloor] = useState(0);
  const [hazards, setHazards] = useState<number[]>([]);
  const [pickedCols, setPickedCols] = useState<number[]>([]);
  const [busted, setBusted] = useState(false);

  const start = () => {
    if (user.points < stake) return;
    adjustDemoPoints(-stake);
    setHazards(Array.from({ length: 6 }, () => Math.floor(Math.random() * 3)));
    setPickedCols([]);
    setFloor(0);
    setBusted(false);
    setActive(true);
  };

  const pickTile = (rowIdx: number, colIdx: number) => {
    if (!active || rowIdx !== floor) return;
    const nextCols = [...pickedCols, colIdx];
    setPickedCols(nextCols);
    if (hazards[rowIdx] === colIdx) {
      setBusted(true);
      setActive(false);
    } else if (floor + 1 >= TOWER_MULTS.length) {
      const payout = Math.round(stake * TOWER_MULTS[TOWER_MULTS.length - 1]);
      adjustDemoPoints(payout);
      setActive(false);
      pushToast('success', 'Tower Cleared!', `Reached the summit for ${payout.toLocaleString()} demo pts!`);
    } else {
      setFloor((f) => f + 1);
    }
  };

  const cashOut = () => {
    if (!active || floor === 0) return;
    const mult = TOWER_MULTS[floor - 1];
    const payout = Math.round(stake * mult);
    adjustDemoPoints(payout);
    setActive(false);
    pushToast('success', `Tower Cashout (${mult}×)`, `Collected ${payout.toLocaleString()} demo points.`);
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
            disabled={active}
            value={stake}
            onChange={(e) => setStake(Math.max(10, Number(e.target.value) || 10))}
            className="mt-1.5 w-full rounded-lg border border-[#29436a] bg-[#050a16] px-3 py-2 font-mono text-sm text-white"
          />
        </div>
        {active ? (
          <button type="button" onClick={cashOut} disabled={floor === 0} className="nw-btn-gold w-full py-3 text-sm disabled:opacity-50">
            Cash Out ({floor > 0 ? `${TOWER_MULTS[floor - 1]}×` : 'Pick Floor 1'})
          </button>
        ) : (
          <button type="button" onClick={start} className="nw-btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm">
            <Sparkles className="h-4 w-4" />
            Climb Demo Tower
          </button>
        )}
      </div>

      <div className="nw-card flex flex-col items-center justify-center p-6 lg:col-span-8">
        <div className="w-full max-w-sm space-y-2">
          {[5, 4, 3, 2, 1, 0].map((r) => {
            const isCurrent = active && r === floor;
            const isDone = r < pickedCols.length;
            return (
              <div key={r} className="flex items-center gap-2.5">
                <span className="w-11 font-mono text-xs font-bold text-[#68c0fc]">
                  {TOWER_MULTS[r]}×
                </span>
                <div className="grid flex-1 grid-cols-3 gap-2">
                  {[0, 1, 2].map((c) => {
                    const isHazard = hazards[r] === c;
                    const wasPicked = pickedCols[r] === c;
                    const show = isDone || busted;
                    return (
                      <button
                        key={c}
                        type="button"
                        disabled={!isCurrent}
                        onClick={() => pickTile(r, c)}
                        className={`flex h-11 items-center justify-center rounded-lg border transition ${
                          show && wasPicked && isHazard
                            ? 'border-rose-500 bg-rose-500/25 text-rose-400'
                            : show && wasPicked
                            ? 'border-[#37ff00] bg-[#37ff00]/20 text-[#37ff00]'
                            : isCurrent
                            ? 'border-[#1583fa] bg-[#0c1930] hover:bg-[#1647a1]/60'
                            : 'border-[#29436a]/60 bg-[#050a16]'
                        }`}
                      >
                        {show && (isHazard ? <Bomb className="h-4 w-4 opacity-70" /> : <Gem className="h-4 w-4" />)}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
