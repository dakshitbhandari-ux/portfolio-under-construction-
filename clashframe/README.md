# CLASHFRAME — Esports Clip-Battle Competition Platform

> **Every Moment Deserves an Arena.**
> Concept & Engineering by **PixelhausGoat — Dakshit Bhandari**

CLASHFRAME is an independent, interactive esports creator competition platform where streamers and communities submit clips, run single-elimination brackets (4 / 8 / 16 / 32 seeds), host head-to-head voting battles with synchronized OBS browser-source overlays, inspect procedural 3D metallic trophies, and track seasonal rankings using community points — strictly with **no gambling, deposits, wagering, or real-money mechanics**.

---

## Architecture & Directory Layout

- **Source code:** `clashframe/` (React 18, TypeScript strict, Vite 6, Tailwind CSS v4, React Router 6 `HashRouter`, Motion, GSAP, Three.js / React Three Fiber / Drei, Lucide React, Supabase JS v2)
- **Published static bundle:** `projects/clashframe/` (built with `base: './'` so it runs cleanly under `https://dakshit.xyz/projects/clashframe/` and any static subdirectory without SPA 404s)
- **Supabase backend migrations:** `clashframe/supabase/migrations/`
  - `001_initial_schema.sql` — 14 relational tables (`profiles`, `competitions`, `competition_members`, `clips`, `submissions`, `tournament_rounds`, `battles`, `tournament_matches`, `votes`, `achievements`, `user_achievements`, `notifications`, `overlay_settings`, `activity_logs`), PKs/FKs, `UNIQUE(battle_id, voter_id)` duplicate-vote guard, indexes, RLS policies, role helper, Realtime publication, and `clashframe-clips` storage bucket policies
  - `002_rpc_functions.sql` — `cast_vote` (deadline check, duplicate-vote constraint, burst rate limit 20/min, points grant) and `advance_match_winner` (transactional bracket advancement, draw handling, champion crowning)
  - `clashframe/supabase/seed.sql` — 6-badge achievements catalog
- **Environment example:** `clashframe/.env.example`

---

## Local Development & Build

```bash
cd clashframe
npm install
npm run dev       # starts Vite dev server
npm run build     # runs strict `tsc -b` + Vite production build -> dist/
```

To republish into the portfolio subdirectory:

```bash
rm -rf ../projects/clashframe && mkdir -p ../projects/clashframe && cp -R dist/. ../projects/clashframe/
```

---

## Demo Mode vs Connected Supabase Mode

| Capability | Demo Mode (No Env Vars — Current Preview) | Connected Mode (Supabase Env Configured) |
| --- | --- | --- |
| **Launch behavior** | Activates automatically with zero error banners | Connects to Supabase Auth, Postgres & Realtime |
| **Auth / Roles** | Isolated Demo role switcher (`Viewer`, `Creator`, `Moderator`, `Reset Demo`) | Passwordless Supabase Auth magic link + DB roles |
| **State persistence** | `localStorage` (`clashframe_demo_state_v2`) | PostgreSQL tables with Row Level Security |
| **Duplicate vote prevention** | Local guard per profile + battle (`UNIQUE` key mirror) | Database `UNIQUE(battle_id, voter_id)` + `cast_vote` RPC |
| **Live cross-tab / OBS sync** | `BroadcastChannel('clashframe_realtime_sync_v1')` + `storage` event | Supabase Realtime `postgres_changes` channel |
| **Clip uploads** | Format/size validation (MP4/WebM/MOV, 50 MB) + local sample playback | Access-controlled `clashframe-clips` storage bucket |
| **Telemetry / Rankings** | Clearly labeled fictional sample dataset (16 participants, 3 brackets) | Live database queries & aggregations |

### Connecting a Live Supabase Project

1. Create a Supabase project and run:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rpc_functions.sql`
   - `supabase/seed.sql`
2. Copy `.env.example` to `.env.local` inside `clashframe/`:
   ```env
   VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
   ```
   Never place a `service_role` key in frontend code or `.env` files shipped to browsers.
3. Rebuild (`npm run build`) and deploy `dist/`.

---

## Routes (`HashRouter` — Subdirectory & OBS Safe)

| Route | Purpose |
| --- | --- |
| `#/` | Cinematic arena hero with 3D metallic trophy, live ticker, featured clash & lifecycle |
| `#/battles` | Filterable head-to-head battles directory (Active / Scheduled / Completed) |
| `#/battles/:battleId` | Signature Battle Arena: dual players w/ opposing auto-pause, WebVTT captions, Cinema mode, animated `VS`, countdown, split voting bar, energy pulse, Moderator controls |
| `#/tournaments` | Single-elimination brackets (4 / 8 / 16 / 32 seeds), SVG paths, pan & zoom, mobile round tabs, match inspector, clip submission modal |
| `#/rankings` | Weekly / Monthly / All-Time / Most Wins / Most Active / Most Voted Clips, top-3 podium, search/sort table, points formula |
| `#/trophy-room` | Interactive 3D metallic trophy showcase (`gold`, `chrome`, `obsidian`, `orange`) & achievements catalog |
| `#/profile/:profileId` | Public creator profile, stats, trophies, badges, submitted clips & owner inline editing |
| `#/control` | Broadcast Control Room: Overview chart, Competitions, 4-step Tournament Wizard, Submissions queue, Live Battles, Community, Analytics, Stream Overlays customizer, Settings |
| `#/overlay/:competitionId` | Standalone transparent read-only OBS Browser Source (4 layouts, zero admin UI, live synced) |

---

## OBS Studio Setup

1. Open **Control Room → Stream Overlays**.
2. Pick a competition, layout (`Minimal Bottom Bar`, `Full Battle Overlay`, `Floating Scoreboard`, or `Winner Announcement`), colors, scale, opacity, position, and canvas preset (`1920×1080` or `1280×720`).
3. Click **Copy Overlay URL**.
4. In OBS Studio, add a **Browser** source, paste the URL, set width/height (`1920×1080` or `1280×720`), and leave custom CSS empty — `body.obs-transparent` renders a fully transparent background automatically.

---

## Ready-to-Add Portfolio Integration Snippet (`config.js`)

The existing portfolio files at the repo root were **left untouched**. When you are ready to feature CLASHFRAME as Project 04 on `dakshit.xyz`, append this object to `window.PIXELHAUS_CONFIG.projects` in `config.js`:

```js
{
  id: 'clashframe',
  index: '04',
  title: 'CLASHFRAME',
  subtitle: 'Esports Clip-Battle Arena',
  category: 'Creator Competition Platform',
  badge: 'Concept Project',
  featured: true,
  accent: '#FF5722',
  accentText: '#FF8A00',
  accentSoft: 'rgba(255, 87, 34, 0.16)',
  liveUrl: 'https://dakshit.xyz/projects/clashframe/index.html',
  description:
    'An interactive esports clip-battle platform featuring head-to-head voting arenas, 4–32 team single-elimination brackets, a procedural 3D trophy room, a Creator Control Room, and transparent live-synced OBS stream overlays.',
  tags: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Supabase SQL'],
}
```
