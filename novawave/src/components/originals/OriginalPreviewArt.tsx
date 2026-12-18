import React from 'react';
import type { OriginalGameId } from '../../types';

export const OriginalPreviewArt: React.FC<{ id: OriginalGameId }> = ({ id }) => {
  switch (id) {
    case 'dice':
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-3">
          <span className="font-mono text-base font-extrabold tracking-tight text-white">
            50.00
          </span>
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#0b162d]">
            <div className="absolute inset-y-0 left-0 w-1/2 bg-[#37ff00]/80" />
            <div className="absolute inset-y-0 right-0 w-1/2 bg-rose-500/75" />
          </div>
        </div>
      );

    case 'mines':
      return (
        <div className="grid grid-cols-3 gap-1.5 p-2.5">
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className={`flex h-4 w-4 items-center justify-center rounded-[4px] border ${
                i === 1 || i === 4 || i === 8
                  ? 'border-[#2e8545] bg-[#37ff00]/20'
                  : i === 6
                  ? 'border-rose-500/50 bg-rose-500/20'
                  : 'border-[#29436a]/60 bg-[#0b172e]'
              }`}
            >
              {(i === 1 || i === 4 || i === 8) && (
                <span className="h-1.5 w-1.5 rotate-45 bg-[#37ff00]" />
              )}
              {i === 6 && <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />}
            </div>
          ))}
        </div>
      );

    case 'blackjack':
      return (
        <div className="relative flex h-full w-full items-center justify-center">
          <div className="-rotate-12 -mr-2 flex h-12 w-9 flex-col items-center justify-center rounded-md border border-[#29436a] bg-[#0c1930] font-mono text-[11px] font-bold text-[#68c0fc] shadow-md">
            <span>A</span>
            <span>♠</span>
          </div>
          <div className="rotate-6 flex h-12 w-9 flex-col items-center justify-center rounded-md border border-[#1583fa]/70 bg-[#071124] font-mono text-[11px] font-bold text-rose-400 shadow-lg">
            <span className="text-white">K</span>
            <span>♥</span>
          </div>
        </div>
      );

    case 'plinko':
      return (
        <div className="flex flex-col items-center justify-center gap-1.5">
          {[2, 3, 4, 5].map((dots, r) => (
            <div key={r} className="flex gap-2">
              {Array.from({ length: dots }).map((_, c) => (
                <span
                  key={c}
                  className={`h-1.5 w-1.5 rounded-full ${
                    r === 2 && c === 2
                      ? 'bg-[#37ff00] shadow-[0_0_8px_#37ff00]'
                      : 'bg-[#68c0fc]/60'
                  }`}
                />
              ))}
            </div>
          ))}
          <div className="mt-1 flex gap-1">
            {['8×', '2×', '0.5', '2×', '8×'].map((t, i) => (
              <span
                key={i}
                className={`rounded-[3px] px-1 py-0.5 font-mono text-[7px] font-bold ${
                  i === 0 || i === 4
                    ? 'bg-[#f4b740]/20 text-[#f4b740]'
                    : 'bg-[#2077f8]/25 text-[#68c0fc]'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      );

    case 'keno':
      return (
        <div className="grid grid-cols-5 gap-1 px-3">
          {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => (
            <span
              key={n}
              className={`flex h-4 w-4 items-center justify-center rounded-[3px] font-mono text-[7.5px] font-bold ${
                n === 3 || n === 9 || n === 13
                  ? 'bg-[#37ff00]/25 text-[#37ff00]'
                  : n === 6 || n === 11
                  ? 'bg-[#2077f8]/35 text-white'
                  : 'bg-[#0b172e] text-[#6d7d96]'
              }`}
            >
              {n}
            </span>
          ))}
        </div>
      );

    case 'aviator':
      return (
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden px-3">
          <svg viewBox="0 0 120 60" className="h-14 w-full">
            <path
              d="M 8 52 Q 62 46 106 12"
              fill="none"
              stroke="#0099ff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="106" cy="12" r="3.2" fill="#68c0fc" />
          </svg>
          <span className="absolute left-3 top-2.5 font-mono text-xs font-extrabold text-white">
            3.42×
          </span>
        </div>
      );

    case 'tower':
      return (
        <div className="flex w-24 flex-col gap-1">
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className="grid grid-cols-3 gap-1">
              {[0, 1, 2].map((c) => {
                const lit = (r === 3 && c === 1) || (r === 2 && c === 2) || (r === 1 && c === 0);
                return (
                  <span
                    key={c}
                    className={`h-2.5 rounded-[3px] border ${
                      lit
                        ? 'border-[#2e8545] bg-[#37ff00]/25'
                        : 'border-[#29436a]/50 bg-[#0b172e]'
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      );

    case 'snake':
      return (
        <div className="grid grid-cols-6 gap-1">
          {Array.from({ length: 18 }).map((_, i) => {
            const isSnake = [7, 8, 9, 10, 4].includes(i);
            const isFood = i === 15;
            return (
              <span
                key={i}
                className={`h-2.5 w-2.5 rounded-[2px] ${
                  i === 4
                    ? 'bg-[#68c0fc]'
                    : isSnake
                    ? 'bg-[#2077f8]'
                    : isFood
                    ? 'bg-[#37ff00] shadow-[0_0_6px_#37ff00]'
                    : 'bg-[#0b162b]'
                }`}
              />
            );
          })}
        </div>
      );

    case 'limbo':
      return (
        <div className="flex flex-col items-center justify-center">
          <span className="font-mono text-lg font-extrabold tracking-tight text-[#37ff00]">
            14.80×
          </span>
          <div className="mt-1.5 flex items-end gap-1">
            {[6, 10, 8, 15, 22].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-t-sm bg-gradient-to-t from-[#1647a1] to-[#68c0fc]"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
      );

    case 'coinflip':
      return (
        <div className="flex items-center justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#68c0fc] bg-gradient-to-br from-[#2077f8] to-[#0a1b3d] font-display text-[11px] font-extrabold text-white shadow-md">
            H
          </div>
          <div className="-ml-3 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#f4b740] bg-gradient-to-br from-[#f4b740] to-[#5e3d06] font-display text-[11px] font-extrabold text-white shadow-md">
            T
          </div>
        </div>
      );
  }
};
