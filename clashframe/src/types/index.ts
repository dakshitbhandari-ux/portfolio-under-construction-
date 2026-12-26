export type UserRole = 'viewer' | 'participant' | 'creator' | 'moderator' | 'admin';

export type ClipCategory =
  | 'Funniest Moment'
  | 'Best Gameplay'
  | 'Epic Fail'
  | 'Unbelievable Comeback'
  | 'Creative Edit'
  | 'Community Favourite';

export type SubmissionStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'selected'
  | 'eliminated'
  | 'champion';

export type BattleStatus = 'scheduled' | 'active' | 'completed' | 'draw' | 'cancelled';
export type BattleSide = 'orange' | 'blue';
export type CompetitionStatus = 'draft' | 'registration' | 'live' | 'completed' | 'archived';
export type TieBreakRule = 'moderator_overtime' | 'higher_seed' | 'earliest_submission';
export type OverlayLayout = 'bottom_bar' | 'full_battle' | 'floating_scoreboard' | 'winner';
export type TrophyVariant =
  | 'grand_champion'
  | 'community_favourite'
  | 'best_gameplay'
  | 'best_comeback'
  | 'funniest_moment'
  | 'creative_excellence';

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  role: UserRole;
  avatarUrl: string;
  avatarInitials: string;
  avatarTint: string;
  bannerGradient: string;
  bio: string;
  favoriteCategory: ClipCategory;
  socials: { kick?: string; youtube?: string; x?: string; discord?: string };
  competitionsEntered: number;
  wins: number;
  votesReceived: number;
  communityPoints: number;
  weeklyPoints: number;
  monthlyPoints: number;
  rankMove: number; // +up, -down, 0 steady
  winStreak: number;
  achievements: string[];
  trophies: string[];
}

export interface Clip {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  category: ClipCategory;
  videoUrl: string;
  posterUrl: string;
  captionsUrl?: string;
  durationSeconds: number;
  attribution: string;
  rightsConfirmed: boolean;
  totalVotesReceived: number;
  createdAt: string;
}

export interface Submission {
  id: string;
  competitionId: string;
  clipId: string;
  submitterId: string;
  status: SubmissionStatus;
  reviewFeedback: string;
  createdAt: string;
}

export interface Battle {
  id: string;
  battleCode: string;
  competitionId: string;
  category: ClipCategory;
  roundLabel: string;
  orangeClipId: string;
  blueClipId: string;
  orangeCreatorId: string;
  blueCreatorId: string;
  orangeVotes: number;
  blueVotes: number;
  status: BattleStatus;
  winnerSide: BattleSide | null;
  scheduledAt?: string; // ISO start time for scheduled battles
  endsAt: string; // ISO end time
  cancellationReason?: string;
  nextBattleId?: string;
}

export interface BracketMatch {
  id: string;
  roundIndex: number; // 1-based
  roundLabel: string;
  matchLabel: string; // Full non-truncated label e.g. "Quarter-Final 1"
  slotIndex: number; // 0-based inside round
  battleId?: string;
  orangeProfileId: string | null;
  blueProfileId: string | null;
  orangeClipId: string | null;
  blueClipId: string | null;
  orangeVotes: number;
  blueVotes: number;
  winnerProfileId: string | null;
  nextMatchId: string | null;
  nextMatchSlot: BattleSide | null;
  status: BattleStatus;
}

export interface Competition {
  id: string;
  slug: string;
  creatorId: string;
  title: string;
  description: string;
  category: ClipCategory;
  status: CompetitionStatus;
  maxParticipants: 4 | 8 | 16 | 32;
  submissionDeadline: string;
  clipMaxSeconds: number;
  votingDurationMinutes: number;
  tieBreakRule: TieBreakRule;
  branding: {
    orange: string;
    blue: string;
    background: 'grid' | 'carbon' | 'scanline';
    badgeText: string;
  };
  broadcast: {
    overlayLayout: OverlayLayout;
    showTimer: boolean;
    showCounts: boolean;
    autoAdvance: boolean;
  };
  participantIds: string[];
  matches: BracketMatch[];
  championProfileId: string | null;
  createdAt: string;
}

export interface TrophyRecord {
  id: string;
  competitionId: string;
  variant: TrophyVariant;
  title: string;
  awardLabel: string;
  seasonLabel: string;
  winnerProfileId: string;
  winnerName: string;
  totalVotes: number;
  participantsCount: number;
  metal: 'gold' | 'chrome' | 'obsidian' | 'orange';
  engravedQuote: string;
  awardedDate: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  pointsBonus: number;
}

export interface OverlaySettings {
  competitionId: string;
  layoutMode: OverlayLayout;
  orangeColor: string;
  blueColor: string;
  position: 'top' | 'bottom' | 'top-left' | 'top-right';
  scale: number;
  opacity: number;
  fontStyle: 'anton' | 'grotesk' | 'mono';
  showTimer: boolean;
  showRound: boolean;
  showBranding: boolean;
  showCounts: boolean;
  canvasResolution: '1920x1080' | '1280x720';
  testWinnerPreview?: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  eventLabel: string; // Human-readable label e.g. "Vote", "Match Result", "Submission"
  summary: string;
  createdAt: string;
}

export interface ToastItem {
  id: string;
  tone: 'orange' | 'blue' | 'green' | 'red';
  title: string;
  body?: string;
}

export interface DemoState {
  activeProfileId: string;
  role: UserRole;
  profiles: Profile[];
  clips: Clip[];
  submissions: Submission[];
  competitions: Competition[];
  battles: Battle[];
  trophies: TrophyRecord[];
  notifications: AppNotification[];
  activityLogs: ActivityLog[];
  overlaySettings: Record<string, OverlaySettings>;
  userVotes: Record<string, BattleSide>; // key = `${voterId}:${battleId}`
  watchedClipIds: string[];
}
