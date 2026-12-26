import { advanceBracketWinner, generateSingleEliminationBracket } from '../lib/bracketLogic';
import type {
  AchievementDef,
  Battle,
  Clip,
  Competition,
  DemoState,
  OverlaySettings,
  Profile,
  Submission,
  TrophyRecord,
} from '../types';

export const ACHIEVEMENTS_CATALOG: AchievementDef[] = [
  {
    id: 'first_blood',
    title: 'First Blood',
    description: 'Won your first head-to-head battle inside the Arena.',
    rarity: 'common',
    pointsBonus: 100,
  },
  {
    id: 'crowd_favourite',
    title: 'Crowd Favourite',
    description: 'Collected 1,000+ community votes across submitted clips.',
    rarity: 'rare',
    pointsBonus: 250,
  },
  {
    id: 'comeback_king',
    title: 'Comeback King',
    description: 'Claimed victory after trailing behind during the final stretch.',
    rarity: 'epic',
    pointsBonus: 350,
  },
  {
    id: 'unstoppable',
    title: 'Unstoppable',
    description: 'Recorded a 3-battle winning streak in featured clashes.',
    rarity: 'epic',
    pointsBonus: 400,
  },
  {
    id: 'community_legend',
    title: 'Community Legend',
    description: 'Top 3 contributor in seasonal CLASHFRAME rankings.',
    rarity: 'legendary',
    pointsBonus: 600,
  },
  {
    id: 'grand_champion',
    title: 'Grand Champion',
    description: 'Crowned tournament champion and engraved in the Trophy Room.',
    rarity: 'legendary',
    pointsBonus: 1000,
  },
];

export const CLIP_CATEGORIES = [
  'Funniest Moment',
  'Best Gameplay',
  'Epic Fail',
  'Unbelievable Comeback',
  'Creative Edit',
  'Community Favourite',
] as const;

const now = Date.now();
const minsFromNow = (m: number) => new Date(now + m * 60_000).toISOString();
const hoursAgo = (h: number) => new Date(now - h * 3600_000).toISOString();

