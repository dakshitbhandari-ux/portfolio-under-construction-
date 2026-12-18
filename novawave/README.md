# NOVAWAVE — The Creator Club

**Tagline:** *Compete. Earn Rewards. Level Up Together.*

A self-initiated, portfolio-grade **Creator Rewards & Community Leaderboard Platform** built with **React 19, TypeScript, Vite, Tailwind CSS v4, and Lucide Icons**.

> **Disclaimer:** This is a self-initiated portfolio concept and interactive UI demonstration, not a live gambling or real-money payment platform. All leaderboards, reward pools, prize claims, raffle entries, and admin mutations are simulated locally in the browser.

## Key Features
- **Responsive Navigation + Mobile Drawer:** Brand logo, smooth-scroll links, 1-click Demo Auth modal, Member Hub switcher, and Admin Demo toggle.
- **Hero & Live Featured Competition:** Season 04 Apex Cup live ticking countdown, fictional reward pool highlight, top-3 mini standings, and community stats.
- **Interactive Leaderboard:** Top 3 Gold/Silver/Bronze podium with entry animations, Weekly / Monthly / All-Time filters, 18 fictional participants, real-time username search, multi-column sorting, Load More pagination, and clickable participant breakdown modals.
- **Community Reward Pool / Jackpot:** Animated glowing progress bar, live snapshot countdown, reward distribution breakdown, and interactive contribution simulator.
- **Rewards & Prizes Vault:** Bespoke dark-studio product visuals, Available / Upcoming / Completed filters, full detail modal, and functional point-deducting demo claims.
- **Raffles & Giveaways:** Free simulation mode with clear disclaimer, entry weighting breakdown, and live entry counter synced to Member Hub & Activity Feed.
- **Recent Winners & Live Simulated Activity:** Transparent demo winner archive alongside a live-updating activity feed.
- **Member Dashboard (Demo):** Profile overview, live weekly rank, points balance, reward redemption history, toggleable connected creator accounts (Kick, Discord, Twitch, X), and persistent profile settings.
- **Admin Dashboard (Demo):** Separate management interface to edit competition pools, add/adjust/remove leaderboard competitors, publish rewards/giveaways, and reset demo data.
- **FAQ & Compliance Footer:** Animated accordion + Terms, Privacy, and Responsible-Play modals with 18+/jurisdiction notice.

## Local Development
```bash
cd novawave
npm install
npm run dev
```

## Production Build
```bash
cd novawave
npm run build
npm run preview
```

## Future Backend Integration (Supabase-Ready)
All domain models live in `src/types/index.ts`, initial seed data in `src/data/mockData.ts`, and state mutations in `src/context/PlatformContext.tsx`. To connect Supabase later, replace the `localStorage` persistence and mutation callbacks in `PlatformContext.tsx` with Supabase client queries against normalized `competitions`, `leaderboard_entries`, `rewards`, `raffles`, and `profiles` tables.
