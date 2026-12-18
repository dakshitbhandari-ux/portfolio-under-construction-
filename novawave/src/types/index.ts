export type Timeframe = 'weekly' | 'monthly' | 'all_time';

export type MemberTier = 'Obsidian' | 'Diamond' | 'Platinum' | 'Gold' | 'Silver';

export type OriginalGameId =
  | 'dice'
  | 'mines'
  | 'blackjack'
  | 'plinko'
  | 'keno'
  | 'aviator'
  | 'tower'
  | 'snake'
  | 'limbo'
  | 'coinflip';

export type ViewMode =
  | 'home'
  | 'leaderboard'
  | 'rank_rewards'
  | 'jackpot'
  | 'rewards'
  | 'raffles'
  | 'vip_raffles'
  | 'wheel_jackpot'
  | 'spank_the_bank'
  | 'bonus_hunts'
  | 'schedule'
  | 'winners'
  | 'faq'
  | 'member'
  | 'admin'
  | `game:${OriginalGameId}`;

export interface RankMilestone {
  id: string;
  tierName: string;
  group: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond' | 'Obsidian';
  pointsRequired: number;
  demoBonusUsd: number;
  perkSummary: string;
  accentGradient: string;
}

export interface ScheduleEvent {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  title: string;
  category: 'Livestream' | 'Leaderboard' | 'Raffle Draw' | 'Community Event';
  utcHour: number;
  utcMinute: number;
  highlight: string;
  featured?: boolean;
}

export interface TimeframeMetrics {
  points: number;
  activityScore: number; // 0 - 100
  rewardAmount: number; // Fictional demo reward value in USD
  rankChange: number; // Positive = moved up, negative = moved down, 0 = steady
}

export interface LeaderboardParticipant {
  id: string;
  username: string;
  displayName: string;
  avatarInitials: string;
  avatarGradient: string;
  tier: MemberTier;
  verified: boolean;
  joinedDate: string;
  streakDays: number;
  completedChallenges: number;
  metrics: Record<Timeframe, TimeframeMetrics>;
}

export type RewardStatus = 'Available' | 'Upcoming' | 'Completed';

export type RewardCategory =
  | 'Gaming Setup'
  | 'Peripherals'
  | 'Creator Merch'
  | 'Digital'
  | 'Membership';

export interface RewardItem {
  id: string;
  title: string;
  category: RewardCategory;
  description: string;
  longDescription: string;
  image: string;
  valueUsd: number;
  pointsRequired: number;
  eligibility: string;
  minTier: MemberTier;
  status: RewardStatus;
  stockRemaining: number;
  totalStock: number;
  highlights: string[];
}

export type RaffleStatus = 'Active' | 'Closing Soon' | 'Completed';

export interface RaffleItem {
  id: string;
  title: string;
  description: string;
  image: string;
  rewardValueUsd: number;
  closingDateIso: string;
  closingLabel: string;
  entriesCount: number;
  maxDemoEntriesPerUser: number;
  raffleType: 'community' | 'vip';
  status: RaffleStatus;
  winnerCount: number;
  eligibilityNote: string;
}

export interface RecentWinner {
  id: string;
  username: string;
  avatarInitials: string;
  avatarGradient: string;
  rewardWon: string;
  rewardValueUsd: number;
  eventName: string;
  date: string;
  tier: MemberTier;
}

export type ActivityType = 'rank' | 'competition' | 'reward' | 'milestone' | 'raffle';

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  timestamp: string;
}

export interface CompetitionConfig {
  id: string;
  seasonTag: string;
  name: string;
  subtitle: string;
  rewardPoolUsd: number;
  currentJackpotUsd: number;
  jackpotGoalUsd: number;
  eligibleParticipants: number;
  status: 'Active' | 'Paused' | 'Scheduled';
  endsAtIso: string;
  nextPoolUpdateMinutes: number;
}

export interface ConnectedAccount {
  id: string;
  platform: 'Kick' | 'Twitch' | 'Discord' | 'X';
  handle: string;
  connected: boolean;
  entryBonus: string;
}

export interface ClaimedRewardRecord {
  id: string;
  rewardId: string;
  rewardTitle: string;
  pointsSpent: number;
  valueUsd: number;
  claimedAt: string;
  status: 'Simulated Fulfillment' | 'Queued (Demo)';
}

export interface DemoUser {
  id: string;
  username: string;
  displayName: string;
  email: string;
  role: 'member' | 'admin';
  tier: MemberTier;
  avatarInitials: string;
  avatarGradient: string;
  points: number;
  activityScore: number;
  weeklyRank: number;
  joinedDate: string;
  verified: boolean;
  connectedAccounts: ConnectedAccount[];
  claimedRewards: ClaimedRewardRecord[];
  claimedMilestones: string[]; // rankMilestone ids
  raffleEntries: Record<string, number>; // raffleId -> simulated entries count
  notifications: {
    competitionAlerts: boolean;
    raffleReminders: boolean;
    rewardDrops: boolean;
    publicProfile: boolean;
  };
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message?: string;
}
