import type { BattleSide, BracketMatch } from '../types';

export function getRoundLabel(totalRounds: number, roundIndex: number): string {
  const remaining = totalRounds - roundIndex;
  if (remaining === 0) return 'Grand Final';
  if (remaining === 1) return 'Semi-Finals';
  if (remaining === 2) return 'Quarter-Finals';
  if (remaining === 3) return 'Round of 16';
  return 'Round of 32';
}

export function getMatchLabel(totalRounds: number, roundIndex: number, slotIndex: number): string {
  const remaining = totalRounds - roundIndex;
  const num = slotIndex + 1;
  if (remaining === 0) return 'Grand Final';
  if (remaining === 1) return `Semi-Final ${num}`;
  if (remaining === 2) return `Quarter-Final ${num}`;
  if (remaining === 3) return `Round of 16 · Match ${num}`;
  return `Round of 32 · Match ${num}`;
}

/**
 * Pure single-elimination bracket generator supporting 4, 8, 16, or 32 participants.
 * Links every match deterministically to its parent `nextMatchId` and `nextMatchSlot`.
 */
export function generateSingleEliminationBracket(
  competitionId: string,
  size: 4 | 8 | 16 | 32,
  participantIds: string[],
  clipLookupByOwner: Record<string, string | undefined>
): BracketMatch[] {
  const totalRounds = Math.log2(size);
  const matchesByRound: BracketMatch[][] = [];

  for (let r = 1; r <= totalRounds; r++) {
    const matchCount = size / Math.pow(2, r);
    const label = getRoundLabel(totalRounds, r);
    const roundMatches: BracketMatch[] = [];

    for (let s = 0; s < matchCount; s++) {
      roundMatches.push({
        id: `${competitionId}-r${r}-m${s + 1}`,
        roundIndex: r,
        roundLabel: label,
        matchLabel: getMatchLabel(totalRounds, r, s),
        slotIndex: s,
        orangeProfileId: null,
        blueProfileId: null,
        orangeClipId: null,
        blueClipId: null,
        orangeVotes: 0,
        blueVotes: 0,
        winnerProfileId: null,
        nextMatchId: null,
        nextMatchSlot: null,
        status: 'scheduled',
      });
    }
    matchesByRound.push(roundMatches);
  }

  for (let r = 0; r < totalRounds - 1; r++) {
    const cur = matchesByRound[r];
    const nxt = matchesByRound[r + 1];
    cur.forEach((match, idx) => {
      const parent = nxt[Math.floor(idx / 2)];
      match.nextMatchId = parent.id;
      match.nextMatchSlot = idx % 2 === 0 ? 'orange' : 'blue';
    });
  }

  const round1 = matchesByRound[0];
  round1.forEach((match, idx) => {
    const oId = participantIds[idx * 2] ?? null;
    const bId = participantIds[idx * 2 + 1] ?? null;
    match.orangeProfileId = oId;
    match.blueProfileId = bId;
    match.orangeClipId = oId ? clipLookupByOwner[oId] ?? null : null;
    match.blueClipId = bId ? clipLookupByOwner[bId] ?? null : null;
    match.status = idx === 0 && oId && bId ? 'active' : 'scheduled';
  });

  return matchesByRound.flat();
}

export function advanceBracketWinner(
  matches: BracketMatch[],
  matchId: string,
  winnerSide: BattleSide
): { matches: BracketMatch[]; winnerProfileId: string | null; isChampion: boolean; alreadyAdvanced: boolean } {
  const next = matches.map((m) => ({ ...m }));
  const target = next.find((m) => m.id === matchId);
  if (!target) {
    return { matches, winnerProfileId: null, isChampion: false, alreadyAdvanced: false };
  }
  // Prevent accidental double advancement
  if (target.winnerProfileId) {
    return { matches, winnerProfileId: target.winnerProfileId, isChampion: !target.nextMatchId, alreadyAdvanced: true };
  }

  const winnerProfileId =
    winnerSide === 'orange' ? target.orangeProfileId : target.blueProfileId;
  const winnerClipId =
    winnerSide === 'orange' ? target.orangeClipId : target.blueClipId;

  target.winnerProfileId = winnerProfileId;
  target.status = 'completed';

  if (target.nextMatchId && target.nextMatchSlot && winnerProfileId) {
    const parent = next.find((m) => m.id === target.nextMatchId);
    if (parent) {
      if (target.nextMatchSlot === 'orange') {
        parent.orangeProfileId = winnerProfileId;
        parent.orangeClipId = winnerClipId;
      } else {
        parent.blueProfileId = winnerProfileId;
        parent.blueClipId = winnerClipId;
      }
      if (parent.orangeProfileId && parent.blueProfileId && parent.status === 'scheduled') {
        parent.status = 'active';
      }
    }
    return { matches: next, winnerProfileId, isChampion: false, alreadyAdvanced: false };
  }

  return { matches: next, winnerProfileId, isChampion: true, alreadyAdvanced: false };
}
