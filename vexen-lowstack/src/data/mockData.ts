export type NavTab =
  | 'home'
  | 'offers'
  | 'leaderboards'
  | 'store'
  | 'raffles'
  | 'challenges';

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatarInitials: string;
  avatarTint: string;
  prize: string;
  volume: number;
}

export interface SponsorBoard {
  id: string;
  name: string;
  tagline: string;
  category: 'creator-cup' | 'crate-drops';
  accent: string;
  totalUsers: number;
  prizePool: string;
  totalVolume: string;
  endsInSeconds: number;
  currentEntries: LeaderboardEntry[];
  previousEntries: LeaderboardEntry[];
}

export type OfferCategory = 'ALL' | 'FEATURED' | 'CRATES' | 'GEAR' | 'DIGITAL';

export interface PartnerOffer {
  id: string;
  name: string;
  mark: string;
  category: Exclude<OfferCategory, 'ALL'>;
  featured?: boolean;
  headline: string;
  summary: string;
  perks: string[];
  code: string;
  badgeText: string;
  accentColor: string;
}

export type StoreCategory = 'All' | 'Peripherals' | 'Crates' | 'VIP' | 'Studio';

export interface StoreItem {
  id: string;
  title: string;
  description: string;
  category: Exclude<StoreCategory, 'All'>;
  price: number;
  stock: number;
  image: string;
}

export interface RaffleItem {
  id: string;
  title: string;
  prizeValue: string;
  status: 'Ongoing' | 'Ended';
  ticketCost: number;
  totalEntries: number;
  maxEntries: number;
  endsLabel: string;
  winner?: string;
  image: string;
}

export interface ChallengeItem {
  id: string;
  title: string;
  status: 'Active' | 'Ended';
  crateName: string;
  targetItem: string;
  reward: string;
  rules: string;
  claimedBy?: string;
  image: string;
}

export interface VideoHighlight {
  id: string;
  title: string;
  views: string;
  duration: string;
  published: string;
  image: string;
  platform: 'YouTube' | 'Kick';
}

export const HERO_FLOATING_ASSETS = [
  {
    id: 'rifle',
    src: './media/hero-rifle.jpg',
    alt: 'Custom tactical esports skin rifle',
    className:
      'float-item-a top-[8%] left-[4%] md:left-[7%] w-[112px] sm:w-[155px] md:w-[198px]',
    rot: '-14deg',
  },
  {
    id: 'gloves',
    src: './media/hero-gloves.jpg',
    alt: 'Carbon fiber neon-magenta esports gloves',
    className:
      'float-item-b top-[10%] right-[4%] md:right-[8%] w-[104px] sm:w-[144px] md:w-[184px]',
    rot: '12deg',
  },
  {
    id: 'karambit',
    src: './media/hero-karambit.jpg',
    alt: 'Ultraviolet fade collector blade',
    className:
      'float-item-c top-[44%] left-[1%] md:left-[5%] w-[94px] sm:w-[132px] md:w-[164px] hidden sm:block',
    rot: '-20deg',
  },
  {
    id: 'emblem',
    src: './media/hero-emblem.jpg',
    alt: 'Metallic obsidian arena crest',
    className:
      'float-item-d top-[45%] right-[2%] md:right-[6%] w-[92px] sm:w-[128px] md:w-[156px] hidden sm:block',
    rot: '10deg',
  },
  {
    id: 'tome',
    src: './media/hero-tome.jpg',
    alt: 'Obsidian collector spellbook',
    className:
      'float-item-e bottom-[4%] sm:bottom-[9%] left-[5%] sm:left-[10%] md:left-[16%] w-[82px] sm:w-[124px] md:w-[152px]',
    rot: '8deg',
  },
  {
    id: 'crate-mini',
    src: './media/card-crate.jpg',
    alt: 'Glowing cyber loot crate',
    className:
      'float-item-f bottom-[10%] right-[8%] md:right-[15%] w-[108px] sm:w-[146px] md:w-[176px]',
    rot: '-9deg',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    num: '1',
    title: 'JOIN DISCORD',
    description:
      'Hop into the Vexen community server to claim your member role, catch live drop pings, and link your handle.',
  },
  {
    num: '2',
    title: 'WATCH THE LIVESTREAM',
    description:
      'Tune in during nightly streams to earn channel points, unlock secret code drops, and join viewer lobbies.',
  },
  {
    num: '3',
    title: 'CLAIM REWARDS',
    description:
      'Climb monthly leaderboards, spend stream points in the Store, and enter weekly community raffles & bounties.',
  },
];

