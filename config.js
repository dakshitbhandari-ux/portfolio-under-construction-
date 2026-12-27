/**
 * PixelhausGoat — Centralized Editable Configuration
 * Edit contact details, availability, projects, case studies, services,
 * verified tech stack, and FAQ copy here without touching layout logic.
 */
window.PIXELHAUS_CONFIG = {
  brand: {
    name: 'PixelhausGoat',
    monogram: 'PHG',
    owner: 'Dakshit Bhandari',
    tagline: 'Pixels That Hit Different.',
    domain: 'dakshit.xyz',
    canonicalUrl: 'https://dakshit.xyz/',
  },

  // Toggle `show: true` once you want a live availability badge displayed in the hero & contact section.
  availability: {
    show: false,
    status: 'Open for Commissions',
    label: 'Available for select custom web & leaderboard projects',
  },

  // Verified live contact destinations (preserved verbatim).
  contact: {
    email: 'dakshitunoffical@gmail.com',
    instagram: 'https://www.instagram.com/pixelhausgoat/',
    instagramHandle: '@pixelhausgoat',
    defaultSubject: 'Project Enquiry — PixelhausGoat',
    // Future channels (set URL & enabled: true when ready to display publicly).
    optionalChannels: [
      { id: 'discord', label: 'Discord', value: '', url: '', enabled: false },
      { id: 'telegram', label: 'Telegram', value: '', url: '', enabled: false },
      { id: 'github', label: 'GitHub', value: '', url: '', enabled: false },
      { id: 'domain-email', label: 'Custom Email', value: '', url: '', enabled: false },
    ],
  },

  // Verified projects shown in Selected Work & accessible Case Study modal.
  projects: [
    {
      id: 'novawave',
      index: '01',
      title: 'NovaWave',
      subtitle: 'The Creator Club',
      category: 'Creator Rewards Platform',
      badge: 'Concept Project',
      featured: true,
      accent: '#2077F8',
      accentText: '#60A5FA',
      accentSoft: 'rgba(32, 119, 248, 0.16)',
      liveUrl: 'https://dakshit.xyz/projects/novawave/index.html',
      description:
        'An interactive creator rewards platform featuring community leaderboards, mini-games, VIP progression and an integrated community chat experience.',
      tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      desktopWebp: 'assets/novawave-thumbnail.webp',
      desktopWebpSmall: 'assets/novawave-thumbnail-800.webp',
      desktopFallback: 'assets/novawave-thumbnail.jpg',
      mobileWebp: 'assets/novawave-mobile.webp',
      desktopAlt: 'NovaWave creator rewards platform desktop interface showing leaderboard prize pools, hero hub, and community chat sidebar',
      mobileAlt: 'NovaWave mobile interface showing stacked prize pool cards, creator hero, and collapsible navigation controls',
      caseStudy: {
        overview:
          'NovaWave is a self-initiated multi-view creator rewards hub concept designed to show how streamers and gaming communities can unify seasonal leaderboards, prize tracking, loyalty progression, and interactive entertainment inside one cohesive dark-mode workspace.',
        disclosure:
          'Concept project using fictional participants, virtual community points, and client-side localStorage persistence. No real-money gambling, deposits, live backend APIs, external authentication, or payment processing are connected.',
        objectives: [
          'Structure a dense feature set (leaderboards, rewards, raffles, schedule, bonus hunts, mini-games, chat) inside a calm, navigable 3-column application shell.',
          'Deliver immediate interactive feedback with persistent demo state across page refreshes without requiring a backend.',
          'Provide keyboard-first navigation across views, modals, and 10 interactive arcade/strategy modules.',
        ],
        audience:
          'Online gaming creators, streaming communities, esports clubs, and brands exploring custom loyalty or competition hubs.',
        role: 'UI/UX Design, Brand Direction, Frontend Architecture & Interactive Prototyping',
        features: [
          'Collapsible 3-column workspace shell with left navigation drawer, center hub canvas, and toggleable community chat sidebar',
          'Global Cmd/Ctrl + K command palette for instant quick-jumping between sections and mini-games',
          'Seasonal weekly/monthly leaderboards, VIP rank rewards ladder, Wheel Jackpot, Spank the Bank, Bonus Hunts, and Raffles',
          '10 playable frontend Originals modules: Dice, Mines, Blackjack, Plinko, Keno, Aviator, Tower, Snake, Limbo, and Coin Flip',
          'Member Hub & Admin Console views supporting local demo CRUD updates for participants, rewards, and raffles',
          'Integrated toast notification feedback and mobile-responsive slide-over drawers',
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Lucide Icons', 'localStorage API'],
        designDecisions: [
          'Deep navy-slate canvas with electric blue (#2077F8) reserved strictly for primary actions and active navigation cues so numeric pools and ranks stay scannable.',
          'Shared PlatformContext state layer decouples view logic from mock data, keeping the UI structured for a future backend API integration.',
          'Compact top prize-pool summary bar keeps the two flagship seasonal totals visible above the fold on both desktop and mobile.',
        ],
        challenges: [
          {
            title: 'Managing complex cross-view state cleanly',
            solution:
              'Centralized competition settings, participants, rewards, raffles, winners, and toast alerts inside a typed React Context backed by versioned localStorage (`novawave_demo_state_v3`) so demo edits persist reliably across reloads.',
          },
          {
            title: 'Keeping 26 views discoverable without cluttering the header',
            solution:
              'Paired a collapsible responsive sidebar (switching cleanly between desktop dock and mobile drawer) with a keyboard-triggered Cmd/Ctrl + K command palette.',
          },
          {
            title: 'Honest separation of arcade UI and real-money flows',
            solution:
              'Framed all mini-games, demo points, and rain pool controls around fictional community points with clear in-app indicators and zero payment collection.',
          },
        ],
        simulationNote: {
          simulated: [
            'All leaderboard standings, chat messages, raffle entries, and prize pool totals',
            'Demo login / Member & Admin dashboards (persisted locally in browser storage)',
            'All 10 Originals mini-games and RNG reveals run client-side on fictional points',
          ],
          ready: [
            'Responsive React + TypeScript component architecture and typed data interfaces',
            'Accessible navigation patterns, keyboard command palette, and toast system',
            'Clean Vite static production build ready to pair with real authenticated APIs',
          ],
        },
      },
    },
    {
      id: 'kairo',
      index: '02',
      title: 'Kairo',
      subtitle: 'Stream & Race Hub',
      category: 'Streaming & Community Platform',
      badge: 'Concept Project',
      featured: false,
      accent: '#53FC18',
      accentText: '#63FF28',
      accentGold: '#EDCF77',
      accentSoft: 'rgba(83, 252, 24, 0.14)',
      liveUrl: 'https://dakshit.xyz/projects/kairo/index.html',
      description:
        'An immersive streaming community website featuring a custom illustrated avatar, interactive 3D elements and competitive monthly leaderboards.',
      tags: ['React', 'TypeScript', 'Vite', 'SVG', '3D UI'],
      desktopWebp: 'assets/kairo-thumbnail.webp',
      desktopWebpSmall: 'assets/kairo-thumbnail-800.webp',
      desktopFallback: 'assets/kairo-thumbnail.jpg',
      mobileWebp: 'assets/kairo-mobile.webp',
      desktopAlt: 'Kairo streaming community website desktop view showing noir-emerald hero, brush title, and interactive 3D showcase console',
      mobileAlt: 'Kairo mobile view showing brush typography, Kick stream CTA, monthly race card, and illustrated avatar console',
      caseStudy: {
        overview:
          'Kairo is a self-initiated creator broadcast hub pairing a noir-emerald and champagne-gold editorial palette with an interactive 3D hardware-inspired showcase console built around a custom illustrated character avatar.',
        disclosure:
          'Concept project showcasing visual design, motion, and front-end engineering. Race standings, crew data, rewards, and signup flows are static demo simulations with no live streaming API, backend auth, or real-money payouts.',
        objectives: [
          'Replace generic dark SaaS hero boxes with a signature illustrated centerpiece that responds naturally to pointer movement.',
          'Give creator typography authentic texture and edge character while staying crisp and legible across devices.',
          'Present monthly race standings, crew roster cards, sprint leaderboards, and rewards tiers as distinct navigable views.',
        ],
        audience:
          'Solo streamers, Kick/YouTube creators, squad communities, and talent agencies looking for bespoke creator landing hubs.',
        role: 'Art Direction, UI/UX Design, Custom SVG Effects & Frontend Engineering',
        features: [
          'Interactive 3D pointer-tracking showcase console rotating through Stream, Race, and Rewards slides with pause/manual controls',
          'Pointer-reactive specular glass glare synced across the beveled hardware screen',
          'Custom SVG fractal-noise rough brush-edge filter (`feTurbulence` + `feDisplacementMap`) applied to display headings',
          'Dedicated views for Home, The Crew, Rewards, Monthly Leaderboard, and Sprint Vault',
          'One-click creator code copy action with instant toast notification feedback',
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'SVG Filters', 'CSS 3D Transforms'],
        designDecisions: [
          'Noir-emerald base (#030C0B) paired with muted sage body copy (#B5C4BD), champagne gold numerals (#EDCF77), and Kick green (#53FC18) restricted to key stream actions.',
          'Compressed italic display numerals with hard offset 3D shadows communicate race stakes quickly without neon clutter.',
          'Subtle auto-rotating console pauses automatically whenever the visitor interacts with slides or opens stream preview mode.',
        ],
        challenges: [
          {
            title: 'Delivering tactile 3D tilt without heavy WebGL overhead',
            solution:
              'Used normalized cursor coordinates mapped to constrained CSS `rotateX`/`rotateY` transforms (`±9°`/`±11°`) plus a radial gradient glare layer, avoiding Three.js bundle weight.',
          },
          {
            title: 'Organic hand-brushed headline texture at any zoom level',
            solution:
              'Built a reusable zero-height inline SVG filter (`#creator-brush-edge`) using `feTurbulence` and `feDisplacementMap` so display lettering stays vector-crisp.',
          },
          {
            title: 'Balancing visual drama with mobile usability',
            solution:
              'Simplified console height and converted navigation cleanly into a horizontal scrollable tab strip so mobile visitors reach stream CTAs and race standings immediately.',
          },
        ],
        simulationNote: {
          simulated: [
            'Monthly race and sprint standings, crew stats, and reward tiers are fictional mock records',
            'Signup modal and stream watch preview operate locally without real accounts or live video APIs',
          ],
          ready: [
            'Lightweight GPU-friendly 3D perspective console and slide controller',
            'Multi-view navigation shell ready to hydrate from live CMS or leaderboard endpoints',
            'Mobile-first spacing and crisp high-contrast color tokens',
          ],
        },
      },
    },
    {
      id: 'lowstack',
      index: '03',
      title: 'Vexen Lowstack',
      subtitle: 'Offers, Races & Store Hub',
      category: 'Creator Rewards & Leaderboard Hub',
      badge: 'Concept Project',
      featured: false,
      accent: '#7C3AED',
      accentText: '#C4B5FD',
      accentSecondary: '#8C0A52',
      accentSoft: 'rgba(124, 58, 237, 0.16)',
      liveUrl: 'https://dakshit.xyz/projects/lowstack/index.html',
      description:
        'A futuristic creator platform featuring animated leaderboards, interactive collectibles, a community points store and weekly challenges.',
      tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
      desktopWebp: 'assets/lowstack-thumbnail.webp',
      desktopWebpSmall: 'assets/lowstack-thumbnail-800.webp',
      desktopFallback: 'assets/lowstack-thumbnail.jpg',
      mobileWebp: 'assets/lowstack-mobile.webp',
      desktopAlt: 'Vexen Lowstack desktop hero showing floating 3D gaming collectibles, stacked mascot wordmark, and ultraviolet aesthetic',
      mobileAlt: 'Vexen Lowstack mobile view showing responsive floating collectibles, condensed wordmark, and dual CTAs',
      caseStudy: {
        overview:
          'Vexen Lowstack is a self-initiated six-view creator rewards hub built around pitch-black surfaces, split-tone ultraviolet/magenta cards, floating 3D collectibles, and a fully interactive client-side points economy.',
        disclosure:
          'Concept project using fictional partner codes, mock leaderboard cycles, and virtual points wallets. No real-money deposits, wagering, paid raffles, or external e-commerce transactions are performed.',
        objectives: [
          'Craft a high-impact dark ultraviolet visual identity combining condensed display headers (`Bebas Neue`) with clean geometric UI copy (`Outfit`).',
          'Demonstrate end-to-end interactive flows across 6 views: Offers, Leaderboards, Store, Raffles, Challenges, and Video Highlights.',
          'Keep floating hero collectibles theatrical on desktop without blocking text or overflowing on small mobile screens.',
        ],
        audience:
          'Gaming creators, giveaway hosts, merchandise/peripherals communities, and sponsor-driven creator networks.',
        role: 'Brand Concept, UI/UX Design, Art Asset Direction & Frontend Engineering',
        features: [
          'Hero stage with custom peeking mascot SVG mark and 6 floating 3D collectible visuals using subtle CSS keyframe motion',
          '2-tier Leaderboard switcher (Creator Cup vs Crate Drops) with sponsor toggles, Current/Previous period views, glowing #1–#3 podium cards, and ticking countdown',
          'Filterable Partner Offers hub with category tabs, search, featured spotlight card, and one-click promo code copying',
          'Points Store with search, Redeemable filter, category/sort dropdowns, and live stock/balance deductions',
          'Raffles & Challenges tabs with Ongoing/Active filtering, ticket counters, and bounty claim submission modal',
          'Horizontal video highlights carousel and stream clips strip with preview modal',
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS v4', 'Lucide Icons', 'CSS Keyframes'],
        designDecisions: [
          'Signature two-band split-tone cards pair dark upper media chambers with subtle ultraviolet or magenta lower footers separated by hairline borders for crisp visual rhythm.',
          'Unique SVG gradient IDs via React `useId()` prevent clipping/fill collisions across header and footer instances of the brand mark.',
          'Consistent masked username formatting and tabular numeric styling align dense prize and point columns cleanly.',
        ],
        challenges: [
          {
            title: 'Preventing floating hero collectibles from obscuring mobile copy',
            solution:
              'Hidden mid-row ornaments below `sm` breakpoints and shifted outer floating assets with viewport-scaled widths so the wordmark and both CTAs stay clear at 390px.',
          },
          {
            title: 'Keeping Store, Raffles, and Wallet state synchronized',
            solution:
              'Lifted session user balance, store inventory counts, raffle ticket counts, and submitted challenge IDs to the top-level React state so every redemption updates the navbar balance and card stock immediately.',
          },
          {
            title: 'Accessible form controls and honest disclosure',
            solution:
              'Added explicit labels, IDs, and names to filter/search fields and clearly documented the demo-only nature of points, codes, and claims in the footer and modals.',
          },
        ],
        simulationNote: {
          simulated: [
            'Demo login seeds a virtual 24,500-point balance in React session state (no real authentication)',
            'All store orders, raffle ticket entries, promo codes, and bounty claims are client-side simulations',
            'Leaderboard cycles, partner offers, and video view counts use fictional placeholder records',
          ],
          ready: [
            'Complete 6-view SPA layout with responsive drawers, modals, filters, and accordions',
            'Modular typed data structures ready for connection to live APIs or headless CMS sources',
            'Optimized media sizing and clean relative-path Vite build',
          ],
        },
      },
    },
    {
      id: 'clashframe',
      index: '04',
      title: 'CLASHFRAME',
      subtitle: 'Clip Battle Arena Platform',
      category: 'Esports Clip Competition Platform',
      badge: 'Concept Project',
      featured: true,
      accent: '#FF5722',
      accentText: '#FF8A00',
      accentSecondary: '#00D9FF',
      accentSoft: 'rgba(255, 87, 34, 0.16)',
      liveUrl: 'https://dakshit.xyz/projects/clashframe/index.html',
      description:
        'An esports-inspired clip battle arena featuring an animated 3D championship trophy, 12 procedural 720p gameplay clips with SFX, single-source tournament brackets, Creator Control Room, and transparent OBS overlays.',
      tags: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Supabase SQL'],
      desktopWebp: 'assets/clashframe-thumbnail.webp',
      desktopWebpSmall: 'assets/clashframe-thumbnail-800.webp',
      desktopFallback: 'assets/clashframe-thumbnail.jpg',
      mobileWebp: 'assets/clashframe-mobile.webp',
      desktopAlt: 'CLASHFRAME esports clip battle arena desktop view showing angular Anton typography, orange and cyan accents, live feed ticker, and animated 3D golden championship trophy',
      mobileAlt: 'CLASHFRAME mobile interface showing responsive headline, Viewer role controls, CTA stack, and 3D championship trophy',
      caseStudy: {
        overview:
          'CLASHFRAME is a self-initiated esports broadcast and community clip competition platform where creators organize head-to-head video battles, run single-elimination tournaments, inspect 3D trophies, manage live overlays, and let audiences vote inside an arena interface.',
        disclosure:
          'Concept project running in client-side Demo Mode with fictional competitors, procedural gameplay clips, and browser localStorage persistence (clashframe_demo_state_v4). No real-money wagering, deposits, or live backend database are connected in the hosted preview.',
        objectives: [
          'Build an authentic esports broadcast identity powered by angular panels, industrial grids, Anton display type, and opposing Orange vs. Blue team polarity.',
          'Deliver a complete end-to-end competition lifecycle — from 5-step creation wizard and dual-player voting to reconciled brackets, rankings, trophies, and OBS overlays.',
          'Keep default visitors safely in Viewer Mode while offering optional Creator and Moderator demo perspectives without exposing developer jargon.',
        ],
        audience:
          'Streamers, gaming creators, esports organizers, and community managers looking for interactive clip battle hubs and broadcast overlays.',
        role: 'Product Architecture, Esports UI/UX Design, 3D Trophy Integration & Full-Stack Frontend Engineering',
        features: [
          'Animated `ClashFrame.glb` 3D championship trophy with Victory animation, dual orange/cyan PMREM studio lighting, drag-to-rotate, fullscreen Inspect mode, and PNG fallback',
          '12 distinct procedural 720p H.264 gameplay clips with extracted posters, WebVTT captions, and muxed procedural AAC sound effects (muted by default)',
          'Cinematic head-to-head Battle Arena with synced opposing-player auto-pause, Cinema Mode, mobile clip switcher, and 5 consistent battle states (`scheduled`, `active`, `completed`, `draw`, `cancelled`)',
          'Single-source tournament bracket engine (`tournamentEngine.ts`) supporting 4/8/16/32 teams with full non-truncated round labels, zoom/pan, and verified winner advancement',
          '16 fictional competitors with custom illustrated SVG avatars, searchable Community Rankings, and a Trophy Room with 6 distinct 3D trophy geometries',
          '5-step Host a Battle creation wizard with live preview, Creator Control Room analytics, and transparent OBS Overlay Studio supporting `1920×1080` and `1280×720` previews',
        ],
        stack: ['React 19', 'TypeScript', 'Vite', 'Three.js', 'Tailwind CSS v4', 'Supabase SQL (Migrations)'],
        designDecisions: [
          'Native Three.js + GLTFLoader with PMREM 8-panel studio lighting renders the supplied `ClashFrame.glb` faithfully on a transparent background while capping DPR on mobile.',
          'All match records, vote counts, advancing winners, rankings, and trophy totals derive from one authoritative dataset so battle pages, brackets, dashboards, and overlays never drift.',
          'Public UI copy replaces internal database jargon with clear viewer-facing language (`One vote per participant`, `Battle started`, `Voting ends in`).',
        ],
        challenges: [
          {
            title: 'Eliminating bracket and battle data drift',
            solution:
              'Replaced hardcoded bracket overrides with a single-source `tournamentEngine.ts` + auto-reconciling demo store (`clashframe_demo_state_v4`). Verified across 9/9 automated logic tests simulating 4/8/16/32-team tournaments, draws, duplicate votes, double-advancement guards, and refresh persistence.',
          },
          {
            title: 'Replacing abstract placeholders with real moving footage',
            solution:
              'Generated 12 distinct 720p procedural 3D gameplay clips matching their titles and categories, complete with poster frames, WebVTT captions, and original procedural AAC SFX audio tracks that remain muted until toggled.',
          },
          {
            title: 'Keeping the 3D hero trophy responsive without blocking mobile controls',
            solution:
              'Integrated the embedded `Victory` clip with clean Play/Pause and fullscreen Inspect controls anchored off the trophy rim on mobile, DPR clamping (`1.35×`), and an automatic static PNG fallback if WebGL is unavailable.',
          },
        ],
        simulationNote: {
          simulated: [
            'Demo Mode runs locally in localStorage with 16 fictional competitors, simulated vote histories, and role switching (Viewer / Creator / Moderator)',
            'Procedural gameplay clips stand in for user-uploaded creator footage; no external media servers or live viewer WebSockets are connected',
            'OBS overlay settings synchronize locally in browser storage rather than across separate devices in the hosted demo',
          ],
          ready: [
            'Supabase PostgreSQL schema and SQL migrations (001–003) prepared with RLS policies, unique vote constraints, cancelled status support, and DB double-advance guards',
            'Automated tournament logic verification suite (npm test) passing 9/9 simulations across 4–32 competitor brackets',
            'Relative-path Vite build deployed cleanly under /projects/clashframe/ with transparent OBS overlay routes',
          ],
        },
      },
    },
  ],

  // 5 Services advertised honestly (no fake pricing or guaranteed timelines).
  services: [
    {
      num: '01',
      id: 'custom-website',
      title: 'Custom Website Development',
      short:
        'Responsive, custom-built websites tailored to your brand, audience and business objectives.',
      details:
        'Built from scratch with semantic HTML, clean responsive CSS, and modern JavaScript/React where interactivity adds value — no bloated page builders or cookie-cutter templates.',
      icon: 'code',
      enquiryTopic: 'Custom Website Development',
    },
    {
      num: '02',
      id: 'creator-platforms',
      title: 'Creator & Streamer Platforms',
      short:
        'Personalised creator websites featuring streaming content, community pages, announcements and promotional sections.',
      details:
        'Branded hubs for streamers and content creators covering highlights, schedule cards, partner offers, community raffles, and custom character-led hero experiences.',
      icon: 'broadcast',
      enquiryTopic: 'Creator & Streamer Platform',
    },
    {
      num: '03',
      id: 'leaderboard-dev',
      title: 'Leaderboard Development',
      short:
        'Custom leaderboard interfaces, competition rankings, reward displays and configurable competition pages.',
      details:
        'Podium layouts, tabular rankings, countdown timers, period toggles, sponsor switchers, search/sort controls, and clean data structures prepared for authorised API feeds.',
      icon: 'trophy',
      enquiryTopic: 'Leaderboard Development',
    },
    {
      num: '04',
      id: 'ui-ux-design',
      title: 'UI/UX & Interactive Design',
      short:
        'Modern website interfaces, custom visual identities, interactive components and engaging user experiences.',
      details:
        'Cohesive design systems, typography hierarchy, dark-mode palettes, micro-interactions, accessible modals/accordions, and mobile-first responsive layouts with personality.',
      icon: 'sparkles',
      enquiryTopic: 'UI/UX & Interactive Design',
    },
    {
      num: '05',
      id: 'maintenance',
      title: 'Website Maintenance',
      short:
        'Ongoing website updates, leaderboard management, content changes, performance improvements and technical maintenance.',
      details:
        'Regular content refreshes, cycle resets, UI fixes, image/font optimization, cross-device checks, and technical upkeep so your site stays sharp after launch.',
      icon: 'wrench',
      enquiryTopic: 'Website Maintenance',
    },
  ],

  // 4-step process timeline.
  process: [
    {
      num: '01',
      title: 'Discovery',
      description: 'Understanding your brand, requirements, audience and goals.',
    },
    {
      num: '02',
      title: 'Design',
      description: 'Creating the visual direction, layout and user experience.',
    },
    {
      num: '03',
      title: 'Development',
      description: 'Building the responsive website and implementing its interactive features.',
    },
    {
      num: '04',
      title: 'Launch & Support',
      description: 'Testing, deployment and optional ongoing maintenance.',
    },
  ],

  // Verified technologies genuinely used in this repository & subprojects (zero fake ratings).
  // Design tools (Figma, Photoshop, After Effects) are listed as optional commented entries below
  // until you confirm you want them displayed publicly.
  techStack: [
    { id: 'html5', name: 'HTML5', role: 'Semantic Markup' },
    { id: 'css3', name: 'CSS3', role: 'Layout & Motion' },
    { id: 'javascript', name: 'JavaScript', role: 'Interactivity' },
    { id: 'react', name: 'React', role: 'Component UI' },
    { id: 'typescript', name: 'TypeScript', role: 'Type Safety' },
    { id: 'tailwind', name: 'Tailwind CSS', role: 'Utility Styling' },
    { id: 'vite', name: 'Vite', role: 'Fast Builds' },
    { id: 'github', name: 'GitHub', role: 'Version & Pages' },
    // Optional design tools (uncomment once confirmed):
    // { id: 'figma', name: 'Figma', role: 'UI Systems' },
    // { id: 'photoshop', name: 'Photoshop', role: 'Asset Editing' },
    // { id: 'aftereffects', name: 'After Effects', role: 'Motion Design' },
  ],

  // 8 honest client FAQs (no invented prices, timelines, or guarantees).
  faqs: [
    {
      q: 'What types of websites do you build?',
      a: 'I build custom portfolio websites, creator and streamer hubs, community platforms, interactive leaderboard pages, rewards interfaces, and modern business landing pages tailored around your brand identity.',
    },
    {
      q: 'Can you create a custom leaderboard for my community?',
      a: 'Yes. I design and build custom leaderboard interfaces with podium layouts, period toggles, countdown timers, search/sorting, and reward breakdowns. Live automated tracking depends on authorised data access or an API/backend setup provided for your competition.',
    },
    {
      q: 'Can you redesign my existing website?',
      a: 'Yes. I can audit your current site for visual consistency, mobile responsiveness, accessibility, and performance, then redesign and rebuild the front end while keeping your existing working links and content intact.',
    },
    {
      q: 'How much does a website cost?',
      a: 'Pricing depends on project scope — factors such as page count, custom artwork or motion requirements, interactive features, and whether backend/API integration is needed. Share a quick summary via email or Instagram DM and I will provide a clear quote for your scope.',
    },
    {
      q: 'How long does development take?',
      a: 'Development timelines depend on complexity, feedback turnaround, and asset readiness. A focused landing page moves faster than a multi-view creator platform. Once we review requirements during Discovery, I will outline realistic milestones before work starts.',
    },
    {
      q: 'Do you provide website maintenance?',
      a: 'Yes. Optional ongoing maintenance is available for content updates, leaderboard cycle swaps, layout adjustments, performance tuning, and general bug fixes after launch.',
    },
    {
      q: 'Can you integrate third-party APIs?',
      a: 'Yes, where supported. External integrations depend on API availability, authorised access keys, rate limits, and each provider’s terms and technical requirements. We confirm feasibility during Discovery before committing to any integration.',
    },
    {
      q: 'How can I start a project?',
      a: 'Email dakshitunoffical@gmail.com with a short note about what you want to build (or use the project enquiry builder in the Contact section), or send a DM to @pixelhausgoat on Instagram. From there we align on scope, references, and next steps.',
    },
  ],
};