const SEED_PROFILES: Profile[] = [
  {
    id: 'u-1', username: 'apex_vfx', displayName: 'Devon Ortiz', role: 'creator',
    avatarUrl: './avatars/u-1.svg', avatarInitials: 'DO', avatarTint: '#FF5722',
    bannerGradient: 'linear-gradient(125deg, #2b1008 0%, #090909 58%, #07222b 100%)',
    bio: 'Competitive arena editor and tournament host running weekly community clip battles every Friday night.',
    favoriteCategory: 'Best Gameplay',
    socials: { kick: 'apex_vfx', youtube: '@apexvfx', x: '@apex_vfx', discord: 'apex.vfx' },
    competitionsEntered: 14, wins: 6, votesReceived: 4820, communityPoints: 6420, weeklyPoints: 940, monthlyPoints: 2680, rankMove: 2, winStreak: 4,
    achievements: ['first_blood', 'crowd_favourite', 'comeback_king', 'unstoppable', 'community_legend', 'grand_champion'],
    trophies: ['tr-1', 'tr-3'],
  },
  {
    id: 'u-2', username: 'icewire', displayName: 'Hannah Sato', role: 'participant',
    avatarUrl: './avatars/u-2.svg', avatarInitials: 'HS', avatarTint: '#00D9FF',
    bannerGradient: 'linear-gradient(125deg, #07232c 0%, #090909 62%, #241008 100%)',
    bio: 'Precision aiming clips and rain-slick night drift runs with clean transitions.',
    favoriteCategory: 'Best Gameplay',
    socials: { kick: 'icewire', x: '@icewire_gg' },
    competitionsEntered: 12, wins: 5, votesReceived: 4190, communityPoints: 5890, weeklyPoints: 860, monthlyPoints: 2410, rankMove: 1, winStreak: 3,
    achievements: ['first_blood', 'crowd_favourite', 'unstoppable', 'community_legend'],
    trophies: ['tr-2'],
  },
  {
    id: 'u-3', username: 'rexon_gg', displayName: 'Tariq Hassan', role: 'participant',
    avatarUrl: './avatars/u-3.svg', avatarInitials: 'TH', avatarTint: '#FF8A00',
    bannerGradient: 'linear-gradient(125deg, #2d1806 0%, #0b0c0e 65%, #17181B 100%)',
    bio: 'Night-circuit drifting, late boost surges, and loud reaction comms.',
    favoriteCategory: 'Unbelievable Comeback',
    socials: { youtube: '@rexongg', discord: 'rexon.gg' },
    competitionsEntered: 11, wins: 4, votesReceived: 3640, communityPoints: 5210, weeklyPoints: 790, monthlyPoints: 2150, rankMove: -1, winStreak: 1,
    achievements: ['first_blood', 'crowd_favourite', 'comeback_king', 'community_legend'],
    trophies: ['tr-4'],
  },
  {
    id: 'u-4', username: 'kova_fps', displayName: 'Mila Novak', role: 'moderator',
    avatarUrl: './avatars/u-4.svg', avatarInitials: 'MN', avatarTint: '#00A8CC',
    bannerGradient: 'linear-gradient(125deg, #061c24 0%, #090909 70%, #1c1028 100%)',
    bio: 'Arena referee, highlight scout, and moderator for seasonal community brackets.',
    favoriteCategory: 'Creative Edit',
    socials: { youtube: '@kovafps', x: '@kova_fps' },
    competitionsEntered: 9, wins: 3, votesReceived: 2980, communityPoints: 4680, weeklyPoints: 710, monthlyPoints: 1940, rankMove: 3, winStreak: 2,
    achievements: ['first_blood', 'crowd_favourite'],
    trophies: ['tr-6'],
  },
  {
    id: 'u-5', username: 'torq99', displayName: 'Marco Silva', role: 'participant',
    avatarUrl: './avatars/u-5.svg', avatarInitials: 'MS', avatarTint: '#E64A19',
    bannerGradient: 'linear-gradient(125deg, #29120a 0%, #0a0a0b 100%)',
    bio: 'Sim-racing photo finishes and accidental pit-lane barrel rolls.',
    favoriteCategory: 'Epic Fail',
    socials: { kick: 'torq99' },
    competitionsEntered: 10, wins: 2, votesReceived: 2540, communityPoints: 4120, weeklyPoints: 620, monthlyPoints: 1690, rankMove: 0, winStreak: 0,
    achievements: ['first_blood', 'crowd_favourite'],
    trophies: ['tr-5'],
  },
  {
    id: 'u-6', username: 'nyx_live', displayName: 'Chloe Park', role: 'participant',
    avatarUrl: './avatars/u-6.svg', avatarInitials: 'CP', avatarTint: '#00B8D4',
    bannerGradient: 'linear-gradient(125deg, #062129 0%, #0a0a0c 100%)',
    bio: '1 HP defenses, rocket stadium saves, and overtime arena reversals.',
    favoriteCategory: 'Unbelievable Comeback',
    socials: { kick: 'nyx_live', youtube: '@nyxlive' },
    competitionsEntered: 8, wins: 2, votesReceived: 2310, communityPoints: 3840, weeklyPoints: 580, monthlyPoints: 1520, rankMove: 2, winStreak: 1,
    achievements: ['first_blood', 'comeback_king'],
    trophies: [],
  },
  {
    id: 'u-7', username: 'dax_cuts', displayName: 'Jordan Reid', role: 'participant',
    avatarUrl: './avatars/u-7.svg', avatarInitials: 'JR', avatarTint: '#F4511E',
    bannerGradient: 'linear-gradient(125deg, #241008 0%, #090909 100%)',
    bio: 'Parkour speedruns, rooftop chains, and crisp 60fps broadcast cuts.',
    favoriteCategory: 'Creative Edit',
    socials: { x: '@dax_cuts' },
    competitionsEntered: 7, wins: 1, votesReceived: 1890, communityPoints: 3420, weeklyPoints: 495, monthlyPoints: 1380, rankMove: -2, winStreak: 0,
    achievements: ['first_blood'],
    trophies: [],
  },
  {
    id: 'u-8', username: 'tasha_gg', displayName: 'Tasha Mendes', role: 'participant',
    avatarUrl: './avatars/u-8.svg', avatarInitials: 'TM', avatarTint: '#0097A7',
    bannerGradient: 'linear-gradient(125deg, #081e24 0%, #090909 100%)',
    bio: 'Double-bank trick shots and Friday night custom lobby judge.',
    favoriteCategory: 'Creative Edit',
    socials: { kick: 'tasha_gg' },
    competitionsEntered: 7, wins: 1, votesReceived: 1740, communityPoints: 3190, weeklyPoints: 440, monthlyPoints: 1210, rankMove: 1, winStreak: 0,
    achievements: ['first_blood'],
    trophies: [],
  },
  {
    id: 'u-9', username: 'benji_k', displayName: 'Benji Kowalski', role: 'participant',
    avatarUrl: './avatars/u-9.svg', avatarInitials: 'BK', avatarTint: '#FF7043',
    bannerGradient: 'linear-gradient(125deg, #26140c 0%, #090909 100%)',
    bio: 'Indie tournament grinder, ramp stunts, and clip scout.',
    favoriteCategory: 'Funniest Moment',
    socials: { discord: 'benji.k' },
    competitionsEntered: 6, wins: 1, votesReceived: 1410, communityPoints: 2890, weeklyPoints: 380, monthlyPoints: 1090, rankMove: 0, winStreak: 0,
    achievements: ['first_blood'],
    trophies: [],
  },
  {
    id: 'u-10', username: 'milo99', displayName: 'Milo Grant', role: 'viewer',
    avatarUrl: './avatars/u-10.svg', avatarInitials: 'MG', avatarTint: '#26C6DA',
    bannerGradient: 'linear-gradient(125deg, #082026 0%, #090909 100%)',
    bio: 'Regular Friday viewer and bracket pick-em challenger voting live every week.',
    favoriteCategory: 'Community Favourite',
    socials: { x: '@milo99gg' },
    competitionsEntered: 5, wins: 0, votesReceived: 1120, communityPoints: 2540, weeklyPoints: 355, monthlyPoints: 940, rankMove: 4, winStreak: 0,
    achievements: ['crowd_favourite'],
    trophies: [],
  },
  {
    id: 'u-11', username: 'nina_v', displayName: 'Nina Verma', role: 'participant',
    avatarUrl: './avatars/u-11.svg', avatarInitials: 'NV', avatarTint: '#FF6E40',
    bannerGradient: 'linear-gradient(125deg, #29120b 0%, #090909 100%)',
    bio: 'Fast-paced strategy escapes and obstacle wipeout compilations.',
    favoriteCategory: 'Epic Fail',
    socials: { youtube: '@ninavclips' },
    competitionsEntered: 5, wins: 0, votesReceived: 980, communityPoints: 2290, weeklyPoints: 310, monthlyPoints: 860, rankMove: -1, winStreak: 0,
    achievements: [], trophies: [],
  },
  {
    id: 'u-12', username: 'rory_aim', displayName: 'Rory Brennan', role: 'participant',
    avatarUrl: './avatars/u-12.svg', avatarInitials: 'RB', avatarTint: '#00ACC1',
    bannerGradient: 'linear-gradient(125deg, #071e24 0%, #090909 100%)',
    bio: 'Tracking drills, flick shots, and late-night warmup clips.',
    favoriteCategory: 'Best Gameplay',
    socials: { kick: 'rory_aim' },
    competitionsEntered: 4, wins: 0, votesReceived: 845, communityPoints: 2010, weeklyPoints: 280, monthlyPoints: 740, rankMove: 0, winStreak: 0,
    achievements: [], trophies: [],
  },
  {
    id: 'u-13', username: 'sana_ops', displayName: 'Sana Kapoor', role: 'participant',
    avatarUrl: './avatars/u-13.svg', avatarInitials: 'SK', avatarTint: '#FB8C00',
    bannerGradient: 'linear-gradient(125deg, #291808 0%, #090909 100%)',
    bio: 'Clean visual edits and rhythm-cut arena highlight sequences.',
    favoriteCategory: 'Creative Edit',
    socials: { x: '@sana_ops' },
    competitionsEntered: 4, wins: 0, votesReceived: 710, communityPoints: 1820, weeklyPoints: 245, monthlyPoints: 680, rankMove: 2, winStreak: 0,
    achievements: [], trophies: [],
  },
  {
    id: 'u-14', username: 'kieran_d', displayName: 'Kieran Doyle', role: 'participant',
    avatarUrl: './avatars/u-14.svg', avatarInitials: 'KD', avatarTint: '#00838F',
    bannerGradient: 'linear-gradient(125deg, #051c20 0%, #090909 100%)',
    bio: 'Rocket goal aerials, last-second saves, and midnight custom lobbies.',
    favoriteCategory: 'Community Favourite',
    socials: { discord: 'kieran.d' },
    competitionsEntered: 3, wins: 0, votesReceived: 580, communityPoints: 1560, weeklyPoints: 210, monthlyPoints: 590, rankMove: -3, winStreak: 0,
    achievements: [], trophies: [],
  },
  {
    id: 'u-15', username: 'jules_tv', displayName: 'Jules Martin', role: 'participant',
    avatarUrl: './avatars/u-15.svg', avatarInitials: 'JM', avatarTint: '#D84315',
    bannerGradient: 'linear-gradient(125deg, #240e07 0%, #090909 100%)',
    bio: 'Variety streamer capturing unfiltered chat predictions and fails.',
    favoriteCategory: 'Funniest Moment',
    socials: { kick: 'jules_tv' },
    competitionsEntered: 3, wins: 0, votesReceived: 430, communityPoints: 1290, weeklyPoints: 175, monthlyPoints: 470, rankMove: 1, winStreak: 0,
    achievements: [], trophies: [],
  },
  {
    id: 'u-16', username: 'omar_gg', displayName: 'Omar Farooq', role: 'participant',
    avatarUrl: './avatars/u-16.svg', avatarInitials: 'OF', avatarTint: '#00B0FF',
    bannerGradient: 'linear-gradient(125deg, #061c2a 0%, #090909 100%)',
    bio: 'Rookie contender pushing for his first bracket upset this season.',
    favoriteCategory: 'Best Gameplay',
    socials: { youtube: '@omargg' },
    competitionsEntered: 2, wins: 0, votesReceived: 310, communityPoints: 980, weeklyPoints: 130, monthlyPoints: 380, rankMove: 5, winStreak: 0,
    achievements: [], trophies: [],
  },
];