export const SPONSOR_BOARDS: SponsorBoard[] = [
  {
    id: 'stackdrop',
    name: 'STACKDROP',
    tagline: 'Monthly Creator Cup — Community Points Race',
    category: 'creator-cup',
    accent: '#8c0a52',
    totalUsers: 1284,
    prizePool: '$12,500',
    totalVolume: '4,820,400 PTS',
    endsInSeconds: 11 * 86400 + 7 * 3600 + 42 * 60 + 18,
    currentEntries: [
      { rank: 1, username: '*****KES', avatarInitials: 'KE', avatarTint: '#7c3aed', prize: '$4,500', volume: 842150 },
      { rank: 2, username: '*****ZEE', avatarInitials: 'ZE', avatarTint: '#8c0a52', prize: '$2,600', volume: 694820 },
      { rank: 3, username: '*****OOM', avatarInitials: 'OM', avatarTint: '#0082c3', prize: '$1,500', volume: 581340 },
      { rank: 4, username: '*****RAY', avatarInitials: 'RY', avatarTint: '#4f46e5', prize: '$950', volume: 462900 },
      { rank: 5, username: '*****MJK', avatarInitials: 'MJ', avatarTint: '#9333ea', prize: '$750', volume: 398120 },
      { rank: 6, username: '*****TON', avatarInitials: 'TN', avatarTint: '#be185d', prize: '$600', volume: 344710 },
      { rank: 7, username: '*****LEO', avatarInitials: 'LE', avatarTint: '#0284c7', prize: '$500', volume: 301550 },
      { rank: 8, username: '*****VIX', avatarInitials: 'VX', avatarTint: '#7c3aed', prize: '$450', volume: 268400 },
      { rank: 9, username: '*****DRA', avatarInitials: 'DR', avatarTint: '#a21caf', prize: '$350', volume: 231980 },
      { rank: 10, username: '*****SOV', avatarInitials: 'SV', avatarTint: '#0369a1', prize: '$300', volume: 199420 },
    ],
    previousEntries: [
      { rank: 1, username: '*****MJK', avatarInitials: 'MJ', avatarTint: '#7c3aed', prize: '$4,500', volume: 910420 },
      { rank: 2, username: '*****KES', avatarInitials: 'KE', avatarTint: '#8c0a52', prize: '$2,600', volume: 785110 },
      { rank: 3, username: '*****DRA', avatarInitials: 'DR', avatarTint: '#0082c3', prize: '$1,500', volume: 612800 },
      { rank: 4, username: '*****ZEE', avatarInitials: 'ZE', avatarTint: '#4f46e5', prize: '$950', volume: 520410 },
      { rank: 5, username: '*****SOV', avatarInitials: 'SV', avatarTint: '#9333ea', prize: '$750', volume: 448300 },
      { rank: 6, username: '*****OOM', avatarInitials: 'OM', avatarTint: '#be185d', prize: '$600', volume: 391220 },
      { rank: 7, username: '*****RAY', avatarInitials: 'RY', avatarTint: '#0284c7', prize: '$500', volume: 334100 },
      { rank: 8, username: '*****TON', avatarInitials: 'TN', avatarTint: '#7c3aed', prize: '$450', volume: 298700 },
      { rank: 9, username: '*****VIX', avatarInitials: 'VX', avatarTint: '#a21caf', prize: '$350', volume: 245600 },
      { rank: 10, username: '*****LEO', avatarInitials: 'LE', avatarTint: '#0369a1', prize: '$300', volume: 211040 },
    ],
  },
  {
    id: 'packvault',
    name: 'PACKVAULT',
    tagline: 'Bi-Weekly Crate Points Sprint',
    category: 'crate-drops',
    accent: '#7c3aed',
    totalUsers: 642,
    prizePool: '$6,000',
    totalVolume: '2,140,900 PTS',
    endsInSeconds: 5 * 86400 + 14 * 3600 + 19 * 60 + 44,
    currentEntries: [
      { rank: 1, username: '*****NIX', avatarInitials: 'NX', avatarTint: '#7c3aed', prize: '$2,200', volume: 412800 },
      { rank: 2, username: '*****KAI', avatarInitials: 'KA', avatarTint: '#8c0a52', prize: '$1,300', volume: 358900 },
      { rank: 3, username: '*****DNO', avatarInitials: 'DN', avatarTint: '#0082c3', prize: '$850', volume: 294120 },
      { rank: 4, username: '*****MAR', avatarInitials: 'MR', avatarTint: '#4f46e5', prize: '$500', volume: 238400 },
      { rank: 5, username: '*****ROX', avatarInitials: 'RX', avatarTint: '#9333ea', prize: '$350', volume: 192750 },
      { rank: 6, username: '*****JAY', avatarInitials: 'JY', avatarTint: '#be185d', prize: '$250', volume: 164200 },
      { rank: 7, username: '*****TKO', avatarInitials: 'TK', avatarTint: '#0284c7', prize: '$200', volume: 141980 },
      { rank: 8, username: '*****BLU', avatarInitials: 'BL', avatarTint: '#7c3aed', prize: '$150', volume: 122340 },
      { rank: 9, username: '*****SYN', avatarInitials: 'SY', avatarTint: '#a21caf', prize: '$100', volume: 109600 },
      { rank: 10, username: '*****FEL', avatarInitials: 'FL', avatarTint: '#0369a1', prize: '$100', volume: 94110 },
    ],
    previousEntries: [
      { rank: 1, username: '*****KAI', avatarInitials: 'KA', avatarTint: '#7c3aed', prize: '$2,200', volume: 441200 },
      { rank: 2, username: '*****ROX', avatarInitials: 'RX', avatarTint: '#8c0a52', prize: '$1,300', volume: 372150 },
      { rank: 3, username: '*****NIX', avatarInitials: 'NX', avatarTint: '#0082c3', prize: '$850', volume: 318040 },
      { rank: 4, username: '*****JAY', avatarInitials: 'JY', avatarTint: '#4f46e5', prize: '$500', volume: 264800 },
      { rank: 5, username: '*****DNO', avatarInitials: 'DN', avatarTint: '#9333ea', prize: '$350', volume: 215400 },
      { rank: 6, username: '*****BLU', avatarInitials: 'BL', avatarTint: '#be185d', prize: '$250', volume: 184320 },
      { rank: 7, username: '*****MAR', avatarInitials: 'MR', avatarTint: '#0284c7', prize: '$200', volume: 152900 },
      { rank: 8, username: '*****FEL', avatarInitials: 'FL', avatarTint: '#7c3aed', prize: '$150', volume: 128600 },
      { rank: 9, username: '*****TKO', avatarInitials: 'TK', avatarTint: '#a21caf', prize: '$100', volume: 112400 },
      { rank: 10, username: '*****SYN', avatarInitials: 'SY', avatarTint: '#0369a1', prize: '$100', volume: 98200 },
    ],
  },
  {
    id: 'dropforge',
    name: 'DROPFORGE',
    tagline: 'Weekly Armory Collector Board',
    category: 'crate-drops',
    accent: '#8c0a52',
    totalUsers: 418,
    prizePool: '$3,500',
    totalVolume: '1,294,500 PTS',
    endsInSeconds: 3 * 86400 + 21 * 3600 + 8 * 60 + 52,
    currentEntries: [
      { rank: 1, username: '*****VEX', avatarInitials: 'VX', avatarTint: '#7c3aed', prize: '$1,250', volume: 268400 },
      { rank: 2, username: '*****ASH', avatarInitials: 'AS', avatarTint: '#8c0a52', prize: '$750', volume: 221900 },
      { rank: 3, username: '*****ZYN', avatarInitials: 'ZY', avatarTint: '#0082c3', prize: '$500', volume: 184600 },
      { rank: 4, username: '*****KOR', avatarInitials: 'KR', avatarTint: '#4f46e5', prize: '$300', volume: 149200 },
      { rank: 5, username: '*****LUX', avatarInitials: 'LX', avatarTint: '#9333ea', prize: '$200', volume: 124500 },
      { rank: 6, username: '*****PEX', avatarInitials: 'PX', avatarTint: '#be185d', prize: '$150', volume: 103400 },
      { rank: 7, username: '*****RIO', avatarInitials: 'RI', avatarTint: '#0284c7', prize: '$125', volume: 91800 },
      { rank: 8, username: '*****CYN', avatarInitials: 'CY', avatarTint: '#7c3aed', prize: '$100', volume: 78200 },
      { rank: 9, username: '*****DAX', avatarInitials: 'DX', avatarTint: '#a21caf', prize: '$75', volume: 64100 },
      { rank: 10, username: '*****MOW', avatarInitials: 'MW', avatarTint: '#0369a1', prize: '$50', volume: 53900 },
    ],
    previousEntries: [
      { rank: 1, username: '*****ASH', avatarInitials: 'AS', avatarTint: '#7c3aed', prize: '$1,250', volume: 281100 },
      { rank: 2, username: '*****VEX', avatarInitials: 'VX', avatarTint: '#8c0a52', prize: '$750', volume: 234500 },
      { rank: 3, username: '*****KOR', avatarInitials: 'KR', avatarTint: '#0082c3', prize: '$500', volume: 196800 },
      { rank: 4, username: '*****ZYN', avatarInitials: 'ZY', avatarTint: '#4f46e5', prize: '$300', volume: 158400 },
      { rank: 5, username: '*****RIO', avatarInitials: 'RI', avatarTint: '#9333ea', prize: '$200', volume: 131000 },
      { rank: 6, username: '*****LUX', avatarInitials: 'LX', avatarTint: '#be185d', prize: '$150', volume: 110900 },
      { rank: 7, username: '*****DAX', avatarInitials: 'DX', avatarTint: '#0284c7', prize: '$125', volume: 94200 },
      { rank: 8, username: '*****PEX', avatarInitials: 'PX', avatarTint: '#7c3aed', prize: '$100', volume: 81500 },
      { rank: 9, username: '*****CYN', avatarInitials: 'CY', avatarTint: '#a21caf', prize: '$75', volume: 68900 },
      { rank: 10, username: '*****MOW', avatarInitials: 'MW', avatarTint: '#0369a1', prize: '$50', volume: 57300 },
    ],
  },
  {
    id: 'skinpulse',
    name: 'SKINPULSE',
    tagline: 'Community Loadout Race',
    category: 'crate-drops',
    accent: '#0082c3',
    totalUsers: 312,
    prizePool: '$2,500',
    totalVolume: '892,100 PTS',
    endsInSeconds: 8 * 86400 + 4 * 3600 + 31 * 60 + 9,
    currentEntries: [
      { rank: 1, username: '*****SOL', avatarInitials: 'SL', avatarTint: '#7c3aed', prize: '$900', volume: 192400 },
      { rank: 2, username: '*****QRT', avatarInitials: 'QR', avatarTint: '#8c0a52', prize: '$550', volume: 164800 },
      { rank: 3, username: '*****HYP', avatarInitials: 'HY', avatarTint: '#0082c3', prize: '$350', volume: 138200 },
      { rank: 4, username: '*****WYN', avatarInitials: 'WY', avatarTint: '#4f46e5', prize: '$200', volume: 112600 },
      { rank: 5, username: '*****JEX', avatarInitials: 'JX', avatarTint: '#9333ea', prize: '$150', volume: 96400 },
      { rank: 6, username: '*****KVO', avatarInitials: 'KV', avatarTint: '#be185d', prize: '$110', volume: 82900 },
      { rank: 7, username: '*****NRO', avatarInitials: 'NR', avatarTint: '#0284c7', prize: '$90', volume: 71300 },
      { rank: 8, username: '*****BRX', avatarInitials: 'BX', avatarTint: '#7c3aed', prize: '$60', volume: 62400 },
      { rank: 9, username: '*****TAV', avatarInitials: 'TV', avatarTint: '#a21caf', prize: '$50', volume: 51800 },
      { rank: 10, username: '*****ZEN', avatarInitials: 'ZN', avatarTint: '#0369a1', prize: '$40', volume: 44900 },
    ],
    previousEntries: [
      { rank: 1, username: '*****QRT', avatarInitials: 'QR', avatarTint: '#7c3aed', prize: '$900', volume: 204100 },
      { rank: 2, username: '*****SOL', avatarInitials: 'SL', avatarTint: '#8c0a52', prize: '$550', volume: 179300 },
      { rank: 3, username: '*****WYN', avatarInitials: 'WY', avatarTint: '#0082c3', prize: '$350', volume: 146700 },
      { rank: 4, username: '*****HYP', avatarInitials: 'HY', avatarTint: '#4f46e5', prize: '$200', volume: 121200 },
      { rank: 5, username: '*****KVO', avatarInitials: 'KV', avatarTint: '#9333ea', prize: '$150', volume: 102800 },
      { rank: 6, username: '*****JEX', avatarInitials: 'JX', avatarTint: '#be185d', prize: '$110', volume: 88100 },
      { rank: 7, username: '*****BRX', avatarInitials: 'BX', avatarTint: '#0284c7', prize: '$90', volume: 74500 },
      { rank: 8, username: '*****NRO', avatarInitials: 'NR', avatarTint: '#7c3aed', prize: '$60', volume: 65200 },
      { rank: 9, username: '*****ZEN', avatarInitials: 'ZN', avatarTint: '#a21caf', prize: '$50', volume: 54700 },
      { rank: 10, username: '*****TAV', avatarInitials: 'TV', avatarTint: '#0369a1', prize: '$40', volume: 47200 },
    ],
  },
];

