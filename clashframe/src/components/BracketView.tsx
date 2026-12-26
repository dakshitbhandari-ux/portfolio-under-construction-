import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, ExternalLink, Maximize, Move, Minus, Plus, Swords, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import type { BracketMatch, Competition } from '../types';
import { ConfettiBurst } from './ConfettiBurst';

interface BracketViewProps {
  competition: Competition;
}

const CARD_W = 224;
const CARD_H = 88;
const COL_GAP = 72;
const BASE_ROW_H = 112;

export function BracketView({ competition }: BracketViewProps) {
  const { state, getProfile, advanceMatch } = useArena();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [activeRoundMobile, setActiveRoundMobile] = useState(1);
  const [selectedMatch, setSelectedMatch] = useState<BracketMatch | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const canManage = state.role === 'creator' || state.role === 'moderator' || state.role === 'admin';

  const rounds = useMemo(() => {
    const map = new Map<number, BracketMatch[]>();
    competition.matches.forEach((m) => {
      const list = map.get(m.roundIndex) ?? [];
      list.push(m);
      map.set(m.roundIndex, list);
    });
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([roundIndex, matches]) => ({
        roundIndex,
        label: matches[0]?.roundLabel ?? `Round ${roundIndex}`,
        matches: matches.sort((a, b) => a.slotIndex - b.slotIndex),
      }));
  }, [competition.matches]);

  const round1Count = rounds[0]?.matches.length ?? 4;
  const totalHeight = Math.max(360, round1Count * BASE_ROW_H + 56);
  const totalWidth = Math.max(540, rounds.length * (CARD_W + COL_GAP) + 24);

  // Compute deterministic X/Y coordinates for SVG connectors & cards
  const coords = useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    rounds.forEach((round, rIdx) => {
      const x = 12 + rIdx * (CARD_W + COL_GAP);
      const slotSpan = (totalHeight - 56) / round.matches.length;
      round.matches.forEach((m, mIdx) => {
        const y = 36 + slotSpan * mIdx + slotSpan / 2 - CARD_H / 2;
        pos[m.id] = { x, y };
      });
    });
    return pos;
  }, [rounds, totalHeight]);

  const champion = getProfile(competition.championProfileId);

  const handleAdvance = (match: BracketMatch, side: 'orange' | 'blue') => {
    const isFinal = !match.nextMatchId;
    advanceMatch(competition.id, match.id, side);
    setSelectedMatch(null);
    if (isFinal) {
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 2600);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <ConfettiBurst active={showConfetti} />

      {/* Champion Banner */}
      {champion && (
        <div className="cf-cut bg-gradient-to-r from-[#261209] via-[#17181B] to-[#081f28] border border-[#FF8A00]/60 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 cf-cut-sm bg-[#FF5722]/20 border border-[#FF8A00] flex items-center justify-center">
              <Crown className="w-5 h-5 text-[#FF8A00]" />
            </span>
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF8A00]">
                Tournament Champion Crowned
              </p>
              <p className="font-display text-2xl text-[#F5F5F5]">
                {champion.displayName} <span className="text-[#00D9FF]">(@{champion.username})</span>
              </p>
            </div>
          </div>
          <Link
            to="/trophy-room"
            className="px-4 py-2.5 cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em]"
          >
            Inspect Trophy Room
          </Link>
        </div>
      )}

      {/* Desktop Pan/Zoom Toolbar */}
      <div className="hidden md:flex items-center justify-between gap-3 bg-[#111214] border border-[#282A30] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#94979E]">
          <Move className="w-3.5 h-3.5 text-[#00D9FF]" />
          <span>Drag canvas to pan · Click any match to inspect or advance</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.15).toFixed(2)))}
            className="w-8 h-8 flex items-center justify-center border border-[#282A30] hover:border-[#FF5722] text-[#F5F5F5] cursor-pointer"
            aria-label="Zoom out bracket"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono-tech text-[11px] text-[#F5F5F5] w-12 text-center tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.35, +(z + 0.15).toFixed(2)))}
            className="w-8 h-8 flex items-center justify-center border border-[#282A30] hover:border-[#FF5722] text-[#F5F5F5] cursor-pointer"
            aria-label="Zoom in bracket"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
            }}
            className="h-8 px-2.5 flex items-center gap-1.5 border border-[#282A30] hover:border-[#00D9FF] font-mono-tech text-[10px] uppercase text-[#94979E] hover:text-[#F5F5F5] cursor-pointer"
          >
            <Maximize className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Desktop Interactive SVG Bracket Canvas */}
      <div
        className={`hidden md:block relative overflow-hidden bg-[#0D0E11] border border-[#282A30] cf-grid-bg ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ height: Math.min(640, totalHeight + 36) }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          setDragging(true);
          setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }}
        onPointerMove={(e) => {
          if (!dragging) return;
          setPan({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
        }}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        <div
          className="relative origin-top-left transition-transform duration-75"
          style={{
            width: totalWidth,
            height: totalHeight,
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          }}
        >
          {/* Round Headers */}
          {rounds.map((r, rIdx) => (
            <div
              key={r.roundIndex}
              className="absolute top-2 font-mono-tech text-[10.5px] tracking-[0.18em] uppercase text-[#94979E] border-b border-[#282A30] pb-1"
              style={{ left: 12 + rIdx * (CARD_W + COL_GAP), width: CARD_W }}
            >
              {r.label}
            </div>
          ))}

          {/* SVG Connection Paths */}
          <svg
            width={totalWidth}
            height={totalHeight}
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {competition.matches.map((m) => {
              if (!m.nextMatchId) return null;
              const from = coords[m.id];
              const to = coords[m.nextMatchId];
              if (!from || !to) return null;
              const x1 = from.x + CARD_W;
              const y1 = from.y + CARD_H / 2;
              const x2 = to.x;
              const y2 = to.y + CARD_H / 2;
              const midX = (x1 + x2) / 2;
              const hasWinner = Boolean(m.winnerProfileId);
              const stroke = hasWinner ? '#FF5722' : m.status === 'active' ? '#00D9FF' : '#2E3139';
              return (
                <path
                  key={`line-${m.id}`}
                  d={`M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={hasWinner ? 2.4 : 1.5}
                  strokeDasharray={m.status === 'active' && !hasWinner ? '6 4' : undefined}
                />
              );
            })}
          </svg>

          {/* Match Cards */}
          {competition.matches.map((m) => {
            const p = coords[m.id];
            if (!p) return null;
            const orangeUser = getProfile(m.orangeProfileId);
            const blueUser = getProfile(m.blueProfileId);
            const isActive = m.status === 'active';
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMatch(m)}
                style={{ left: p.x, top: p.y, width: CARD_W, height: CARD_H }}
                className={`absolute flex flex-col justify-between bg-[#17181B] border text-left transition-colors cursor-pointer cf-cut-sm ${
                  isActive
                    ? 'border-[#00D9FF] shadow-[0_0_24px_rgba(0,217,255,0.16)]'
                    : m.winnerProfileId
                    ? 'border-[#FF5722]/70'
                    : 'border-[#282A30] hover:border-[#525663]'
                }`}
              >
                <div className="flex items-center justify-between px-2.5 py-1 bg-[#111214] border-b border-[#282A30]">
                  <span className="font-mono-tech text-[9px] uppercase tracking-[0.14em] text-[#94979E]">
                    {m.roundLabel.slice(0, 12)} #{m.slotIndex + 1}
                  </span>
                  {isActive && (
                    <span className="font-mono-tech text-[9px] uppercase text-[#00D9FF] flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00D9FF]" /> Live
                    </span>
                  )}
                  {m.winnerProfileId && !isActive && (
                    <span className="font-mono-tech text-[9px] uppercase text-[#42FF87]">Final</span>
                  )}
                </div>

                <div className={`flex items-center justify-between px-2.5 py-1.5 text-xs ${m.winnerProfileId && m.winnerProfileId === m.orangeProfileId ? 'bg-[#FF5722]/15 text-[#F5F5F5] font-semibold' : 'text-[#F5F5F5]/85'}`}>
                  <span className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 bg-[#FF5722] shrink-0" />
                    <span className="truncate">{orangeUser ? `@${orangeUser.username}` : 'TBD'}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] tabular-nums text-[#94979E] ml-2">
                    {m.orangeVotes}
                  </span>
                </div>

                <div className={`flex items-center justify-between px-2.5 py-1.5 border-t border-[#22242A] text-xs ${m.winnerProfileId && m.winnerProfileId === m.blueProfileId ? 'bg-[#00D9FF]/15 text-[#F5F5F5] font-semibold' : 'text-[#F5F5F5]/85'}`}>
                  <span className="flex items-center gap-2 truncate">
                    <span className="w-2 h-2 bg-[#00D9FF] shrink-0" />
                    <span className="truncate">{blueUser ? `@${blueUser.username}` : 'TBD'}</span>
                  </span>
                  <span className="font-mono-tech text-[10px] tabular-nums text-[#94979E] ml-2">
                    {m.blueVotes}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Swipeable / Tabbed Round View */}
      <div className="md:hidden flex flex-col gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {rounds.map((r) => (
            <button
              key={r.roundIndex}
              type="button"
              onClick={() => setActiveRoundMobile(r.roundIndex)}
              className={`shrink-0 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] border cursor-pointer ${
                activeRoundMobile === r.roundIndex
                  ? 'bg-[#FF5722] text-[#090909] border-[#FF5722] font-bold'
                  : 'bg-[#17181B] text-[#94979E] border-[#282A30]'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          {(rounds.find((r) => r.roundIndex === activeRoundMobile)?.matches ?? []).map((m) => {
            const orangeUser = getProfile(m.orangeProfileId);
            const blueUser = getProfile(m.blueProfileId);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMatch(m)}
                className="cf-cut-sm bg-[#17181B] border border-[#282A30] p-3.5 text-left flex flex-col gap-2 cursor-pointer"
              >
                <div className="flex justify-between font-mono-tech text-[10px] uppercase text-[#94979E]">
                  <span>{m.roundLabel} #{m.slotIndex + 1}</span>
                  <span className={m.status === 'active' ? 'text-[#00D9FF]' : 'text-[#94979E]'}>{m.status}</span>
                </div>
                <div className="flex justify-between text-sm text-[#F5F5F5]">
                  <span>{orangeUser ? `@${orangeUser.username}` : 'TBD'}</span>
                  <span className="font-mono-tech text-[#FF8A00] tabular-nums">{m.orangeVotes}</span>
                </div>
                <div className="flex justify-between text-sm text-[#F5F5F5] border-t border-[#282A30] pt-2">
                  <span>{blueUser ? `@${blueUser.username}` : 'TBD'}</span>
                  <span className="font-mono-tech text-[#00D9FF] tabular-nums">{m.blueVotes}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Match Preview & Advance Modal */}
      {selectedMatch && (
        <div
          className="fixed inset-0 z-[75] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMatch(null)}
        >
          <div
            className="w-full max-w-[460px] cf-cut bg-[#111214] border border-[#393C46] p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#282A30] pb-3">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#00D9FF]">
                  {selectedMatch.roundLabel} · Match #{selectedMatch.slotIndex + 1}
                </p>
                <h3 className="font-display text-2xl text-[#F5F5F5] mt-1">Match Inspector</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                className="p-1.5 text-[#94979E] hover:text-[#F5F5F5] cursor-pointer"
                aria-label="Close match inspector"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[#17181B] border-l-4 border-[#FF5722]">
                <p className="font-mono-tech text-[9.5px] uppercase text-[#FF8A00]">Orange Seed</p>
                <p className="font-heading text-sm font-bold text-[#F5F5F5] mt-1">
                  {getProfile(selectedMatch.orangeProfileId)?.displayName ?? 'TBD'}
                </p>
                <p className="font-mono-tech text-lg text-[#F5F5F5] tabular-nums mt-1">
                  {selectedMatch.orangeVotes} votes
                </p>
              </div>
              <div className="p-3 bg-[#17181B] border-l-4 border-[#00D9FF]">
                <p className="font-mono-tech text-[9.5px] uppercase text-[#00D9FF]">Blue Seed</p>
                <p className="font-heading text-sm font-bold text-[#F5F5F5] mt-1">
                  {getProfile(selectedMatch.blueProfileId)?.displayName ?? 'TBD'}
                </p>
                <p className="font-mono-tech text-lg text-[#F5F5F5] tabular-nums mt-1">
                  {selectedMatch.blueVotes} votes
                </p>
              </div>
            </div>

            {selectedMatch.battleId && (
              <Link
                to={`/battles/${selectedMatch.battleId}`}
                className="min-h-[44px] flex items-center justify-center gap-2 cf-cut-btn bg-[#00D9FF] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.12em]"
              >
                <Swords className="w-4 h-4" />
                Open Live Battle Arena
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
            )}

            {canManage && selectedMatch.orangeProfileId && selectedMatch.blueProfileId && !selectedMatch.winnerProfileId && (
              <div className="pt-3 border-t border-[#282A30] flex flex-col gap-2">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#94979E]">
                  Creator Controls — Advance Winner
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleAdvance(selectedMatch, 'orange')}
                    className="min-h-[40px] bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-[11px] font-bold uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Advance Orange
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAdvance(selectedMatch, 'blue')}
                    className="min-h-[40px] bg-[#00D9FF] hover:bg-[#6ee9ff] text-[#090909] font-heading text-[11px] font-bold uppercase tracking-[0.1em] cursor-pointer"
                  >
                    Advance Blue
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