// 12 Distinct Procedural 3D Gameplay Clips (720p H.264 MP4 + real extracted poster JPG + synced WebVTT captions)
const SEED_CLIPS: Clip[] = [
  {
    id: 'cl-1', ownerId: 'u-1', title: 'First-Person Arena Clutch (1v3)',
    description: 'Clears three shielded arena drones inside the main corridor before the clock hits zero.',
    category: 'Best Gameplay', videoUrl: './media/clip-01-fps-clutch.mp4', posterUrl: './media/clip-01-fps-clutch.jpg',
    captionsUrl: './media/clip-01-fps-clutch.vtt', durationSeconds: 9, attribution: '@apex_vfx',
    rightsConfirmed: true, totalVotesReceived: 1420, createdAt: hoursAgo(26),
  },
  {
    id: 'cl-2', ownerId: 'u-2', title: 'Precision Target Challenge (6/6)',
    description: 'Six consecutive snap laser shots across rising cyber range targets with zero misses.',
    category: 'Best Gameplay', videoUrl: './media/clip-02-target-snap.mp4', posterUrl: './media/clip-02-target-snap.jpg',
    captionsUrl: './media/clip-02-target-snap.vtt', durationSeconds: 9, attribution: '@icewire',
    rightsConfirmed: true, totalVotesReceived: 1310, createdAt: hoursAgo(24),
  },
  {
    id: 'cl-3', ownerId: 'u-3', title: 'Neon Hairpin Racing Drift',
    description: 'Full-angle power slide through alternating orange and cyan circuit arches at 280 km/h.',
    category: 'Unbelievable Comeback', videoUrl: './media/clip-03-neon-drift.mp4', posterUrl: './media/clip-03-neon-drift.jpg',
    captionsUrl: './media/clip-03-neon-drift.vtt', durationSeconds: 9, attribution: '@rexon_gg',
    rightsConfirmed: true, totalVotesReceived: 980, createdAt: hoursAgo(32),
  },
  {
    id: 'cl-4', ownerId: 'u-6', title: '1 HP Survival Arena Comeback',
    description: 'Leaps twin shockwave rings on the octagon deck before shattering the arena core.',
    category: 'Unbelievable Comeback', videoUrl: './media/clip-04-survival-comeback.mp4', posterUrl: './media/clip-04-survival-comeback.jpg',
    captionsUrl: './media/clip-04-survival-comeback.vtt', durationSeconds: 9, attribution: '@nyx_live',
    rightsConfirmed: true, totalVotesReceived: 912, createdAt: hoursAgo(30),
  },
  {
    id: 'cl-5', ownerId: 'u-5', title: 'Tunnel Racing Photo Finish',
    description: 'Late surge boost edges the rival car by 0.008 seconds across the stadium finish line.',
    category: 'Unbelievable Comeback', videoUrl: './media/clip-05-racing-photo.mp4', posterUrl: './media/clip-05-racing-photo.jpg',
    captionsUrl: './media/clip-05-racing-photo.vtt', durationSeconds: 9, attribution: '@torq99',
    rightsConfirmed: true, totalVotesReceived: 840, createdAt: hoursAgo(18),
  },
  {
    id: 'cl-6', ownerId: 'u-14', title: 'Rocket Aerial Buzzer-Beater',
    description: 'Mid-air boost strike sends the match ball into the top corner as time expires.',
    category: 'Community Favourite', videoUrl: './media/clip-06-rocket-goal.mp4', posterUrl: './media/clip-06-rocket-goal.jpg',
    captionsUrl: './media/clip-06-rocket-goal.vtt', durationSeconds: 9, attribution: '@kieran_d',
    rightsConfirmed: true, totalVotesReceived: 795, createdAt: hoursAgo(16),
  },
  {
    id: 'cl-7', ownerId: 'u-7', title: 'Rooftop Parkour Speedrun',
    description: 'Flawless chain of six floating monolith vaults locking a new course record.',
    category: 'Creative Edit', videoUrl: './media/clip-07-parkour-run.mp4', posterUrl: './media/clip-07-parkour-run.jpg',
    captionsUrl: './media/clip-07-parkour-run.vtt', durationSeconds: 9, attribution: '@dax_cuts',
    rightsConfirmed: true, totalVotesReceived: 610, createdAt: hoursAgo(42),
  },
  {
    id: 'cl-8', ownerId: 'u-8', title: 'Double-Bank Trick Shot',
    description: 'Kinetic orb ricochets off two angled deflectors straight through the elevated hoop.',
    category: 'Creative Edit', videoUrl: './media/clip-08-trick-shot.mp4', posterUrl: './media/clip-08-trick-shot.jpg',
    captionsUrl: './media/clip-08-trick-shot.vtt', durationSeconds: 9, attribution: '@tasha_gg',
    rightsConfirmed: true, totalVotesReceived: 580, createdAt: hoursAgo(48),
  },
  {
    id: 'cl-9', ownerId: 'u-11', title: 'Pit-Lane Barrier Cartwheel',
    description: 'Entered the straight too hot at 194 km/h and launched into a triple barrel roll.',
    category: 'Epic Fail', videoUrl: './media/clip-09-vehicle-crash.mp4', posterUrl: './media/clip-09-vehicle-crash.jpg',
    captionsUrl: './media/clip-09-vehicle-crash.vtt', durationSeconds: 9, attribution: '@nina_v',
    rightsConfirmed: true, totalVotesReceived: 430, createdAt: hoursAgo(10),
  },
  {
    id: 'cl-10', ownerId: 'u-15', title: 'Spinner Bridge Wipeout',
    description: 'Cleared two sweeping laser bars cleanly before mistiming the final jump off the deck.',
    category: 'Epic Fail', videoUrl: './media/clip-10-obstacle-escape.mp4', posterUrl: './media/clip-10-obstacle-escape.jpg',
    captionsUrl: './media/clip-10-obstacle-escape.vtt', durationSeconds: 9, attribution: '@jules_tv',
    rightsConfirmed: true, totalVotesReceived: 320, createdAt: hoursAgo(6),
  },
  {
    id: 'cl-11', ownerId: 'u-9', title: 'Mega-Ramp Double-Flip Stunt',
    description: 'Launches cleanly off the steep ramp, double-flips through the sky hoop, and sticks the landing.',
    category: 'Funniest Moment', videoUrl: './media/clip-11-physics-stunt.mp4', posterUrl: './media/clip-11-physics-stunt.jpg',
    captionsUrl: './media/clip-11-physics-stunt.vtt', durationSeconds: 9, attribution: '@benji_k',
    rightsConfirmed: true, totalVotesReceived: 490, createdAt: hoursAgo(12),
  },
  {
    id: 'cl-12', ownerId: 'u-4', title: 'Last-Second Goal-Line Save',
    description: 'Desperation horizontal keeper dive denies a breakaway shot straight off the line.',
    category: 'Community Favourite', videoUrl: './media/clip-12-defensive-save.mp4', posterUrl: './media/clip-12-defensive-save.jpg',
    captionsUrl: './media/clip-12-defensive-save.vtt', durationSeconds: 9, attribution: '@kova_fps',
    rightsConfirmed: true, totalVotesReceived: 525, createdAt: hoursAgo(20),
  },
];