export const PARTNER_OFFERS: PartnerOffer[] = [
  {
    id: 'stackdrop',
    name: 'STACKDROP',
    mark: 'SD',
    category: 'FEATURED',
    featured: true,
    headline: '3 Free Daily Crates + 25% Points Boost',
    summary:
      'Flagship community partner with automatic entry into the $12,500 monthly Vexen Creator Cup and nightly stream drops.',
    perks: [
      '3 complimentary daily collector crates unlocked on signup',
      '25% Creator Cup leaderboard points multiplier active all month',
      'Direct eligibility for weekly Discord mystery gear giveaways',
    ],
    code: 'VEXEN',
    badgeText: 'CREATOR CUP',
    accentColor: '#7c3aed',
  },
  {
    id: 'packvault',
    name: 'PACKVAULT',
    mark: 'PV',
    category: 'CRATES',
    headline: '2 Free Starter Packs + 15% Reload',
    summary: 'Open curated collector boxes and earn points toward the $6,000 bi-weekly PackVault sprint.',
    perks: ['2 starter packs on code activation', 'Bi-weekly $6,000 community board', 'Instant Discord role sync'],
    code: 'VEXEN',
    badgeText: 'CRATES',
    accentColor: '#8c0a52',
  },
  {
    id: 'dropforge',
    name: 'DROPFORGE',
    mark: 'DF',
    category: 'CRATES',
    headline: 'Free Obsidian Key + 10% Bonus',
    summary: 'Armory skin drops with guaranteed weekly community races and zero-fee item swaps.',
    perks: ['1 complimentary Obsidian Key', 'Weekly $3,500 leaderboard', 'Zero swap fee weekends'],
    code: 'LOWSTACK',
    badgeText: 'CRATES',
    accentColor: '#0082c3',
  },
  {
    id: 'skinpulse',
    name: 'SKINPULSE',
    mark: 'SP',
    category: 'CRATES',
    headline: 'Free Daily Loadout Spin + 5% Boost',
    summary: 'Community loadout market featuring low-cost collector tiers and fast creator race tracking.',
    perks: ['Daily loadout wheel spin', '$2,500 community board access', 'Creator bundle drops'],
    code: 'VEXEN',
    badgeText: 'CRATES',
    accentColor: '#7c3aed',
  },
  {
    id: 'keycade',
    name: 'KEYCADE',
    mark: 'KC',
    category: 'GEAR',
    headline: '20% Off Custom Mechanical Boards',
    summary: 'Anodized aluminum 65% and 75% gaming keyboards built with lubed tactile switches and coiled cables.',
    perks: ['20% creator store discount', 'Free coiled USB-C cable', 'Priority batch dispatch'],
    code: 'VEX20',
    badgeText: 'GEAR',
    accentColor: '#8c0a52',
  },
  {
    id: 'neongear',
    name: 'NEONGEAR',
    mark: 'NG',
    category: 'GEAR',
    headline: '15% Off Pro Audio & Mousepads',
    summary: 'Studio headsets, ultralight wireless mice, and stitched control deskmats engineered for low-sens players.',
    perks: ['15% off full catalog', 'Exclusive Vexen colorway mat', '2-year direct swap warranty'],
    code: 'VEX15',
    badgeText: 'GEAR',
    accentColor: '#0082c3',
  },
  {
    id: 'apexloot',
    name: 'APEXLOOT',
    mark: 'AL',
    category: 'DIGITAL',
    headline: '500 Bonus Club Coins on Link',
    summary: 'Digital gift cards, indie game keys, and instant creator hub loyalty point syncing.',
    perks: ['500 instant bonus coins', 'Weekly Steam key flash drops', '2x weekend point multiplier'],
    code: 'LOWSTACK',
    badgeText: 'DIGITAL',
    accentColor: '#7c3aed',
  },
  {
    id: 'cloutbox',
    name: 'CLOUTBOX',
    mark: 'CB',
    category: 'DIGITAL',
    headline: 'Free Monthly Stream Overlay Pack',
    summary: 'Animated scenes, alert packs, and custom badge sets made for Kick and YouTube creators.',
    perks: ['1 free animated pack monthly', '30% off full studio bundles', 'OBS & StreamElements ready'],
    code: 'VEXEN',
    badgeText: 'DIGITAL',
    accentColor: '#8c0a52',
  },
];

