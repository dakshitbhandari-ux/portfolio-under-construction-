import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Crown, ExternalLink, Maximize, Minimize, Minus, Move, Plus, Swords, X } from 'lucide-react';
import { useArena } from '../context/ArenaContext';
import { getBattleStatusMeta } from '../lib/battleStatus';
import type { BracketMatch, Competition } from '../types';
import { Avatar } from './Avatar';
import { ConfettiBurst } from './ConfettiBurst';

interface BracketViewProps {
  competition: Competition;
}

const CARD_W = 248;
const CARD_H = 102;
const COL_GAP = 76;
const BASE_ROW_H = 128;

export function BracketView({ competition }: BracketViewProps) {
  const { state, getProfile, getBattle, advanceMatch } = useArena();
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [activeRoundMobile, setActiveRoundMobile] = useState(1);
  const [selectedMatch, setSelectedMatch] = useState<BracketMatch | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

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
  const totalHeight = Math.max(400, round1Count * BASE_ROW_H + 64);
  const totalWidth = Math.max(600, rounds.length * (CARD_W + COL_GAP) + 28);

  const coords = useMemo(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    rounds.forEach((round, rIdx) => {
      const x = 14 + rIdx * (CARD_W + COL_GAP);
      const slotSpan = (totalHeight - 64) / round.matches.length;
      round.matches.forEach((m, mIdx) => {
        const y = 44 + slotSpan * mIdx + slotSpan / 2 - CARD_H / 2;
        pos[m.id] = { x, y };
      });
    });
    return pos;
  }, [rounds, totalHeight]);

  const champion = getProfile(competition.championProfileId);

  const fitToScreen = () => {
    const el = containerRef.current;
    if (!el) {
      setZoom(0.9);
      setPan({ x: 0, y: 0 });
      return;
    }
    const fitW = (el.clientWidth - 24) / totalWidth;
    const fitH = (el.clientHeight - 24) / totalHeight;
    const nextZoom = Math.max(0.45, Math.min(1.05, Math.min(fitW, fitH)));
    setZoom(Number(nextZoom.toFixed(2)));
    setPan({ x: 0, y: 0 });
  };

  const toggleFullscreen = () => {
    setIsFullscreen((v) => !v);
    window.setTimeout(fitToScreen, 100);
  };

  const handleAdvance = (match: BracketMatch, side: 'orange' | 'blue') => {
    if (match.winnerProfileId) return;
    const isFinal = !match.nextMatchId;
    advanceMatch(competition.id, match.id, side);
    setSelectedMatch(null);
    if (isFinal) {
      setShowConfetti(true);
      window.setTimeout(() => setShowConfetti(false), 2600);
    }
  };

  const statusTag = (m: BracketMatch) => {
    const linked = m.battleId ? getBattle(m.battleId) : undefined;
    if (linked) {
      const meta = getBattleStatusMeta(linked);
      return { text: meta.badgeLabel, cls: linked.status === 'active' ? 'text-[#42FF87]' : linked.status === 'scheduled' ? 'text-[#00D9FF]' : linked.status === 'draw' ? 'text-[#FFBA5A]' : linked.status === 'cancelled' ? 'text-[#FF6B78]' : 'text-[#B2B6C0]' };
    }
    if (m.winnerProfileId) return { text: 'Completed', cls: 'text-[#42FF87]' };
    if (m.status === 'active') return { text: 'Live', cls: 'text-[#00D9FF]' };
    return { text: 'Upcoming', cls: 'text-[#B2B6C0]' };
  };

  return (
    <div className={isFullscreen ? 'fixed inset-0 z-[72] bg-[#090909] p-4 sm:p-6 flex flex-col gap-4 overflow-auto' : 'flex flex-col gap-5'}>
      <ConfettiBurst active={showConfetti} />

      {/* Champion Banner */}
      {champion && (
        <div className="cf-cut bg-gradient-to-r from-[#261209] via-[#17181B] to-[#081f28] border border-[#FF8A00]/65 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Avatar profile={champion} sizeClass="w-12 h-12" />
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#FF8A00] flex items-center gap-1.5">
                <Crown className="w-4 h-4" /> Tournament Champion
              </p>
              <p className="font-display text-2xl sm:text-3xl text-[#F5F5F5]">
                {champion.displayName} <span className="text-[#00D9FF]">(@{champion.username})</span>
              </p>
            </div>
          </div>
          <Link
            to="/trophy-room"
            className="min-h-[42px] px-4 flex items-center cf-cut-btn bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.06em]"
          >
            Open Trophy Room
          </Link>
        </div>
      )}

      {/* Desktop Controls Bar */}
      <div className="hidden md:flex items-center justify-between gap-3 bg-[#111214] border border-[#282A30] px-4 py-2.5">
        <div className="flex items-center gap-2 text-sm text-[#B2B6C0]">
          <Move className="w-4 h-4 text-[#00D9FF]" />
          <span>Drag to pan · Select any match for details</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.45, +(z - 0.12).toFixed(2)))}
            className="w-9 h-9 flex items-center justify-center border border-[#3F434F] hover:border-[#FF5722] text-[#F5F5F5] cursor-pointer"
            aria-label="Zoom out bracket"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-mono-tech text-xs text-[#F5F5F5] w-14 text-center tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.3, +(z + 0.12).toFixed(2)))}
            className="w-9 h-9 flex items-center justify-center border border-[#3F434F] hover:border-[#FF5722] text-[#F5F5F5] cursor-pointer"
            aria-label="Zoom in bracket"
          >
            <Plus className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={fitToScreen}
            className="h-9 px-3 border border-[#3F434F] hover:border-[#00D9FF] font-heading text-xs font-semibold uppercase text-[#F5F5F5] cursor-pointer"
          >
            Fit to Screen
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="h-9 px-3 flex items-center gap-1.5 border border-[#3F434F] hover:border-[#00D9FF] font-heading text-xs font-semibold uppercase text-[#F5F5F5] cursor-pointer"
          >
            {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
            {isFullscreen ? 'Exit' : 'Fullscreen'}
          </button>
        </div>
      </div>

      {/* Desktop Interactive SVG Bracket Canvas */}
      <div
        ref={containerRef}
        className={`hidden md:block relative overflow-hidden bg-[#0D0E11] border border-[#282A30] cf-grid-bg ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ height: isFullscreen ? 'calc(100vh - 150px)' : Math.min(680, totalHeight + 36) }}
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
              className="absolute top-2.5 font-heading text-xs font-bold tracking-[0.12em] uppercase text-[#B2B6C0] border-b border-[#3F434F] pb-1.5"
              style={{ left: 14 + rIdx * (CARD_W + COL_GAP), width: CARD_W }}
            >
              {r.label}
            </div>
          ))}

          {/* Smooth Cubic Bezier SVG Connectors */}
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
              const cp = (x2 - x1) * 0.55;
              const hasWinner = Boolean(m.winnerProfileId);
              const stroke = hasWinner ? '#FF5722' : m.status === 'active' ? '#00D9FF' : '#323642';
              return (
                <path
                  key={`line-${m.id}`}
                  d={`M ${x1} ${y1} C ${x1 + cp} ${y1}, ${x2 - cp} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={hasWinner ? 2.6 : 1.75}
                />
              );
            })}
          </svg>

          {/* Match Cards — ZERO Truncated Labels */}
          {competition.matches.map((m) => {
            const p = coords[m.id];
            if (!p) return null;
            const orangeUser = getProfile(m.orangeProfileId);
            const blueUser = getProfile(m.blueProfileId);
            const tag = statusTag(m);
            const isSelected = selectedMatch?.id === m.id;
            const orangeWon = Boolean(m.winnerProfileId && m.winnerProfileId === m.orangeProfileId);
            const blueWon = Boolean(m.winnerProfileId && m.winnerProfileId === m.blueProfileId);
            const fullLabel = m.matchLabel || `${m.roundLabel} ${m.slotIndex + 1}`;

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMatch(m)}
                style={{ left: p.x, top: p.y, width: CARD_W, height: CARD_H }}
                className={`absolute flex flex-col justify-between bg-[#17181B] border text-left transition-all cursor-pointer cf-cut-sm ${
                  isSelected
                    ? 'border-[#F5F5F5] scale-[1.02]'
                    : m.status === 'active'
                    ? 'border-[#00D9FF] shadow-[0_0_24px_rgba(0,217,255,0.16)]'
                    : m.winnerProfileId
                    ? 'border-[#FF5722]/75'
                    : 'border-[#333742] hover:border-[#626878]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 px-2.5 py-1 bg-[#111214] border-b border-[#282A30]">
                  <span className="font-mono-tech text-[10.5px] font-medium text-[#B2B6C0] whitespace-nowrap">
                    {fullLabel}
                  </span>
                  <span className={`font-mono-tech text-[10px] font-semibold uppercase whitespace-nowrap ${tag.cls}`}>
                    {tag.text}
                  </span>
                </div>

                <div className={`flex items-center justify-between px-2.5 py-1.5 text-sm ${orangeWon ? 'bg-[#FF5722]/18 text-[#F5F5F5] font-semibold' : 'text-[#F5F5F5]/90'}`}>
                  <span className="flex items-center gap-2 min-w-0">
                    <Avatar profile={orangeUser} sizeClass="w-5 h-5" />
                    <span className="truncate">{orangeUser ? orangeUser.displayName : 'TBD'}</span>
                    {orangeWon && <Crown className="w-3.5 h-3.5 text-[#FF8A00] shrink-0" />}
                  </span>
                  <span className="font-mono-tech text-xs tabular-nums text-[#B2B6C0] ml-2">
                    {m.orangeVotes > 0 || m.blueVotes > 0 ? m.orangeVotes : '—'}
                  </span>
                </div>

                <div className={`flex items-center justify-between px-2.5 py-1.5 border-t border-[#22252D] text-sm ${blueWon ? 'bg-[#00D9FF]/18 text-[#F5F5F5] font-semibold' : 'text-[#F5F5F5]/90'}`}>
                  <span className="flex items-center gap-2 min-w-0">
                    <Avatar profile={blueUser} sizeClass="w-5 h-5" />
                    <span className="truncate">{blueUser ? blueUser.displayName : 'TBD'}</span>
                    {blueWon && <Crown className="w-3.5 h-3.5 text-[#00D9FF] shrink-0" />}
                  </span>
                  <span className="font-mono-tech text-xs tabular-nums text-[#B2B6C0] ml-2">
                    {m.orangeVotes > 0 || m.blueVotes > 0 ? m.blueVotes : '—'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Tabbed Round View */}
      <div className="md:hidden flex flex-col gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {rounds.map((r) => (
            <button
              key={r.roundIndex}
              type="button"
              onClick={() => setActiveRoundMobile(r.roundIndex)}
              className={`shrink-0 px-3.5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.06em] border cursor-pointer ${
                activeRoundMobile === r.roundIndex
                  ? 'bg-[#FF5722] text-[#090909] border-[#FF5722] font-bold'
                  : 'bg-[#17181B] text-[#B2B6C0] border-[#282A30]'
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
            const tag = statusTag(m);
            const fullLabel = m.matchLabel || `${m.roundLabel} ${m.slotIndex + 1}`;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMatch(m)}
                className="cf-cut-sm bg-[#17181B] border border-[#282A30] p-4 text-left flex flex-col gap-2.5 cursor-pointer"
              >
                <div className="flex justify-between font-mono-tech text-xs">
                  <span className="text-[#F5F5F5]">{fullLabel}</span>
                  <span className={tag.cls}>{tag.text}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#F5F5F5]">
                  <span className="flex items-center gap-2">
                    <Avatar profile={orangeUser} sizeClass="w-6 h-6" />
                    {orangeUser ? orangeUser.displayName : 'TBD'}
                  </span>
                  <span className="font-mono-tech text-[#FF8A00] tabular-nums">
                    {m.orangeVotes > 0 || m.blueVotes > 0 ? m.orangeVotes : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#F5F5F5] border-t border-[#282A30] pt-2">
                  <span className="flex items-center gap-2">
                    <Avatar profile={blueUser} sizeClass="w-6 h-6" />
                    {blueUser ? blueUser.displayName : 'TBD'}
                  </span>
                  <span className="font-mono-tech text-[#00D9FF] tabular-nums">
                    {m.orangeVotes > 0 || m.blueVotes > 0 ? m.blueVotes : '—'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Match Inspector Modal */}
      {selectedMatch && (
        <div
          className="fixed inset-0 z-[76] bg-black/78 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMatch(null)}
        >
          <div
            className="w-full max-w-[480px] cf-cut bg-[#111214] border border-[#3F434F] p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#282A30] pb-3">
              <div>
                <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#00D9FF]">
                  {selectedMatch.matchLabel || selectedMatch.roundLabel}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F5F5F5] mt-1">Match Details</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMatch(null)}
                className="p-2 text-[#B2B6C0] hover:text-[#F5F5F5] cursor-pointer"
                aria-label="Close match details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 bg-[#17181B] border-l-4 border-[#FF5722] flex flex-col gap-2">
                <p className="font-mono-tech text-xs uppercase text-[#FF8A00]">Team Orange</p>
                <div className="flex items-center gap-2">
                  <Avatar profile={getProfile(selectedMatch.orangeProfileId)} sizeClass="w-8 h-8" />
                  <p className="font-heading text-sm font-bold text-[#F5F5F5] leading-tight">
                    {getProfile(selectedMatch.orangeProfileId)?.displayName ?? 'TBD'}
                  </p>
                </div>
                <p className="font-mono-tech text-base text-[#F5F5F5] tabular-nums">
                  {selectedMatch.orangeVotes > 0 || selectedMatch.blueVotes > 0 ? `${selectedMatch.orangeVotes} votes` : 'No votes yet'}
                </p>
              </div>
              <div className="p-3.5 bg-[#17181B] border-l-4 border-[#00D9FF] flex flex-col gap-2">
                <p className="font-mono-tech text-xs uppercase text-[#00D9FF]">Team Blue</p>
                <div className="flex items-center gap-2">
                  <Avatar profile={getProfile(selectedMatch.blueProfileId)} sizeClass="w-8 h-8" />
                  <p className="font-heading text-sm font-bold text-[#F5F5F5] leading-tight">
                    {getProfile(selectedMatch.blueProfileId)?.displayName ?? 'TBD'}
                  </p>
                </div>
                <p className="font-mono-tech text-base text-[#F5F5F5] tabular-nums">
                  {selectedMatch.orangeVotes > 0 || selectedMatch.blueVotes > 0 ? `${selectedMatch.blueVotes} votes` : 'No votes yet'}
                </p>
              </div>
            </div>

            {selectedMatch.battleId && (
              <Link
                to={`/battles/${selectedMatch.battleId}`}
                onClick={() => setIsFullscreen(false)}
                className="min-h-[46px] flex items-center justify-center gap-2 cf-cut-btn bg-[#00D9FF] text-[#090909] font-heading text-sm font-bold uppercase tracking-[0.08em]"
              >
                <Swords className="w-4 h-4" />
                Open Battle Page
                <ExternalLink className="w-4 h-4" />
              </Link>
            )}

            {canManage && selectedMatch.orangeProfileId && selectedMatch.blueProfileId && !selectedMatch.winnerProfileId && (
              <div className="pt-3 border-t border-[#282A30] flex flex-col gap-2">
                <p className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#B2B6C0]">
                  Organizer Controls — Advance Winner
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdvance(selectedMatch, 'orange')}
                    className="min-h-[42px] bg-[#FF5722] hover:bg-[#FF8A00] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.08em] cursor-pointer"
                  >
                    Advance Orange
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAdvance(selectedMatch, 'blue')}
                    className="min-h-[42px] bg-[#00D9FF] hover:bg-[#6ee9ff] text-[#090909] font-heading text-xs font-bold uppercase tracking-[0.08em] cursor-pointer"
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