const clipByOwner: Record<string, string | undefined> = {};
SEED_CLIPS.forEach((c) => {
  if (!clipByOwner[c.ownerId]) clipByOwner[c.ownerId] = c.id;
});

// Live 8-Team Tournament Bracket with Semi-Finals active
let liveMatches = generateSingleEliminationBracket(
  'comp-neon-open', 8, ['u-1', 'u-8', 'u-3', 'u-6', 'u-2', 'u-7', 'u-4', 'u-5'], clipByOwner
);
liveMatches = liveMatches.map((m) => {
  if (m.id === 'comp-neon-open-r1-m1') return { ...m, orangeVotes: 412, blueVotes: 238, battleId: 'b-103' };
  if (m.id === 'comp-neon-open-r1-m2') return { ...m, orangeVotes: 389, blueVotes: 314, battleId: 'b-104' };
  if (m.id === 'comp-neon-open-r1-m3') return { ...m, orangeVotes: 465, blueVotes: 290 };
  if (m.id === 'comp-neon-open-r1-m4') return { ...m, orangeVotes: 344, blueVotes: 281 };
  return m;
});
liveMatches = advanceBracketWinner(liveMatches, 'comp-neon-open-r1-m1', 'orange').matches;
liveMatches = advanceBracketWinner(liveMatches, 'comp-neon-open-r1-m2', 'orange').matches;
liveMatches = advanceBracketWinner(liveMatches, 'comp-neon-open-r1-m3', 'orange').matches;
liveMatches = advanceBracketWinner(liveMatches, 'comp-neon-open-r1-m4', 'orange').matches;
liveMatches = liveMatches.map((m) => {
  if (m.id === 'comp-neon-open-r2-m1') {
    return { ...m, battleId: 'b-101', orangeProfileId: 'u-1', orangeClipId: 'cl-1', blueProfileId: 'u-2', blueClipId: 'cl-2', orangeVotes: 642, blueVotes: 589, status: 'active' };
  }
  if (m.id === 'comp-neon-open-r2-m2') {
    return { ...m, battleId: 'b-102', orangeProfileId: 'u-3', orangeClipId: 'cl-3', blueProfileId: 'u-5', blueClipId: 'cl-5', orangeVotes: 518, blueVotes: 472, status: 'active' };
  }
  return m;
});