export const INITIAL_STORE_ITEMS: StoreItem[] = [
  {
    id: 'store-keyboard',
    title: 'Obsidian 65% Custom Board',
    description: 'Anodized matte-black 65% mechanical board with translucent violet-cyan keycaps & coiled cable.',
    category: 'Peripherals',
    price: 14500,
    stock: 3,
    image: './media/card-keyboard.jpg',
  },
  {
    id: 'store-crate',
    title: 'Armored Cyber Supply Crate',
    description: 'Limited-run physical & digital collector bundle containing random peripheral accessories and badges.',
    category: 'Crates',
    price: 4200,
    stock: 12,
    image: './media/card-crate.jpg',
  },
  {
    id: 'store-headset',
    title: 'Studio Wireless Pro Headset',
    description: 'Low-latency 2.4GHz esports headset with detachable broadcast mic and memory-foam earcups.',
    category: 'Peripherals',
    price: 11800,
    stock: 5,
    image: './media/card-headset.jpg',
  },
  {
    id: 'store-vip',
    title: 'Obsidian Creator VIP Pass',
    description: 'Unlocks private Discord lounge, 2x raffle ticket cap, and priority viewer lobby queue for 30 days.',
    category: 'VIP',
    price: 8500,
    stock: 7,
    image: './media/card-vip.jpg',
  },
  {
    id: 'store-peripherals',
    title: 'Pro Aim Mouse & Mat Kit',
    description: '49g wireless tournament mouse paired with an XL stitched obsidian control mousepad.',
    category: 'Peripherals',
    price: 9200,
    stock: 4,
    image: './media/card-peripherals.jpg',
  },
  {
    id: 'store-vault',
    title: 'Ultraviolet Collector Vault',
    description: 'Guaranteed tier-A cosmetic bundle key plus 1,500 bonus community event tickets.',
    category: 'Crates',
    price: 6400,
    stock: 9,
    image: './media/card-vault.jpg',
  },
  {
    id: 'store-desk',
    title: 'Creator Dual-Monitor Arm Kit',
    description: 'Heavy-duty gas-spring desk mounts and LED bias light strip for a clean streaming desk.',
    category: 'Studio',
    price: 16200,
    stock: 2,
    image: './media/card-desk.jpg',
  },
  {
    id: 'store-setup',
    title: 'Full Lowstack Battle-Station',
    description: 'Flagship giveaway showcase tier — custom PC chassis, monitor, and peripheral bundle.',
    category: 'Studio',
    price: 35000,
    stock: 1,
    image: './media/card-setup.jpg',
  },
];

