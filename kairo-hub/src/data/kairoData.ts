export type KairoTab = 'home' | 'crew' | 'rewards' | 'leaderboard' | 'sprint' | 'vault';

export interface RaceEntry {
  rank: number;
  maskedName: string;
  pointsVolume: number;
  prizeUsd: number;
  code: string;
}

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  handle: string;
  bio: string;
  accent: string;
  tone: string;
  frameStyle: string;
  isMain?: boolean;
  avatar?: string;
  initials: string;
  liveSchedule: string;
}

export interface VaultTier {
  name: string;
  ptsTarget: string;
  bonus: string;
  accent: string;
}

export const RACE_STANDINGS: RaceEntry[] = [
  { rank: 1, maskedName: 'zeed****', pointsVolume: 482410, prizeUsd: 5000, code: 'KAIRO' },
  { rank: 2, maskedName: 'Spar****', pointsVolume: 394820, prizeUsd: 2500, code: 'KAIRO' },
  { rank: 3, maskedName: 'lugi****', pointsVolume: 318950, prizeUsd: 1500, code: 'KAIRO' },
  { rank: 4, maskedName: 'milo****', pointsVolume: 249300, prizeUsd: 900, code: 'KAIRO' },
  { rank: 5, maskedName: 'tash****', pointsVolume: 211640, prizeUsd: 650, code: 'CREW' },
  { rank: 6, maskedName: 'dax_****', pointsVolume: 184220, prizeUsd: 450, code: 'KAIRO' },
  { rank: 7, maskedName: 'benj****', pointsVolume: 159800, prizeUsd: 350, code: 'KAIRO' },
  { rank: 8, maskedName: 'nina****', pointsVolume: 138450, prizeUsd: 250, code: 'CREW' },
  { rank: 9, maskedName: 'omar****', pointsVolume: 121900, prizeUsd: 200, code: 'KAIRO' },
  { rank: 10, maskedName: 'jule****', pointsVolume: 108410, prizeUsd: 150, code: 'KAIRO' },
  { rank: 11, maskedName: 'skyy****', pointsVolume: 96320, prizeUsd: 100, code: 'KAIRO' },
  { rank: 12, maskedName: 'marc****', pointsVolume: 84110, prizeUsd: 100, code: 'CREW' },
  { rank: 13, maskedName: 'chlo****', pointsVolume: 76890, prizeUsd: 75, code: 'KAIRO' },
  { rank: 14, maskedName: 'zack****', pointsVolume: 69500, prizeUsd: 75, code: 'KAIRO' },
  { rank: 15, maskedName: 'hani****', pointsVolume: 62140, prizeUsd: 50, code: 'KAIRO' },
  { rank: 16, maskedName: 'ryde****', pointsVolume: 55800, prizeUsd: 50, code: 'CREW' },
  { rank: 17, maskedName: 'nola****', pointsVolume: 48920, prizeUsd: 35, code: 'KAIRO' },
  { rank: 18, maskedName: 'devo****', pointsVolume: 42310, prizeUsd: 25, code: 'KAIRO' },
  { rank: 19, maskedName: 'sami****', pointsVolume: 37400, prizeUsd: 20, code: 'KAIRO' },
  { rank: 20, maskedName: 'kobe****', pointsVolume: 31980, prizeUsd: 20, code: 'KAIRO' },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'kairo',
    name: 'KAIRO',
    role: 'Founder & Main Streamer',
    handle: 'kick.com/kairo',
    bio: 'Late-night challenges, high-energy bonus hunts, and weekly community races with the squad.',
    accent: '#edcf77',
    tone: '#453a16',
    frameStyle: 'from-[#1a355e] via-[#0d1f36] to-[#08111e]',
    isMain: true,
    avatar: './images/kairo-avatar.jpg',
    initials: 'KR',
    liveSchedule: 'Mon / Wed / Fri · 20:00 UTC',
  },
  {
    id: 'milo',
    name: 'MILO',
    role: 'Co-Host & Hunts',
    handle: 'kick.com/milo99',
    bio: 'Squad lobbies, weekend sprints, and co-op viewer challenges every Saturday night.',
    accent: '#94edc8',
    tone: '#1f4d3b',
    frameStyle: 'from-[#163a2f] via-[#0c211b] to-[#06120e]',
    initials: 'ML',
    liveSchedule: 'Tue / Sat · 19:00 UTC',
  },
  {
    id: 'tasha',
    name: 'TASHA',
    role: 'IRL & Community',
    handle: 'kick.com/tashagg',
    bio: 'IRL travel streams, viewer trivia nights, and live merch box openings.',
    accent: '#c4a1ff',
    tone: '#382357',
    frameStyle: 'from-[#2e1c47] via-[#1b112b] to-[#0e0917]',
    initials: 'TS',
    liveSchedule: 'Thu / Sun · 18:30 UTC',
  },
  {
    id: 'rexon',
    name: 'REXON',
    role: 'Competitive Captain',
    handle: 'kick.com/rexon',
    bio: 'Leaderboard grinder, custom tournament organizer, and weekly MVP spotlight host.',
    accent: '#6cc4ff',
    tone: '#183754',
    frameStyle: 'from-[#142d4a] via-[#0b1b2e] to-[#060f1a]',
    initials: 'RX',
    liveSchedule: 'Wed / Fri · 21:00 UTC',
  },
  {
    id: 'nina',
    name: 'NINA',
    role: 'Events & Giveaways',
    handle: 'kick.com/ninav',
    bio: 'Runs the community Discord drops, verified member raffles, and milestone ceremonies.',
    accent: '#ff9e80',
    tone: '#4d271c',
    frameStyle: 'from-[#3d1f18] via-[#24120e] to-[#120907]',
    initials: 'NN',
    liveSchedule: 'Mon / Thu · 19:30 UTC',
  },
  {
    id: 'dax',
    name: 'DAX',
    role: 'After-Hours Studio',
    handle: 'kick.com/daxfps',
    bio: 'Midnight FPS marathons, soundboard chaos, and late-night point drops.',
    accent: '#edd79c',
    tone: '#3f3415',
    frameStyle: 'from-[#362c13] via-[#1f1a0c] to-[#100d06]',
    initials: 'DX',
    liveSchedule: 'Fri / Sat · 23:00 UTC',
  },
];

