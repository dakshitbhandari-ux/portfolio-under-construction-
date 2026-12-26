import type { Battle, BattleSide, BracketMatch, Competition, DemoState } from '../types';

export interface ReconciliationRow {
  competitionId: string;
  matchId: string;
  battleId: string;
  round: string;
  orangeCompetitor: string;
  blueCompetitor: string;
  orangeVotes: number;
  blueVotes: number;
  calculatedWinner: string;
  actualAdvancing: string;
  nextMatch: string;
  pass: boolean;
  errors: string[];
}

export interface ReconciliationReport {
  ok: boolean;
  rows: ReconciliationRow[];
  errors: string[];
}

/**
 * Pure single-source-of-truth winner calculation from votes.
 * Ties return null (never silently advance Orange or Blue).
 */
export function calculateWinnerSide(orangeVotes: number, blueVotes: number): BattleSide | null {
  if (orangeVotes > blueVotes) return 'orange';
  if (blueVotes > orangeVotes) return 'blue';
  return null;
}

/**
 * Builds an authoritative Battle record directly from a BracketMatch so IDs,
 * competitors, clips, votes, round label, and status can never drift apart.
 */
export function createBattleFromMatch(opts: {
  id: string;
  battleCode: string;
  competitionId: string;
  category: Battle['category'];
  match: BracketMatch;
  orangeVotes: number;
  blueVotes: number;
  status: Battle['status'];
  endsAt: string;
  scheduledAt?: string;
  cancellationReason?: string;
}): Battle {
  if (!opts.match.orangeProfileId || !opts.match.blueProfileId || !opts.match.orangeClipId || !opts.match.blueClipId) {
    throw new Error(`Match ${opts.match.id} cannot spawn battle ${opts.id}: missing participant or clip`);
  }
  const winnerSide =
    opts.status === 'completed' ? calculateWinnerSide(opts.orangeVotes, opts.blueVotes) : null;
  if (opts.status === 'completed' && !winnerSide) {
    throw new Error(`Match ${opts.match.id} cannot be completed on a tied score (${opts.orangeVotes}–${opts.blueVotes})`);
  }
  return {
    id: opts.id,
    battleCode: opts.battleCode,
    competitionId: opts.competitionId,
    category: opts.category,
    roundLabel: opts.match.matchLabel,
    orangeClipId: opts.match.orangeClipId,
    blueClipId: opts.match.blueClipId,
    orangeCreatorId: opts.match.orangeProfileId,
    blueCreatorId: opts.match.blueProfileId,
    orangeVotes: opts.orangeVotes,
    blueVotes: opts.blueVotes,
    status: opts.status,
    winnerSide,
    endsAt: opts.endsAt,
    scheduledAt: opts.scheduledAt,
    cancellationReason: opts.cancellationReason,
  };
}

/**
 * Strict integrity audit across all competitions, battles, matches, trophies, and dashboard totals.
 */
