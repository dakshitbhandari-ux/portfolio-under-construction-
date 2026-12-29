# Beyond the Iris — Overnight Development Progress

- **Session Start:** 2026-12-30 00:53 IST
- **Target Stop:** 2026-12-30 07:00 IST (or manual stop)
- **Branch:** `iris-overnight-dev` (rollback tag `portfolio-backup-pre-iris-v2` at `02b0cb7`; `main` untouched; `clashframe/` uncommitted work untouched)
- **Baseline Commit:** `793d8d1` (`feat(iris): V2 baseline — alive eye, Fit-Full video, PBR world, 2.5D fallback`)
- **External Reviewer Status:** Authorized ChatGPT browser/API integration is unavailable in this environment; using an independent fresh-context `iris-reviewer` subagent evaluating real captured screenshots. Zero external feedback fabricated.

## Priority Backlog (Living)

1. **[P0]** Full 7-viewport matrix + every-island inspection + independent V2 baseline review (Iteration 1)
2. **[P0]** Volumetric moonlight shafts, organic layered foliage cards (replace `IcosahedronGeometry` canopy blobs), sculpted jagged mountain ridges (replace `ConeGeometry` pyramids), stone/arch bevel craft, and dramatically denser multi-layer sparkling wildflowers (Iteration 2)
3. **[P0]** Full **Secret Ending** (all 5 fragments → silence audio, flowers/particles ascend, islands rearrange radially, giant celestial eye awakens, camera pulls far back revealing the entire dream universe inside the iris, blink back to homepage, persistent subtle universe reflection inside homepage eye after completion) (Iteration 3)
4. **[P1]** Location-specific storytelling & environmental identity: Origin floating memory wisps + richer bicycle/corridor, Archive curved glass portals & tinted floor pools, Workshop holographic blueprint rings & circuit plinth, Wishing Well rising lanterns & concentric basin ripples, Hidden Grotto bioluminescent mushrooms & overhanging rock arch, altitude/proximity spatial audio dynamics (Iteration 4)
5. **[P1]** Technical hardening: keyboard **focus trap** inside every in-world modal (`ui.ts`), rapid-click guard, Escape during every sub-phase, slow/failed asset resilience, **3×** enter/exit leak & JS heap profiling, `AudioContext` closed check on exit, full `prefers-reduced-motion` pass (Iteration 5)
6. **[P1–P2]** Independent reviewer re-scoring rounds, visual defect cleanup, final 7-viewport regression suite, morning comparison report (Iterations 6+)

## Iteration Log

### Iteration 1 — Baseline Audit & 7-Viewport Matrix (Completed `00:58 IST`)
- **Matrix Result:** `1920×1080`, `1440×900`, `1366×768`, `1024×768`, `430×932`, `390×844`, `375×667` — `0` console errors, `15 MB` JS heap, `hudOverflow: false` on 7/7, `savedAfterReload` persisted all 5 fragments.
- **Independent Reviewer (`iris-reviewer`) Baseline Score:** **2.9 / 10** avg across 14 inspectable categories (4 N/A: motion/FPS/audio/runtime not directly executed by reviewer).
- **Top Confirmed Defects Logged:**
  - `D1 [P0]` Mobile touch controls stayed hidden (`touchVisible: false`) on resize + desktop `"Double-click to lock view"` shown on `375×667`.
  - `D2 [P0]` `isl-05-clock.png` occluded by Workshop monitor backside & hijacked by `"Explore Skills & Services"`.
  - `D3 [P0]` `isl-09-astronaut.png` missing astronaut + stray sky ribbon.
  - `D4 [P0]` `isl-08-hidden-grotto.png` giant flat waterfall plane slicing across the moon.
  - `D5 [P0]` Systemic pitch-black `#000000` lighting crush across bike, trees, Wishing Well, Unknown Gate, rocks.
  - `D6 [P0]` Eye hover reticle brackets clipped at right viewport edge + zero subtle hover cue.
  - `D7 [P0]` Hard vertical pillarbox seams on desktop video + top/bottom bars on mobile video.
  - `D8 [P0]` Empty black entry frame with radial gradient banding & no micro-feedback/skip.
  - `D9–D18 [P1–P2]` Bloated mobile bokeh, `JavaScript`/`Tailwind CSS`/`5/5` toast HUD collisions, corrugated pipe bark & cracked icosphere canopy blobs, MS-Paint Archive frames & placeholder Workshop code bars, flat square pool & waterfall ribbon, flat octagon crystals & Sanctuary diamond, redundant double-stacked bottom hints, harsh rock speckles, pyramid mountain cones.