export const INITIAL_RAFFLES: RaffleItem[] = [
  {
    id: 'raf-1',
    title: 'Obsidian 65% Keyboard + Mouse Kit',
    prizeValue: '$380 Gear Value',
    status: 'Ongoing',
    ticketCost: 500,
    totalEntries: 342,
    maxEntries: 500,
    endsLabel: 'Ends in 2d 14h',
    image: './media/card-keyboard.jpg',
  },
  {
    id: 'raf-2',
    title: '5x Armored Cyber Supply Crates',
    prizeValue: '$500 Bundle',
    status: 'Ongoing',
    ticketCost: 250,
    totalEntries: 618,
    maxEntries: 1000,
    endsLabel: 'Ends in 4d 06h',
    image: './media/card-crate.jpg',
  },
  {
    id: 'raf-3',
    title: 'Pro Wireless Studio Audio Bundle',
    prizeValue: '$320 Gear Value',
    status: 'Ongoing',
    ticketCost: 400,
    totalEntries: 209,
    maxEntries: 400,
    endsLabel: 'Ends in 6d 11h',
    image: './media/card-headset.jpg',
  },
  {
    id: 'raf-4',
    title: 'Annual Obsidian VIP Club Key',
    prizeValue: '12-Month Pass',
    status: 'Ongoing',
    ticketCost: 300,
    totalEntries: 488,
    maxEntries: 750,
    endsLabel: 'Ends in 1d 19h',
    image: './media/card-vip.jpg',
  },
  {
    id: 'raf-5',
    title: 'Creator Workstation Upgrade Drop',
    prizeValue: '$1,200 Value',
    status: 'Ended',
    ticketCost: 1000,
    totalEntries: 500,
    maxEntries: 500,
    endsLabel: 'Closed 3 days ago',
    winner: '*****KES',
    image: './media/card-desk.jpg',
  },
  {
    id: 'raf-6',
    title: 'Weekend Mystery Vault Tickets',
    prizeValue: '$450 Value',
    status: 'Ended',
    ticketCost: 250,
    totalEntries: 800,
    maxEntries: 800,
    endsLabel: 'Closed 6 days ago',
    winner: '*****MJK',
    image: './media/card-ticket.jpg',
  },
  {
    id: 'raf-7',
    title: 'Pro Esports Peripheral Pack',
    prizeValue: '$410 Value',
    status: 'Ended',
    ticketCost: 350,
    totalEntries: 600,
    maxEntries: 600,
    endsLabel: 'Closed 11 days ago',
    winner: '*****ZEE',
    image: './media/card-peripherals.jpg',
  },
  {
    id: 'raf-8',
    title: 'Lowstack Championship Arena Pass',
    prizeValue: 'VIP Access',
    status: 'Ended',
    ticketCost: 500,
    totalEntries: 450,
    maxEntries: 450,
    endsLabel: 'Closed 2 weeks ago',
    winner: '*****DRA',
    image: './media/card-arena.jpg',
  },
];

