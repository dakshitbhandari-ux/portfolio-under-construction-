import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import type { OriginalGameId } from '../../types';
import { CoinFlipGame, DiceGame, LimboGame, MinesGame } from './CoreOriginals';
import { BlackjackGame, KenoGame, PlinkoGame, TowerGame } from './StrategyOriginals';
import { AviatorGame, SnakeGame } from './ArcadeOriginals';

const GAME_META: { id: OriginalGameId; name: string; subtitle: string }[] = [
  { id: 'dice', name: 'Dice', subtitle: 'Adjust roll-under/over slider & test demo multipliers.' },
  { id: 'mines', name: 'Mines', subtitle: 'Reveal glowing gems on a 5×5 grid & cash out demo points.' },
  { id: 'blackjack', name: 'Blackjack', subtitle: 'Classic 21 demo card table with Hit & Stand.' },
  { id: 'plinko', name: 'Plinko', subtitle: 'Drop demo balls down the peg pyramid into multiplier buckets.' },
  { id: 'keno', name: 'Keno', subtitle: 'Select up to 8 lucky tiles on a 40-number grid.' },
  { id: 'aviator', name: 'Aviator', subtitle: 'Cash out demo points before the rising flight curve takes off.' },
  { id: 'tower', name: 'Tower', subtitle: 'Climb 6 floors picking safe tiles for higher demo multipliers.' },
  { id: 'snake', name: 'Snake', subtitle: 'Classic neon Snake arcade — collect orbs for free demo points.' },
  { id: 'limbo', name: 'Limbo', subtitle: 'Set your target multiplier and test instant demo reveals.' },
  { id: 'coinflip', name: 'Coin Flip', subtitle: 'Heads or Tails streak simulator using free demo points.' },
];

export const OriginalsRouter: React.FC<{ gameId: OriginalGameId }> = ({ gameId }) => {
  const { setViewMode } = usePlatform();
  const active = GAME_META.find((g) => g.id === gameId) ?? GAME_META[0];

  return (
    <section className="px-4 py-6 sm:px-6 lg:px-7">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Game Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#0099ff]">
              NOVAWAVE ORIGINALS
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {active.name}
            </h1>
            <p className="mt-0.5 text-xs text-[#8a96ab]">{active.subtitle}</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#1a2b46] bg-[#070e1d] px-3 py-1.5 text-[11px] font-medium text-[#8a96ab]">
            <ShieldCheck className="h-3.5 w-3.5 text-[#0099ff]" />
            Community Points Mode
          </span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {GAME_META.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setViewMode(`game:${g.id}`)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                g.id === gameId ? 'nw-btn-primary' : 'nw-btn-secondary text-[#a1abbc]'
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>

        {/* Active Game Arena */}
        {gameId === 'dice' && <DiceGame />}
        {gameId === 'mines' && <MinesGame />}
        {gameId === 'blackjack' && <BlackjackGame />}
        {gameId === 'plinko' && <PlinkoGame />}
        {gameId === 'keno' && <KenoGame />}
        {gameId === 'aviator' && <AviatorGame />}
        {gameId === 'tower' && <TowerGame />}
        {gameId === 'snake' && <SnakeGame />}
        {gameId === 'limbo' && <LimboGame />}
        {gameId === 'coinflip' && <CoinFlipGame />}
      </div>
    </section>
  );
};