// Completed 4-Team Tournament for Trophy Room & History
let closedMatches = generateSingleEliminationBracket(
  'comp-winter-clash', 4, ['u-1', 'u-3', 'u-2', 'u-4'], clipByOwner
);
closedMatches = closedMatches.map((m) => {
  if (m.id === 'comp-winter-clash-r1-m1') return { ...m, orangeVotes: 510, blueVotes: 422 };
  if (m.id === 'comp-winter-clash-r1-m2') return { ...m, orangeVotes: 498, blueVotes: 391 };
  return m;
});
closedMatches = advanceBracketWinner(closedMatches, 'comp-winter-clash-r1-m1', 'orange').matches;
closedMatches = advanceBracketWinner(closedMatches, 'comp-winter-clash-r1-m2', 'orange').matches;
closedMatches = closedMatches.map((m) => {
  if (m.id === 'comp-winter-clash-r2-m1') return { ...m, orangeVotes: 884, blueVotes: 829 };
  return m;
});
closedMatches = advanceBracketWinner(closedMatches, 'comp-winter-clash-r2-m1', 'orange').matches;

// Open 16-Participant Bracket
const open16Matches = generateSingleEliminationBracket(
  'comp-masters-16', 16, SEED_PROFILES.map((p) => p.id), clipByOwner
);