export const SPRINT_STANDINGS = [
  { rank: 1, name: 'kobe****', score: '142,800 pts', reward: '2,000 PT' },
  { rank: 2, name: 'nina****', score: '119,450 pts', reward: '1,250 PT' },
  { rank: 3, name: 'dax_****', score: '98,120 pts', reward: '850 PT' },
  { rank: 4, name: 'milo****', score: '84,300 pts', reward: '500 PT' },
  { rank: 5, name: 'omar****', score: '71,940 pts', reward: '400 PT' },
];

export const VAULT_TIERS: VaultTier[] = [
  { name: 'Bronze', ptsTarget: '10,000 pts', bonus: '$25 Demo Credit', accent: '#d49b72' },
  { name: 'Silver', ptsTarget: '35,000 pts', bonus: '$75 Demo Credit', accent: '#b8c7d9' },
  { name: 'Gold', ptsTarget: '85,000 pts', bonus: '$200 Demo Credit', accent: '#edcf77' },
  { name: 'Platinum', ptsTarget: '180,000 pts', bonus: '$500 Demo Credit', accent: '#94edc8' },
  { name: 'Diamond', ptsTarget: '400,000 pts', bonus: '$1,500 Demo Credit', accent: '#7bc8ff' },
  { name: 'Celestial+', ptsTarget: '850,000 pts', bonus: '$4,000 Demo Credit', accent: '#c4a1ff' },
];
