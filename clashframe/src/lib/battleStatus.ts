import type { Battle } from '../types';

export interface BattleStatusMeta {
  badgeLabel: string;
  ctaLabel: string;
  timerLabel: string;
  targetIso?: string;
  canVote: boolean;
  showPercentages: boolean;
  toneClass: string;
  summaryText: string;
}

export function getBattleStatusMeta(battle: Battle): BattleStatusMeta {
  const total = battle.orangeVotes + battle.blueVotes;

  switch (battle.status) {
    case 'scheduled':
      return {
        badgeLabel: 'Scheduled',
        ctaLabel: 'View Preview',
        timerLabel: 'Starts In',
        targetIso: battle.scheduledAt ?? battle.endsAt,
        canVote: false,
        showPercentages: false,
        toneClass: 'bg-[#00D9FF]/15 text-[#00D9FF] border-[#00D9FF]/40',
        summaryText: 'No votes yet',
      };
    case 'active':
      return {
        badgeLabel: 'Live',
        ctaLabel: 'Vote Now',
        timerLabel: 'Voting Ends In',
        targetIso: battle.endsAt,
        canVote: true,
        showPercentages: true,
        toneClass: 'bg-[#42FF87]/15 text-[#42FF87] border-[#42FF87]/40',
        summaryText: total > 0 ? `${total.toLocaleString()} votes cast` : 'No votes yet',
      };
    case 'completed':
      return {
        badgeLabel: 'Completed',
        ctaLabel: 'View Results',
        timerLabel: 'Final Result',
        canVote: false,
        showPercentages: true,
        toneClass: 'bg-[#282A30] text-[#F5F5F5] border-[#393C46]',
        summaryText: `${total.toLocaleString()} final votes`,
      };
    case 'draw':
      return {
        badgeLabel: 'Awaiting Decision',
        ctaLabel: 'View Overtime',
        timerLabel: 'Overtime',
        canVote: false,
        showPercentages: true,
        toneClass: 'bg-[#FF8A00]/20 text-[#FFBA5A] border-[#FF8A00]/50',
        summaryText: `Tied ${battle.orangeVotes.toLocaleString()}–${battle.blueVotes.toLocaleString()}`,
      };
    case 'cancelled':
      return {
        badgeLabel: 'Cancelled',
        ctaLabel: 'View Details',
        timerLabel: 'Cancelled',
        canVote: false,
        showPercentages: false,
        toneClass: 'bg-[#FF3547]/15 text-[#FF6B78] border-[#FF3547]/40',
        summaryText: battle.cancellationReason || 'Match cancelled by organizer',
      };
  }
}

export function formatScheduledDate(iso: string | undefined): string {
  if (!iso) return 'TBD';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'TBD';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getVotePercentages(orangeVotes: number, blueVotes: number): { orangePct: number; bluePct: number; total: number } {
  const total = orangeVotes + blueVotes;
  if (total === 0) return { orangePct: 0, bluePct: 0, total: 0 };
  const orangePct = Math.round((orangeVotes / total) * 100);
  return { orangePct, bluePct: 100 - orangePct, total };
}