export const INITIAL_CHALLENGES: ChallengeItem[] = [
  {
    id: 'ch-1',
    title: 'Fade Karambit Unbox Hunt',
    status: 'Active',
    crateName: 'Ultraviolet Cyber Crate',
    targetItem: 'Crimson Fade Karambit (0.01 Float)',
    reward: '$500 Bounty',
    rules: 'First verified community member to unbox the target tier during this week’s stream window.',
    image: './media/hero-karambit.jpg',
  },
  {
    id: 'ch-2',
    title: 'Carbon Sport Gloves Pull',
    status: 'Active',
    crateName: 'Neon Armory Box',
    targetItem: 'Magenta Carbon Gloves (FN)',
    reward: '$350 Bounty',
    rules: 'Submit your round replay ID in Discord #challenge-claims within 24 hours of hitting.',
    image: './media/hero-gloves.jpg',
  },
  {
    id: 'ch-3',
    title: 'Zero-Death Clutch Highlight',
    status: 'Active',
    crateName: 'Community Lobby Cup',
    targetItem: '1v4 Ace Clip on Stream',
    reward: '5,000 Club PTS',
    rules: 'Clip must be recorded in Friday night subscriber lobbies and voted top clip in chat.',
    image: './media/hero-rifle.jpg',
  },
  {
    id: 'ch-4',
    title: 'Obsidian Tome Collector Drop',
    status: 'Active',
    crateName: 'Midnight Vault Series',
    targetItem: 'Mythic Obsidian Grimoire',
    reward: '$250 Bounty',
    rules: 'Open using active code VEXEN and share screenshot proof with timestamp.',
    image: './media/hero-tome.jpg',
  },
  {
    id: 'ch-5',
    title: 'Back-to-Back Crate Hit',
    status: 'Ended',
    crateName: 'StackDrop Prime Box',
    targetItem: '2x Epic Pulls In A Row',
    reward: '$400 Bounty',
    rules: 'Claimed live during Saturday late-night stream.',
    claimedBy: '*****OOM',
    image: './media/card-crate.jpg',
  },
  {
    id: 'ch-6',
    title: 'Arena Duel 5-Win Streak',
    status: 'Ended',
    crateName: 'Lowstack Duel Bracket',
    targetItem: '5 Consecutive Arena Wins',
    reward: '8,000 Club PTS',
    rules: 'Verified by bracket admin in Season 04 Finals.',
    claimedBy: '*****KAI',
    image: './media/hero-emblem.jpg',
  },
  {
    id: 'ch-7',
    title: 'Speedrun Hardware Trivia',
    status: 'Ended',
    crateName: 'Live Chat Event',
    targetItem: '10/10 Trivia Streak',
    reward: 'Custom 65% Board',
    rules: 'Completed during the 50k follower celebration stream.',
    claimedBy: '*****RAY',
    image: './media/card-keyboard.jpg',
  },
  {
    id: 'ch-8',
    title: 'Golden Ticket Vault Clear',
    status: 'Ended',
    crateName: 'Vault Finale',
    targetItem: 'Clear Tier-5 Milestone',
    reward: '$300 Bounty',
    rules: 'Wrapped up at month close with verified leaderboard log.',
    claimedBy: '*****SOV',
    image: './media/card-vault.jpg',
  },
];