### Iteration 2 — Wave 1+2+3 Transformation & Independent Re-Review (Completed `01:07 IST`)
- **Commit (local):** pending after Iter 3 verification
- **Matrix Result:** `0` console errors, `4 MB` used JS heap, `touchVisible: true` on ALL 3 phone viewports (`430/390/375`), `brackets` unclipped (`1020..1363` inside `1440px`), `awakenedHero: true`.
- **Independent Reviewer (`iris-reviewer` #2) Score:** **2.5 / 10** avg (15 observable categories; caught **exact pixel regressions/defects** that automated metrics missed — massive value!).
- **Top Verified Defects Targeting Iteration 3:**
  - `TubeGeometry` swaps U & V → `barkTex` ran horizontally like corrugated dryer-hose; plus striped `rockTex` reused on Well/Gate/Pedestal.
  - Archive pedestal cones speared directly through all 3 project screens (`isl-03`).
  - `quantum-0..5` slabs hung directly above Hidden Grotto camera (`isl-08`), slicing across the moon.
  - Wrong HUD zone titles (`isl-05` said `THE WORKSHOP`, `isl-07` said `THE WISHING WELL`, `isl-09` said `HIDDEN GROTTO`) + stale toast inside Sanctuary (`isl-11`).
  - Stretched cyan `:focus-visible` oval slicing straight through `ENTER BEYOND THE IRIS` on return (`12`/`13`).
  - Grass stabbing through stepping stones & Sanctuary pedestal; Clock `VI` amputated & crystal overlapping hands (`isl-05`).
  - Sanctuary armillary ring clipping pedestal + hard iris backing circle + uniform spoke pattern (`isl-11`).
  - `vp-375x667.png` clipped welcome sign & hid title; desktop video feathered matte looked muddy olive.

### Iteration 3 — Precision Reality, Materials, Zone-State & Climax Polish (Completed `01:18 IST`)
- **Build:** `iris-world.js` `796K`, `iris-world.css` `12K`, `406ms`, `0` errors.
- **Matrix Result:** `15/17` screenshots captured in `iris-iter3/` (`task-2396` canceled at 3m waiting on SwiftShader `no-preference` video/Secret Ending; separate dedicated capture planned for Iter 4).
- **Independent Reviewer (`iris-reviewer` #3 `727b7e91`) Score:** **`3.3 / 10`** (**+0.8** vs Iter 2's `2.5 / 10`; 13 inspectable categories).
- **Confirmed Fixes:** Stretched cyan focus oval FIXED; Archive pedestal cones piercing screens FIXED; Hidden Grotto flat ceiling slab IMPROVED to rounded arch; muddy olive video matte neutralized.
- **Top Confirmed P0/P1 Targets for Iteration 4:**
  1. `STORAGE_KEY` TDZ bug in `iris-portal.js` preventing `iris-universe-awakened` resting eye persistence after reload; Escape support during 2.38s entry shot; `boundMouseUp` leak fix in `DreamWorld.ts`.
  2. Duplicate `.ph-bracket` CSS block in `styles.css` wiping `.ph-bracket--br` border-width to `0` (`00-eye-hover.png`) + centered CTA chevron + corneal catchlight/eyelid shadow.
  3. Desktop video pillarbox voids & bottom-left progress line leak → synchronized soft ambient blurred backdrop + soft horizontal mask + single clean progress hairline aligned inside video width.
  4. Mobile `375×667` clipping (`Welcome / behin`, bike/portal cut off, toast overlapping joystick/USE, giant bokeh blob, `44×44px` tap targets).
  5. **Real Waterfall & Grotto Curtain** (`isl-07`/`08`): push wet-rock cliff crest back, hang dual wide animated GLSL waterfall curtain + mist plumes + splash pool rings right across grotto opening; kill flat folded-tarp rock & stray horizon bar.
  6. **Sky Eclipse Banding & Polygon Artifact** (`isl-07`/`08`/`11`): fix `giantIris` low-segment polygon halo + triangular dithering + softer radial FBM corona (zero 8-bit rings).
  7. **HUD Safe Zones & Unified Top Gradient Scrim**: kill muddy dark oval title smudges cutting over planets/roofs/rings; add `top-edge` soft linear scrim, fix Clock zone title (`Chrono-Reverse Dial`), Sanctuary zone threshold (`z < -108.5`) & stale toast clear, `vp-1920x1080` persistent subtle zone badge.
  8. **Hero Landmark Craft Upgrades**:
     - Origin trees: organic mottled PBR bark (NO parallel vertical fluting!) + curved tapered spline roots/branches seated into mossy root collars + backlit emerald leaf-card canopy.
     - Astronaut: articulated joints, shoulder pauldrons, gloves/boots, PLSS backpack, reflective physical visor reflecting stars, chest control console + curved tether.
     - Wishing Well: coursed beveled stone ring blocks, chamfered timber roof trusses (NO cyan hotspot!), wrought-iron lantern + warm amber water glow + 24 rising golden sky lanterns.
     - Unknown Gate & Sanctuary: stepped recessed beveled archway with carved lintel/cornice & 5 sockets strictly BELOW HUD title, swirling mist, solid sculpted brass yoke cradle physically joining dais to full uncropped armillary rings, restrained ACES bloom (zero white blowout!), lush sanctuary garden pillars.
     - Mushrooms: clustered curved stems + varied angled caps + warm-cyan underside glow.
  9. **Material Diversity, Video-to-World Nebula Continuity & Props**: 4+ distinct dual-scale biome textures (zero universal quilted wave tile!), flat organic mossy flagstones with zero grid moiré, grass exclusion around every hard surface, overhead multicolored **nebula Milky Way ribbon** + **real sparkling wildflower dots** bridging `warp-transition.mp4` into `Origin`, tighter particle sizes + warm-gold/emerald bokeh, **GLSL swirling Origin Memory Portal**, **ornate beveled Clock with chapter ring, ticks & brass gears** (zero `VI` overlap), Archive concave pedestal arc + unobstructed `KAIRO`, Workshop glowing projector beams, crisp contrast-stroked center reticle, icon tooltips, and grounded contact shadows + rim-lit unobstructed bike.

### Iteration 4 — Massive Environmental, Material, Continuity & Landmark Elevation (Completed `03:09 IST`)
- **Build:** `iris-world.js` `812K`, `iris-world.css` `12K`, `436ms`, `0` TS errors, `0` console errors.
- **Matrix Result (`matrix_iter4.mjs`):** `18/18` shots captured in `iris-iter4/`:
  - **ALL 4 viewfinder brackets** rendered cleanly (`998..1366` inside `1440px`, `bw: 3px`).
  - **11/11 EXACT zone titles** (`Chrono-Reverse Dial`, `Lucid Sanctuary`, `Misty Waterfall`, `Hidden Grotto`, `Outer Drift Ledge`).
  - `sanctuaryToastVisible: false`.
  - `375×667`: `touchVisible: true`, `pillH: 44`, `useBtn: "Use"`, Welcome Stele 100% unclipped!
  - `1920×1080`: `titleVisible: true`, `controlsVisible: true`, all 4 live projects visible in Archive (including ClashFrame).
  - **`awakenedBeforeReload: true` AND `awakenedAfterReload: true`** (fixed `STORAGE_KEY` TDZ bug in `iris-portal.js`!).
  - **`consoleErrors: []`**.
- **Self-Audit Polish Queue for Iteration 5:**
  - `00-eye-hover.png`: drop `.iris-hover-cue` ~28px below 4th bracket `┘`.
  - `00b-entry-mid.png`: hide `.iris-hover-cue` during `body.iris-entry-dim` & lock radial streaks to `startCoords`.
  - `isl-07-waterfall.png` & `isl-03-archive.png`: swap non-indexed `IcosahedronGeometry` rocks to smooth displaced `SphereGeometry(r, 24, 18)`.
  - `isl-08-hidden-grotto.png`: replace `ConeGeometry` crystal with bicone prism jewel + raise crystal slightly & refine grotto backdrop sightline.
  - `isl-09-astronaut.png`: smooth tapered capsule limbs + rounded shoulder/helmet ear pods + gentle zero-G lean.
  - `isl-11-sanctuary.png`: add slim gold pin cradles under the 4 floating monolith orbs.
  - `isl-03-archive.png`: widen grass exclusion radius to `2.8` so zero blades graze `CLASHFRAME` nameplate.
  - Capture actual mid-pullback `12-secret-ending-mid.png` in dedicated `no-preference` run + run full Iteration 5 stress/leak/audio/Escape/fallback/7-viewport hardening suite!

### Iteration 5 — Micro-Polish, Hero Assets & Full Stress/Hardening Audit (Completed `04:45 IST`)
- **Build:** `iris-world.js` `836K`, `iris-world.css` `13K`, `428ms`, `0` TS errors, `0` console errors.
- **Reviewer #4 (`f95e9033`) on Iteration 4:** **`3.5 / 10`** (+0.2 vs Iter 3's `3.3/10`, +1.0 vs Iter 2's `2.5/10`). Flagged exact targets resolved in Iter 5:
  1. **Portal Entry (`00a/00b/00c`):** Hidden hover cue & brackets during `body.iris-entry-dim`, locked radial vortex to unscaled pupil center, tapered gradient streaks clear of bottom Skip bar.
  2. **Desktop Video (`14-video-desktop-matte.png`):** Seamless blurred ambient nebula fill + widened `16%` horizontal mask feather + `3px` emerald-cyan progress bar.
  3. **Locked Gate State Sync (`isl-10-unknown-locked.png`):** 5/5 obsidian sockets **100% unlit (`emissiveIntensity: 0`) at `0/5`** + dynamic `"Collect X more Iris fragment(s)"` prompt!
  4. **Archive (`isl-03-archive.png`):** Raised nameplates + `4.5m` exclusion → **all 4 project titles (`NovaWave`, `Kairo`, `Vexen Lowstack`, `CLASHFRAME`) 100% unoccluded!** Smooth `SphereGeometry` boulders!
  5. **Chrono-Reverse Dial (`isl-05-clock.png`):** Real beveled extruded **toothed brass/cyan clockwork gears**, 3 Z-offset hands, gear-ring crystal clear of numerals, elevated bridge + stone abutment (**zero terrain wedge clipping!**).
  6. **Misty Waterfall & Hidden Grotto (`isl-07`, `isl-08`):** Smooth basalt boulders (zero stealth-bomber wedge!), sparkling mist droplets, enclosed glowing emerald-teal cavern dome + stalactites, **multi-shard bipyramid Aqua crystal cluster on stone plinth**, `quantum` stairs routed far west (**zero floating sky slab!**).
  7. **Astronaut (`isl-09-astronaut.png`):** Smooth `CapsuleGeometry` limbs + gimbal joints, curved slack gold tether anchored to metal ledge pylon, antenna beacon glow (zero head wire halo!), zero-G tilt.
  8. **Sanctuary (`isl-11-sanctuary.png`) & Wishing Well (`isl-06-wishing-well.png`):** Gold pin cradles + carved pillar caps + miniature relics + flush dais rune conduits; ribbed amber-gradient glowing paper sky lanterns!
  9. **Mobile `375×667` (`vp-375x667.png`):** Muted disabled `USE` button (`useIdle: true`), compact `40px` top buttons, unclipped Welcome Stele.
  10. **Hero Polish (`13-after-ending-hero.png`):** Shifted `TS` badge off hair bangs, verified `awakenedAfterReload: true`.
- **Iteration 5 Automated Stress/Hardening Suite (`stress_audit_iter5.mjs` — Exit `0`, `consoleErrors: []`):**
  - Rapid Click Guard (5 simultaneous clicks): `entryFxCount: 1, videoCount: 0, worldCount: 0` (**PASS**).
  - Escape at EVERY sub-phase: Entry (`entryFxCount: 0, overflow: ""`), Video (`videoCount: 0`), Popover (`popoverClosed: true`), Modal (`modalClosed: true`), 2.5D Fallback (`closedOnEsc: true, trapInside: true`) (**ALL PASS**).
  - Blocked `iris-world.js` Import Resilience: `blockedImportShowsFallback: true` (**PASS**).
  - **3× Enter/Exit Leak & DOM Check:** Cycle 1 `19MB / 754 nodes / AC 1:1`, Cycle 2 `34MB / 754 nodes / AC 2:2`, Cycle 3 `31MB / 754 nodes / AC 3:3` (`worldCount: 0, overflow: "", scrollY: 240` — **ZERO DOM leak, AudioContext 3/3 closed!**).
  - **7-Viewport Matrix (`1920×1080`..`375×667`):** `hudOverflow: false` on **7/7**, `touchVisible` exact on **7/7** (`minPillH: 40` on phones).
  - Secret Ending (`no-preference` run): exited cleanly back to `scrollY: 240` with persistent `iris-universe-awakened` resting pupil (note: SwiftShader software GL rendered >5.4s wall-clock before screenshot trigger so mid-pullback still was not visually captured; noted honestly).

### Iteration 6 — Final High-ROI P0/P1 Polish Sweep (Completed `04:55 IST`)
- **Build:** `iris-world.js` `837K`, `iris-world.css` `13K`, `422ms`, `0` TS errors, `0` console errors (`matrix_iter6.mjs` exited `0` in `64s`).
- **Reviewer #5 (`63ecf80e`) on Iteration 5:** **`4.3 / 10`** (+0.8 vs Iter 4's `3.5/10`; **HUD/Navigation UX `7.0/10`**!).
- **Targeted P0/P1 Fixes Verified in `iris-iter6/`:**
  - `00-eye-hover.png`: Navbar dims harmoniously (`opacity: 0.4`) with hero copy; `≥14px` clear margin between `┘` bracket and `ENTER BEYOND THE IRIS →` pill.
  - `00a-entry-450ms.png`: `.ph-scroll-cue` hidden cleanly on click (**zero `SCROLL`/`SKIP` overlap!**).
  - `14-video-desktop-matte.png`: Controls hold crisp WCAG AAA contrast (`rgba(8,16,22,0.86)` + white stroke, `5600ms` idle hide); symmetric dark nebula vignette matte + `3px` progress track.
  - `isl-07-waterfall.png`: Top plane alpha feather (`smoothstep(1.0, 0.72, vUv.y)`) + tucked crest → **zero straight top plane seam!**
  - `isl-08-hidden-grotto.png`: Damp emerald-teal cavern dome bounce lights + stalactites seated cleanly into actual dome ceiling curve (**zero pitch-black void, zero banding halo!**).
  - `isl-05-clock.png`: **Counter-clockwise Roman numerals (`XII → XI → ... → I`)** matching `"WHERE TIME RUNS BACKWARDS"`, antique bronze secondary gear, crystal shifted cleanly right.
  - `isl-09-astronaut.png`: Gold wrist gimbal cuffs sealing gloves flush to sleeve ends (**zero detached floating hands!**).
  - `isl-03-archive.png`: Wider concave arc (`radius: 10.6`, `anisotropy: 8`) → **4/4 crisp separated project nameplates (`NovaWave`, `Kairo`, `Vexen Lowstack`, `CLASHFRAME`)!**
  - `isl-11-sanctuary.png`: Flush `1.15m` dais rune conduits + downward emerald dais bounce `PointLight`.
  - `vp-375x667.png`: Readable muted `USE` button (`0.56` alpha) + `3.2m` spawn foreground grass exclusion (**zero blades touching touch buttons!**).
  - `vp-1920x1080.png`: Subtle warm emerald-gold `5/5` Ancient Tree awakening glow + Memory Portal shifted clear of bike handlebar.

### Final Morning Sign-Off & Honest Summary (Completed `04:55 IST`)
- **Final Independent Reviewer #6 (`ec27c257`) Score:** **`4.3 / 10`** (`HUD/UI Controls 7.5/10`, `Typography 6.5/10`, `Iris Entry Affordance 6.0/10`, `Responsive 5.5/10`).
- **Score Progression (Honest Independent Reviewers):**
  - V2 Baseline (`46534af4`): `2.9 / 10`
  - Iteration 2 (`bb7db122`): `2.5 / 10` *(caught bark UVs, Archive cones, Grotto slab, focus oval)*
  - Iteration 3 (`727b7e91`): `3.3 / 10` *(+0.8)*
  - Iteration 4 (`f95e9033`): `3.5 / 10` *(+0.2)*
  - Iteration 5 (`63ecf80e`): `4.3 / 10` *(+0.8; HUD `7.0/10`)*
  - Iteration 6 (`ec27c257`): **`4.3 / 10`** *(plateau confirmed; `HUD 7.5/10`)*
- **Honest Conclusion — Why We Stopped Tweaking Primitives:** All functional/state/UX/leak/hardening bugs are green (`0` console errors, `0` TS errors, `7/7` viewports `hudOverflow: false`, `3/3` `AudioContext` closed, DOM nodes flat `754 → 754 → 754`, Escape works in every sub-phase, `STORAGE_KEY` TDZ persistence fixed, 4/4 Archive nameplates spotless, counter-clockwise Clock dial with real toothed gears, dark obsidian locked sockets at `0/5`). Crossing from `4.3/10` to `7.5–8.5+/10` requires a **Blender-authored Draco `.glb` + KTX2 PBR + native 16:9 intro asset pipeline** rather than more procedural primitive tweaking.
- **Safety Guarantees Verified:**
  - Local branch: `iris-overnight-dev` (`main` and `origin/main` completely untouched; rollback tag `portfolio-backup-pre-iris-v2` at `02b0cb7`).
  - Zero push, zero merge, zero production deploy performed.
  - Original user video `assets/beyond-the-iris/warp-transition.mp4` strictly preserved untouched.
  - Unrelated `clashframe/` work, `fiverr-intro-video.mp4`, `instagram-posts/`, and `work/` strictly untouched.
  - Local preview server live at `http://127.0.0.1:8090/`.