const SEED_COMPETITIONS: Competition[] = [
  {
    id: 'comp-neon-open', slug: 'season-04-clip-arena', creatorId: 'u-1',
    title: 'Season 04 Clip Arena',
    description: 'Eight community finalists compete in live head-to-head rounds. Winners advance cleanly toward the Grand Final stage.',
    category: 'Best Gameplay', status: 'live', maxParticipants: 8,
    submissionDeadline: hoursAgo(48), clipMaxSeconds: 45, votingDurationMinutes: 25,
    tieBreakRule: 'moderator_overtime',
    branding: { orange: '#FF5722', blue: '#00D9FF', background: 'grid', badgeText: 'Season 04 Live' },
    broadcast: { overlayLayout: 'bottom_bar', showTimer: true, showCounts: true, autoAdvance: true },
    participantIds: ['u-1', 'u-8', 'u-3', 'u-6', 'u-2', 'u-7', 'u-4', 'u-5'],
    matches: liveMatches, championProfileId: null, createdAt: hoursAgo(96),
  },
  {
    id: 'comp-masters-16', slug: 'creator-masters-16', creatorId: 'u-1',
    title: 'Creator Masters XVI',
    description: 'Full 16-competitor elimination bracket spanning Round of 16, Quarter-Finals, Semi-Finals, and the Championship Stage.',
    category: 'Creative Edit', status: 'registration', maxParticipants: 16,
    submissionDeadline: minsFromNow(2880), clipMaxSeconds: 60, votingDurationMinutes: 30,
    tieBreakRule: 'higher_seed',
    branding: { orange: '#FF8A00', blue: '#00D9FF', background: 'scanline', badgeText: '16 Competitors' },
    broadcast: { overlayLayout: 'floating_scoreboard', showTimer: true, showCounts: true, autoAdvance: true },
    participantIds: SEED_PROFILES.map((p) => p.id),
    matches: open16Matches, championProfileId: null, createdAt: hoursAgo(30),
  },
  {
    id: 'comp-winter-clash', slug: 'winter-clash-finale', creatorId: 'u-1',
    title: 'Winter Clash Finale',
    description: 'Archived championship cup where Devon Ortiz edged Hannah Sato by 55 votes in the closest Grand Final so far.',
    category: 'Unbelievable Comeback', status: 'completed', maxParticipants: 4,
    submissionDeadline: hoursAgo(240), clipMaxSeconds: 60, votingDurationMinutes: 20,
    tieBreakRule: 'moderator_overtime',
    branding: { orange: '#FF5722', blue: '#00D9FF', background: 'carbon', badgeText: 'Archived' },
    broadcast: { overlayLayout: 'winner', showTimer: false, showCounts: true, autoAdvance: true },
    participantIds: ['u-1', 'u-3', 'u-2', 'u-4'],
    matches: closedMatches, championProfileId: 'u-1', createdAt: hoursAgo(320),
  },
];

// Category-matched battles covering ALL 5 states: active, completed, scheduled, draw, cancelled
const SEED_BATTLES: Battle[] = [
  {
    id: 'b-101', battleCode: 'CF-401', competitionId: 'comp-neon-open', category: 'Best Gameplay',
    roundLabel: 'Semi-Final 1',
    orangeClipId: 'cl-1', blueClipId: 'cl-2',
    orangeCreatorId: 'u-1', blueCreatorId: 'u-2',
    orangeVotes: 642, blueVotes: 589,
    status: 'active', winnerSide: null, endsAt: minsFromNow(24),
  },
  {
    id: 'b-102', battleCode: 'CF-402', competitionId: 'comp-neon-open', category: 'Unbelievable Comeback',
    roundLabel: 'Semi-Final 2',
    orangeClipId: 'cl-3', blueClipId: 'cl-5',
    orangeCreatorId: 'u-3', blueCreatorId: 'u-5',
    orangeVotes: 518, blueVotes: 472,
    status: 'active', winnerSide: null, endsAt: minsFromNow(46),
  },
  {
    id: 'b-103', battleCode: 'CF-403', competitionId: 'comp-neon-open', category: 'Community Favourite',
    roundLabel: 'Quarter-Final 1',
    orangeClipId: 'cl-6', blueClipId: 'cl-12',
    orangeCreatorId: 'u-14', blueCreatorId: 'u-4',
    orangeVotes: 412, blueVotes: 238,
    status: 'completed', winnerSide: 'orange', endsAt: hoursAgo(2),
  },
  {
    id: 'b-104', battleCode: 'CF-404', competitionId: 'comp-neon-open', category: 'Creative Edit',
    roundLabel: 'Quarter-Final 2',
    orangeClipId: 'cl-7', blueClipId: 'cl-8',
    orangeCreatorId: 'u-7', blueCreatorId: 'u-8',
    orangeVotes: 389, blueVotes: 314,
    status: 'completed', winnerSide: 'orange', endsAt: hoursAgo(1),
  },
  {
    id: 'b-105', battleCode: 'CF-405', competitionId: 'comp-masters-16', category: 'Epic Fail',
    roundLabel: 'Opening Showcase',
    orangeClipId: 'cl-9', blueClipId: 'cl-10',
    orangeCreatorId: 'u-11', blueCreatorId: 'u-15',
    orangeVotes: 0, blueVotes: 0,
    status: 'scheduled', winnerSide: null, scheduledAt: minsFromNow(180), endsAt: minsFromNow(240),
  },
  {
    id: 'b-106', battleCode: 'CF-406', competitionId: 'comp-neon-open', category: 'Unbelievable Comeback',
    roundLabel: 'Exhibition Tie-Break',
    orangeClipId: 'cl-11', blueClipId: 'cl-4',
    orangeCreatorId: 'u-9', blueCreatorId: 'u-6',
    orangeVotes: 350, blueVotes: 350,
    status: 'draw', winnerSide: null, endsAt: hoursAgo(0.4),
  },
  {
    id: 'b-107', battleCode: 'CF-407', competitionId: 'comp-masters-16', category: 'Best Gameplay',
    roundLabel: 'Qualifier Warmup',
    orangeClipId: 'cl-1', blueClipId: 'cl-2',
    orangeCreatorId: 'u-12', blueCreatorId: 'u-16',
    orangeVotes: 0, blueVotes: 0,
    status: 'cancelled', winnerSide: null, endsAt: hoursAgo(5),
    cancellationReason: 'Rescheduled after participant withdrew prior to broadcast.',
  },
];