export const YOUTUBE_HIGHLIGHTS: VideoHighlight[] = [
  {
    id: 'yt-1',
    title: 'UNBOXING 100 ARMORED CYBER CRATES ON STREAM — INSANE ENDING',
    views: '48.2K views',
    duration: '14:28',
    published: '2 days ago',
    image: './media/card-crate.jpg',
    platform: 'YouTube',
  },
  {
    id: 'yt-2',
    title: 'BUILDING THE ULTIMATE $8,000 SUBSCRIBER DESK SETUP GIVEAWAY',
    views: '62.9K views',
    duration: '18:05',
    published: '6 days ago',
    image: './media/card-setup.jpg',
    platform: 'YouTube',
  },
  {
    id: 'yt-3',
    title: 'SEASON 04 CREATOR CUP FINALS — LAST-MINUTE RANK #1 STEAL',
    views: '39.4K views',
    duration: '11:42',
    published: '1 week ago',
    image: './media/card-arena.jpg',
    platform: 'YouTube',
  },
  {
    id: 'yt-4',
    title: 'TESTING CUSTOM 65% KEYBOARDS FOR THE COMMUNITY STORE DROP',
    views: '27.8K views',
    duration: '09:54',
    published: '2 weeks ago',
    image: './media/card-keyboard.jpg',
    platform: 'YouTube',
  },
  {
    id: 'yt-5',
    title: 'MIDNIGHT VAULT CHALLENGE: 5 HOURS UNTIL SOMEONE HITS THE BOUNTY',
    views: '54.1K views',
    duration: '21:16',
    published: '3 weeks ago',
    image: './media/card-vault.jpg',
    platform: 'YouTube',
  },
];