export function reconcileState(state: DemoState): ReconciliationReport {
  const errors: string[] = [];
  const rows: ReconciliationRow[] = [];
  const profileMap = new Map(state.profiles.map((p) => [p.id, p]));
  const battleMap = new Map(state.battles.map((b) => [b.id, b]));
  const compMap = new Map(state.competitions.map((c) => [c.id, c]));

  const nameOf = (id: string | null | undefined) => (id ? profileMap.get(id)?.displayName ?? id : 'TBD');

  for (const comp of state.competitions) {
    const matchMap = new Map(comp.matches.map((m) => [m.id, m]));
    const eliminated = new Set<string>();

    // First collect eliminated participants across completed matches
    for (const m of comp.matches) {
      if (m.status === 'completed' && m.winnerProfileId) {
        if (m.orangeProfileId && m.orangeProfileId !== m.winnerProfileId) eliminated.add(m.orangeProfileId);
        if (m.blueProfileId && m.blueProfileId !== m.winnerProfileId) eliminated.add(m.blueProfileId);
      }
    }

    for (const m of comp.matches) {
      const rowErrors: string[] = [];
      const linkedBattle = m.battleId ? battleMap.get(m.battleId) : undefined;

      if (m.battleId && !linkedBattle) {
        rowErrors.push(`Missing battle record ${m.battleId}`);
      }

      if (linkedBattle) {
        if (linkedBattle.competitionId !== comp.id) rowErrors.push(`Competition ID mismatch (${linkedBattle.competitionId})`);
        if (linkedBattle.orangeCreatorId !== m.orangeProfileId) rowErrors.push(`Orange participant mismatch (battle: ${nameOf(linkedBattle.orangeCreatorId)}, bracket: ${nameOf(m.orangeProfileId)})`);
        if (linkedBattle.blueCreatorId !== m.blueProfileId) rowErrors.push(`Blue participant mismatch (battle: ${nameOf(linkedBattle.blueCreatorId)}, bracket: ${nameOf(m.blueProfileId)})`);
        if (linkedBattle.orangeClipId !== m.orangeClipId) rowErrors.push('Orange clip mismatch');
        if (linkedBattle.blueClipId !== m.blueClipId) rowErrors.push('Blue clip mismatch');
        if (linkedBattle.orangeVotes !== m.orangeVotes || linkedBattle.blueVotes !== m.blueVotes) {
          rowErrors.push(`Vote mismatch (battle ${linkedBattle.orangeVotes}-${linkedBattle.blueVotes} vs bracket ${m.orangeVotes}-${m.blueVotes})`);
        }
        if (linkedBattle.status !== m.status) {
          rowErrors.push(`Status mismatch (battle ${linkedBattle.status} vs bracket ${m.status})`);
        }
      }

      let calcWinnerName = '—';
      let actualAdvancingName = '—';

      if (m.status === 'completed') {
        const calcSide = calculateWinnerSide(m.orangeVotes, m.blueVotes);
        const calcWinnerId =
          calcSide === 'orange' ? m.orangeProfileId : calcSide === 'blue' ? m.blueProfileId : m.winnerProfileId;
        calcWinnerName = nameOf(calcWinnerId);

        if (!m.winnerProfileId) {
          rowErrors.push('Completed match has no winnerProfileId');
        } else if (calcSide && calcWinnerId !== m.winnerProfileId) {
          rowErrors.push(`Winner mismatch: votes favor ${nameOf(calcWinnerId)}, recorded winner is ${nameOf(m.winnerProfileId)}`);
        }

        if (m.nextMatchId) {
          const nextM = matchMap.get(m.nextMatchId);
          if (!nextM) {
            rowErrors.push(`Next match ${m.nextMatchId} missing`);
          } else {
            const placedId = m.nextMatchSlot === 'orange' ? nextM.orangeProfileId : nextM.blueProfileId;
            actualAdvancingName = nameOf(placedId);
            if (placedId !== m.winnerProfileId) {
              rowErrors.push(`Wrong competitor advanced into ${nextM.matchLabel} (${m.nextMatchSlot}): expected ${nameOf(m.winnerProfileId)}, found ${nameOf(placedId)}`);
            }
          }
        } else {
          actualAdvancingName = nameOf(comp.championProfileId);
          if (comp.championProfileId !== m.winnerProfileId) {
            rowErrors.push(`Competition champion (${nameOf(comp.championProfileId)}) does not match final winner (${nameOf(m.winnerProfileId)})`);
          }
        }
      } else if (m.nextMatchId) {
        const nextM = matchMap.get(m.nextMatchId);
        const placedId = nextM ? (m.nextMatchSlot === 'orange' ? nextM.orangeProfileId : nextM.blueProfileId) : null;
        if (placedId) {
          rowErrors.push(`Unfinished match prematurely placed ${nameOf(placedId)} into ${nextM?.matchLabel}`);
        }
      }

      // Eliminated competitors must not appear in a LATER round
      if (m.roundIndex > 1) {
        if (m.orangeProfileId && eliminated.has(m.orangeProfileId)) {
          // Verify orange won the match that fed this slot
          const feeder = comp.matches.find((fm) => fm.nextMatchId === m.id && fm.nextMatchSlot === 'orange');
          if (!feeder || feeder.winnerProfileId !== m.orangeProfileId) {
            rowErrors.push(`Eliminated competitor ${nameOf(m.orangeProfileId)} reappeared in ${m.matchLabel}`);
          }
        }
        if (m.blueProfileId && eliminated.has(m.blueProfileId)) {
          const feeder = comp.matches.find((fm) => fm.nextMatchId === m.id && fm.nextMatchSlot === 'blue');
          if (!feeder || feeder.winnerProfileId !== m.blueProfileId) {
            rowErrors.push(`Eliminated competitor ${nameOf(m.blueProfileId)} reappeared in ${m.matchLabel}`);
          }
        }
      }

      if (m.battleId || m.status === 'completed' || m.status === 'active') {
        rows.push({
          competitionId: comp.id,
          matchId: m.id,
          battleId: m.battleId ?? '—',
          round: m.matchLabel,
          orangeCompetitor: nameOf(m.orangeProfileId),
          blueCompetitor: nameOf(m.blueProfileId),
          orangeVotes: m.orangeVotes,
          blueVotes: m.blueVotes,
          calculatedWinner: calcWinnerName,
          actualAdvancing: actualAdvancingName,
          nextMatch: m.nextMatchId ? matchMap.get(m.nextMatchId)?.matchLabel ?? m.nextMatchId : 'Champion',
          pass: rowErrors.length === 0,
          errors: rowErrors,
        });
      }

      errors.push(...rowErrors.map((e) => `[${comp.id} / ${m.matchLabel}] ${e}`));
    }
  }

  // Verify championship trophy matches actual completed competition champion
  for (const trophy of state.trophies) {
    const comp = compMap.get(trophy.competitionId);
    if (trophy.variant === 'grand_champion' && comp?.status === 'completed') {
      if (comp.championProfileId !== trophy.winnerProfileId) {
        errors.push(`[Trophy ${trophy.id}] Winner (${trophy.winnerProfileId}) != champion (${comp.championProfileId})`);
      }
      const compVotes = state.battles
        .filter((b) => b.competitionId === comp.id)
        .reduce((acc, b) => acc + b.orangeVotes + b.blueVotes, 0);
      if (compVotes > 0 && trophy.totalVotes !== compVotes) {
        errors.push(`[Trophy ${trophy.id}] totalVotes (${trophy.totalVotes}) != competition votes (${compVotes})`);
      }
    }
  }

  return { ok: errors.length === 0, rows, errors };
}

/**
 * Computes exact total votes from battles for a competition or the whole arena.
 */
export function sumBattleVotes(battles: Battle[], competitionId?: string): number {
  return battles
    .filter((b) => !competitionId || b.competitionId === competitionId)
    .reduce((sum, b) => sum + b.orangeVotes + b.blueVotes, 0);
}

/**
 * Finds the active/matching Battle linked to a bracket match, guaranteeing single-source reads.
 */
export function getLinkedCompetitionVotes(comp: Competition, battles: Battle[]): number {
  const ids = new Set(comp.matches.map((m) => m.battleId).filter(Boolean));
  return battles
    .filter((b) => b.competitionId === comp.id && (ids.has(b.id) || ids.size === 0))
    .reduce((s, b) => s + b.orangeVotes + b.blueVotes, 0);
}