const SEED_SUBMISSIONS: Submission[] = [
  { id: 'sub-1', competitionId: 'comp-neon-open', clipId: 'cl-1', submitterId: 'u-1', status: 'selected', reviewFeedback: 'Razor pacing and clean action framing.', createdAt: hoursAgo(26) },
  { id: 'sub-2', competitionId: 'comp-neon-open', clipId: 'cl-2', submitterId: 'u-2', status: 'selected', reviewFeedback: 'Approved for Semi-Final rotation.', createdAt: hoursAgo(24) },
  { id: 'sub-3', competitionId: 'comp-masters-16', clipId: 'cl-9', submitterId: 'u-11', status: 'pending', reviewFeedback: '', createdAt: hoursAgo(10) },
  { id: 'sub-4', competitionId: 'comp-masters-16', clipId: 'cl-10', submitterId: 'u-15', status: 'pending', reviewFeedback: '', createdAt: hoursAgo(6) },
  { id: 'sub-5', competitionId: 'comp-masters-16', clipId: 'cl-7', submitterId: 'u-7', status: 'approved', reviewFeedback: 'Smooth parkour pacing — ready for bracket seeding.', createdAt: hoursAgo(14) },
];

// 6 Distinct Original 3D Trophy Designs
const SEED_TROPHIES: TrophyRecord[] = [
  {
    id: 'tr-1', competitionId: 'comp-winter-clash', variant: 'grand_champion',
    title: 'Grand Champion', awardLabel: 'Season 04 Flagship Cup', seasonLabel: 'Season 03',
    winnerProfileId: 'u-1', winnerName: 'Devon Ortiz (@apex_vfx)',
    totalVotes: 3534, participantsCount: 16, metal: 'gold',
    engravedQuote: '0.4 seconds separated legend from elimination.', awardedDate: '2026-11-18',
  },
  {
    id: 'tr-2', competitionId: 'comp-neon-open', variant: 'community_favourite',
    title: 'Community Favourite', awardLabel: 'Crowd Vote Starburst', seasonLabel: 'Season 03',
    winnerProfileId: 'u-2', winnerName: 'Hannah Sato (@icewire)',
    totalVotes: 2940, participantsCount: 16, metal: 'chrome',
    engravedQuote: 'Highest community approval rating across three consecutive rounds.', awardedDate: '2026-10-29',
  },
  {
    id: 'tr-3', competitionId: 'comp-masters-16', variant: 'best_gameplay',
    title: 'Best Gameplay', awardLabel: 'Precision Reticle Award', seasonLabel: 'Season 02',
    winnerProfileId: 'u-1', winnerName: 'Devon Ortiz (@apex_vfx)',
    totalVotes: 2480, participantsCount: 8, metal: 'chrome',
    engravedQuote: 'Unmatched precision inside the final bracket.', awardedDate: '2026-09-14',
  },
  {
    id: 'tr-4', competitionId: 'comp-winter-clash', variant: 'best_comeback',
    title: 'Best Comeback', awardLabel: 'Phoenix Surge Blade', seasonLabel: 'Season 02',
    winnerProfileId: 'u-3', winnerName: 'Tariq Hassan (@rexon_gg)',
    totalVotes: 2120, participantsCount: 8, metal: 'orange',
    engravedQuote: 'Turned a 14% deficit into a buzzer-beater victory.', awardedDate: '2026-08-22',
  },
  {
    id: 'tr-5', competitionId: 'comp-masters-16', variant: 'funniest_moment',
    title: 'Funniest Moment', awardLabel: 'Kinetic Orbit Globe', seasonLabel: 'Special Event',
    winnerProfileId: 'u-5', winnerName: 'Marco Silva (@torq99)',
    totalVotes: 1860, participantsCount: 16, metal: 'gold',
    engravedQuote: 'Loudest live chat reaction recorded on broadcast.', awardedDate: '2026-10-08',
  },
  {
    id: 'tr-6', competitionId: 'comp-winter-clash', variant: 'creative_excellence',
    title: 'Creative Excellence', awardLabel: 'Prism Obelisk Trophy', seasonLabel: 'Season 01',
    winnerProfileId: 'u-4', winnerName: 'Mila Novak (@kova_fps)',
    totalVotes: 1715, participantsCount: 8, metal: 'obsidian',
    engravedQuote: 'Benchmark pacing, framing, and audio timing.', awardedDate: '2026-07-14',
  },
];