export const KICK_CLIPS: VideoHighlight[] = [
  {
    id: 'kc-1',
    title: 'CHAT GOES CRAZY AFTER BACK-TO-BACK FADE PULL',
    views: '14.6K views',
    duration: '0:48',
    published: '18 hours ago',
    image: './media/hero-karambit.jpg',
    platform: 'Kick',
  },
  {
    id: 'kc-2',
    title: 'SUBSCRIBER WINS CUSTOM HEADSET ON FINAL RAFFLE TICKET',
    views: '9.8K views',
    duration: '0:36',
    published: '2 days ago',
    image: './media/card-headset.jpg',
    platform: 'Kick',
  },
  {
    id: 'kc-3',
    title: '1V4 CLUTCH IN FRIDAY VIEWER LOBBY FOR 5,000 CLUB POINTS',
    views: '18.3K views',
    duration: '0:59',
    published: '4 days ago',
    image: './media/hero-rifle.jpg',
    platform: 'Kick',
  },
  {
    id: 'kc-4',
    title: 'LIVE STUDIO DESK TOUR & NEXT MONTH RACE REVEAL',
    views: '11.2K views',
    duration: '0:52',
    published: '5 days ago',
    image: './media/card-desk.jpg',
    platform: 'Kick',
  },
];

export const LEADERBOARD_NOTICES = [
  {
    title: 'How points and leaderboard positions are calculated',
    body: 'Leaderboard standings update automatically every 15 minutes from eligible community activity linked under code VEXEN or LOWSTACK. In this portfolio demonstration, all figures and standings are fictional showcase data.',
  },
  {
    title: 'Eligibility, verification & payout window',
    body: 'Top 10 finishers are verified via Discord handle matching within 48 hours of each cycle closing. No real-money deposits, betting, or paid entry fees are processed on this demonstration site.',
  },
  {
    title: 'Fair-play & anti-abuse guidelines',
    body: 'Duplicate accounts, automated scripts, or artificial activity cycling are disqualified from community leaderboards and raffle pools to keep races fair for genuine viewers.',
  },
];