const SEED_OVERLAYS: Record<string, OverlaySettings> = {
  'comp-neon-open': {
    competitionId: 'comp-neon-open', layoutMode: 'bottom_bar',
    orangeColor: '#FF5722', blueColor: '#00D9FF', position: 'bottom',
    scale: 1, opacity: 0.94, fontStyle: 'anton',
    showTimer: true, showRound: true, showBranding: true, showCounts: true,
    canvasResolution: '1920x1080', testWinnerPreview: false,
  },
  'comp-masters-16': {
    competitionId: 'comp-masters-16', layoutMode: 'floating_scoreboard',
    orangeColor: '#FF8A00', blueColor: '#00D9FF', position: 'top',
    scale: 0.95, opacity: 0.92, fontStyle: 'grotesk',
    showTimer: true, showRound: true, showBranding: true, showCounts: true,
    canvasResolution: '1280x720', testWinnerPreview: false,
  },
  'comp-winter-clash': {
    competitionId: 'comp-winter-clash', layoutMode: 'winner',
    orangeColor: '#FF5722', blueColor: '#00D9FF', position: 'bottom',
    scale: 1, opacity: 0.96, fontStyle: 'anton',
    showTimer: false, showRound: true, showBranding: true, showCounts: true,
    canvasResolution: '1920x1080', testWinnerPreview: false,
  },
};

export function createInitialDemoState(): DemoState {
  return {
    // New visitors ALWAYS enter as VIEWER — creator/moderator controls stay hidden until switched
    activeProfileId: 'u-10',
    role: 'viewer',
    profiles: SEED_PROFILES.map((p) => ({ ...p, achievements: [...p.achievements], trophies: [...p.trophies] })),
    clips: SEED_CLIPS.map((c) => ({ ...c })),
    submissions: SEED_SUBMISSIONS.map((s) => ({ ...s })),
    competitions: SEED_COMPETITIONS.map((c) => ({
      ...c,
      participantIds: [...c.participantIds],
      matches: c.matches.map((m) => ({ ...m })),
    })),
    battles: SEED_BATTLES.map((b) => ({ ...b })),
    trophies: SEED_TROPHIES.map((t) => ({ ...t })),
    notifications: [
      {
        id: 'n-1', title: 'Semi-Final 1 Is Live',
        body: 'CF-401 (Devon Ortiz vs Hannah Sato) is currently open for community voting.',
        link: '/battles/b-101', read: false, createdAt: minsFromNow(-12),
      },
      {
        id: 'n-2', title: 'Upcoming Showcase Scheduled',
        body: 'CF-405 (Epic Fail showcase) begins shortly — preview both clips now.',
        link: '/battles/b-105', read: false, createdAt: minsFromNow(-48),
      },
      {
        id: 'n-3', title: 'Broadcast Overlay Ready',
        body: 'Transparent stream overlay prepared for Season 04 Clip Arena.',
        link: '/overlay/comp-neon-open', read: true, createdAt: hoursAgo(4),
      },
    ],
    activityLogs: [
      { id: 'act-1', eventLabel: 'Battle Started', summary: 'Semi-Final 1 (CF-401) opened for community voting.', createdAt: minsFromNow(-12) },
      { id: 'act-2', eventLabel: 'Submission', summary: 'Jules Martin submitted "Spinner Bridge Wipeout" to Creator Masters XVI.', createdAt: hoursAgo(6) },
      { id: 'act-3', eventLabel: 'Bracket Update', summary: 'Winner advanced to the Semi-Finals after Quarter-Final 1 (412–238).', createdAt: hoursAgo(2) },
      { id: 'act-4', eventLabel: 'Bracket Update', summary: 'Winner advanced to the Semi-Finals after Quarter-Final 2 (389–314).', createdAt: hoursAgo(1) },
    ],
    overlaySettings: JSON.parse(JSON.stringify(SEED_OVERLAYS)) as Record<string, OverlaySettings>,
    userVotes: {},
    watchedClipIds: [],
  };
}
