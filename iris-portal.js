/**
 * BEYOND THE IRIS V3 — Alive Eyeball, 5-Stage Cinematic Portal Entry,
 * 16:9 Forest-Extended Cycling Video, Seamless Bridge & 9-Layer Explorable 2.5D Universe.
 * Zero Three.js/WebGL bytes load until the visitor hovers or clicks the eye.
 */
(() => {
  const trigger = document.getElementById('iris-portal-trigger');
  const hero = document.getElementById('hero');
  const irisBall = document.getElementById('ph-iris-ball');
  const irisPivot = document.getElementById('ph-iris-pivot');
  const pupilLayer = document.getElementById('ph-pupil-layer');
  const eyelid = document.querySelector('.ph-eyelid-blink');
  if (!trigger || !hero || !irisBall || !irisPivot) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MODULE_URL = './assets/beyond-the-iris/iris-world.js?v=15';
  const CSS_URL = './assets/beyond-the-iris/iris-world.css?v=15';
  const WARP_VIDEO_URL = './assets/beyond-the-iris/warp-transition.mp4?v=5';
  const BRIDGE_IMG_URL = './assets/beyond-the-iris/video-bridge.jpg?v=1';
  const VIDEO_WINGS_URL = './assets/beyond-the-iris/video-forest-wings.jpg?v=1';
  const FB_SKY_URL = './assets/beyond-the-iris/fb-sky-panorama.jpg?v=1';
  const FB_ISLANDS = {
    origin: './assets/beyond-the-iris/fb-island-origin.jpg?v=1',
    archive: './assets/beyond-the-iris/fb-island-archive.jpg?v=1',
    workshop: './assets/beyond-the-iris/fb-island-workshop.jpg?v=1',
    well: './assets/beyond-the-iris/fb-island-well.jpg?v=1',
    unknown: './assets/beyond-the-iris/fb-island-unknown.jpg?v=1',
  };
  const STORAGE_KEY = 'pixelhaus_beyond_the_iris_v1';

  // Restore subtle universe reflection inside resting pupil if Secret Ending was completed
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved && saved.secretSeen) {
      hero.classList.add('iris-universe-awakened');
    }
  } catch {}

  window.__IRIS_MARK_AWAKENED__ = () => hero.classList.add('iris-universe-awakened');

  const ICON_VOL_ON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const ICON_VOL_OFF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
  const ICON_SKIP = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`;
  const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
  const ICON_SLIDERS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#050b12"/><circle cx="15" cy="17" r="2.2" fill="#050b12"/></svg>`;

  const readMutedPref = () => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.muted);
    } catch {
      return false;
    }
  };

  const writeMutedPref = (muted) => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      parsed.muted = Boolean(muted);
      parsed.lastPlayedAt = new Date().toISOString();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } catch {}
  };

  // Subtle spatial heartbeat Web Audio cue during portal entry (only after user click)
  const playPortalHeartbeat = (muted) => {
    if (muted || prefersReducedMotion) return () => {};
    let ctx = null;
    const timers = [];
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return () => {};
      ctx = new AC();
      const beat = (delayMs, freq, peak, dur) => {
        const id = window.setTimeout(() => {
          if (!ctx || ctx.state === 'closed') return;
          try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.56, now + dur);
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 140;
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(peak, now + 0.035);
            g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            osc.connect(lp).connect(g).connect(ctx.destination);
            osc.start(now);
            osc.stop(now + dur + 0.04);
          } catch {}
        }, delayMs);
        timers.push(id);
      };
      beat(120, 62, 0.24, 0.24);
      beat(340, 50, 0.16, 0.22);
      beat(980, 68, 0.3, 0.26);
      beat(1200, 54, 0.2, 0.24);
      beat(1720, 74, 0.34, 0.32);
    } catch {}
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (ctx) {
        try {
          void ctx.close().catch(() => {});
        } catch {}
        ctx = null;
      }
    };
  };

  // Ambient darkening vignette + mysterious minimal hover line
  const envDim = document.createElement('div');
  envDim.className = 'iris-env-dim';
  envDim.setAttribute('aria-hidden', 'true');
  document.body.appendChild(envDim);

  const hoverCue = document.createElement('div');
  hoverCue.className = 'iris-hover-cue';
  hoverCue.setAttribute('aria-hidden', 'true');
  hoverCue.innerHTML = '<span>There&rsquo;s something behind my eyes.</span>';
  document.body.appendChild(hoverCue);
  let longHoverTimer = 0;

  let preloadedMod = null;
  let preloadPromise = null;
  let lastImportError = '';
  let cssInjected = false;
  let videoPrefetched = false;

  let hoverCanvas = null;
  let hoverCtx = null;
  let hoverRaf = 0;
  let hovering = false;
  let launching = false;
  let particles = [];
  let savedScrollY = 0;
  let activeWorld = null;
  let blinkTimer = 0;
  let activeFallbackCleanup = null;

  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const getPupilCenter = () => {
    const target = pupilLayer || irisPivot;
    const r = target.getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
  };

  const syncOriginVars = () => {
    const c = getPupilCenter();
    document.documentElement.style.setProperty('--iris-ox', `${c.x.toFixed(1)}px`);
    document.documentElement.style.setProperty('--iris-oy', `${c.y.toFixed(1)}px`);
    return c;
  };

  const triggerBlink = (className = 'is-natural-blink', durMs = 280) => {
    if (!eyelid || prefersReducedMotion) return Promise.resolve();
    eyelid.classList.add('is-js-blink');
    eyelid.classList.remove('is-natural-blink', 'is-portal-blink');
    void eyelid.offsetWidth;
    eyelid.classList.add(className);
    return new Promise((res) => {
      window.setTimeout(() => {
        eyelid.classList.remove(className);
        res();
      }, durMs);
    });
  };

  const scheduleNextBlink = () => {
    window.clearTimeout(blinkTimer);
    if (prefersReducedMotion) return;
    const delay = 4000 + Math.random() * 5000;
    blinkTimer = window.setTimeout(async () => {
      if (!launching && !activeWorld && !document.hidden) {
        await triggerBlink('is-natural-blink', 270);
        if (Math.random() < 0.16 && !launching && !activeWorld) {
          await new Promise((r) => window.setTimeout(r, 140));
          await triggerBlink('is-natural-blink', 240);
        }
      }
      scheduleNextBlink();
    }, delay);
  };
  if (eyelid && !prefersReducedMotion) {
    eyelid.classList.add('is-js-blink');
    scheduleNextBlink();
  }

  const injectWorldCss = () => {
    if (cssInjected) return;
    cssInjected = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CSS_URL;
    document.head.appendChild(link);
  };

  const prefetchAssets = () => {
    if (videoPrefetched || prefersReducedMotion) return;
    videoPrefetched = true;
    const vLink = document.createElement('link');
    vLink.rel = 'preload';
    vLink.as = 'video';
    vLink.type = 'video/mp4';
    vLink.href = WARP_VIDEO_URL;
    document.head.appendChild(vLink);
    [BRIDGE_IMG_URL, VIDEO_WINGS_URL].forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  };

  const preloadModule = () => {
    if (preloadedMod) return Promise.resolve({ ok: true, mod: preloadedMod });
    if (preloadPromise) return preloadPromise;
    injectWorldCss();
    prefetchAssets();
    preloadPromise = import(MODULE_URL)
      .then((mod) => {
        preloadedMod = mod;
        lastImportError = '';
        return { ok: true, mod };
      })
      .catch((err) => {
        preloadPromise = null;
        lastImportError = err instanceof Error ? err.message : String(err || 'Module load failed');
        return { ok: false, error: lastImportError };
      });
    return preloadPromise;
  };

  // Subtle gravitational dust pulled straight into the pupil center
  const ensureHoverCanvas = () => {
    if (hoverCanvas) return;
    hoverCanvas = document.createElement('canvas');
    hoverCanvas.className = 'iris-portal-particles';
    hoverCanvas.width = 320;
    hoverCanvas.height = 320;
    hoverCanvas.setAttribute('aria-hidden', 'true');
    trigger.appendChild(hoverCanvas);
    hoverCtx = hoverCanvas.getContext('2d');
  };

  const spawnParticle = () => {
    const a = Math.random() * Math.PI * 2;
    const dist = 78 + Math.random() * 78;
    const colors = ['#E4F5FF', '#78DCE8', '#FFE6A3', '#8885C9'];
    particles.push({
      angle: a,
      dist,
      speed: 0.7 + Math.random() * 1.25,
      size: 0.9 + Math.random() * 1.65,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0,
    });
  };

  const tickHover = () => {
    if (!hoverCtx || !hoverCanvas) return;
    const pr = irisPivot.getBoundingClientRect();
    const tr = trigger.getBoundingClientRect();
    const cx = tr.width > 0 ? ((pr.left + pr.width * 0.5 - tr.left) / tr.width - 0.5) * 152 + 160 : 160;
    const cy = tr.height > 0 ? ((pr.top + pr.height * 0.5 - tr.top) / tr.height - 0.5) * 152 + 160 : 160;

    hoverCtx.clearRect(0, 0, 320, 320);
    if (hovering && particles.length < 30) spawnParticle();

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const pull = 1 + (1 - Math.min(1, p.dist / 150)) * 1.65;
      p.dist -= p.speed * pull;
      p.angle += 0.018 * pull;
      const x = cx + Math.cos(p.angle) * p.dist;
      const y = cy + Math.sin(p.angle) * p.dist;
      p.alpha = p.dist < 18 ? Math.max(0, p.dist / 18) : Math.min(0.82, p.alpha + 0.045);

      hoverCtx.globalAlpha = p.alpha;
      hoverCtx.fillStyle = p.color;
      hoverCtx.beginPath();
      hoverCtx.arc(x, y, p.size, 0, Math.PI * 2);
      hoverCtx.fill();
      if (p.dist <= 4) particles.splice(i, 1);
    }
    hoverCtx.globalAlpha = 1;

    if (hovering || particles.length > 0) {
      hoverRaf = window.requestAnimationFrame(tickHover);
    } else {
      hoverRaf = 0;
    }
  };

  trigger.addEventListener('pointerenter', () => {
    if (launching || activeWorld) return;
    hovering = true;
    syncOriginVars();
    hero.classList.add('iris-portal-hover');
    document.body.classList.add('iris-hover-dim');
    void preloadModule();
    // Extended 5-second Hover State: slow blink + alternate celestial reflection + whisper!
    window.clearTimeout(longHoverTimer);
    longHoverTimer = window.setTimeout(async () => {
      if (!hovering || launching || activeWorld) return;
      await triggerBlink('is-natural-blink', 340);
      if (!hovering || launching || activeWorld) return;
      hero.classList.add('iris-phase-alt-reflect');
      hoverCue.innerHTML = '<span>You&rsquo;ve been looking for too long.</span>';
    }, 5000);
    if (!prefersReducedMotion) {
      ensureHoverCanvas();
      if (!hoverRaf) hoverRaf = window.requestAnimationFrame(tickHover);
    }
  });

  trigger.addEventListener('pointerleave', () => {
    hovering = false;
    window.clearTimeout(longHoverTimer);
    hero.classList.remove('iris-portal-hover', 'iris-phase-alt-reflect');
    hoverCue.innerHTML = '<span>There&rsquo;s something behind my eyes.</span>';
    if (!launching) document.body.classList.remove('iris-hover-dim');
  });

  trigger.addEventListener('focus', () => {
    if (launching || activeWorld) return;
    syncOriginVars();
    hero.classList.add('iris-portal-hover');
    if (trigger.matches(':focus-visible')) document.body.classList.add('iris-kb-focus');
    void preloadModule();
  });

  trigger.addEventListener('blur', () => {
    document.body.classList.remove('iris-kb-focus');
    if (!hovering && !launching) {
      hero.classList.remove('iris-portal-hover');
      document.body.classList.remove('iris-hover-dim');
    }
  });

  // Two-beat Ending 03 Return Whisper: "You were never inside my dream." -> "I was inside yours."
  const showReturnWhisper = () => {
    const existing = document.querySelector('.iris-return-whisper');
    if (existing) existing.remove();
    const w = document.createElement('div');
    w.className = 'iris-return-whisper';
    w.setAttribute('role', 'status');
    w.setAttribute('aria-live', 'polite');
    w.textContent = 'You were never inside my dream.';
    document.body.appendChild(w);
    window.requestAnimationFrame(() => w.classList.add('is-shown'));
    window.setTimeout(() => {
      w.classList.remove('is-shown');
      window.setTimeout(() => {
        w.textContent = 'I was inside yours.';
        w.classList.add('is-shown');
        window.setTimeout(() => {
          w.classList.remove('is-shown');
          window.setTimeout(() => w.remove(), 1100);
        }, 3200);
      }, 650);
    }, 2600);
  };

  const restorePortfolio = (opts = { blink: true, focusTrigger: true, secretSeen: false }) => {
    document.body.classList.remove(
      'iris-portal-zooming',
      'iris-portal-dark',
      'iris-hover-dim',
      'iris-entry-dim'
    );
    hero.classList.remove('iris-portal-hover', 'iris-phase-contract', 'iris-phase-dilate');
    window.__IRIS_EYE_OVERRIDE__ = null;
    document.body.style.overflow = '';
    if (document.fullscreenElement) {
      void (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
    }
    window.scrollTo({ top: savedScrollY, behavior: 'auto' });
    if (opts.blink) void triggerBlink('is-natural-blink', 280);
    if (opts.secretSeen) showReturnWhisper();
    if (opts.focusTrigger) {
      window.setTimeout(() => {
        try {
          trigger.focus({ preventScroll: true });
        } catch {}
      }, 60);
    }
    launching = false;
  };

  // =====================================================================
  // 9-LAYER EXPLORABLE 2.5D FALLBACK UNIVERSE (replaces legacy card grid!)
  // =====================================================================
  const REASON_COPY = {
    'webgl2-unsupported': 'WebGL2 hardware acceleration is unavailable on this browser/device.',
    'module-import-error': 'The full 3D engine could not finish downloading on this connection.',
    'renderer-init-error': 'The graphics driver declined creating the real-time 3D context.',
    'context-lost': 'The real-time 3D graphics context was interrupted by the operating system.',
  };

  const showDreamFallback = (reason = 'webgl2-unsupported', detail = '') => {
    if (activeFallbackCleanup) activeFallbackCleanup();
    const cfg = window.PIXELHAUS_CONFIG || {};
    const projects = Array.isArray(cfg.projects) ? cfg.projects : [];
    const services = Array.isArray(cfg.services) ? cfg.services : [];
    const email = cfg.contact?.email || 'dakshitunoffical@gmail.com';
    const ig = cfg.contact?.instagram || 'https://www.instagram.com/pixelhausgoat/';
    const igHandle = cfg.contact?.instagramHandle || '@pixelhausgoat';

    const islandDefs = [
      { id: 'origin', num: '01', name: 'The Origin', xPct: 50, yPct: 56, width: 'clamp(220px, 24vw, 330px)', accent: '#3DE0A8', img: FB_ISLANDS.origin, dur: '7.4s', del: '-0.8s' },
      { id: 'archive', num: '02', name: 'The Archive', xPct: 22, yPct: 45, width: 'clamp(190px, 20vw, 285px)', accent: '#78DCE8', img: FB_ISLANDS.archive, dur: '8.2s', del: '-2.1s' },
      { id: 'workshop', num: '03', name: 'The Workshop', xPct: 78, yPct: 46, width: 'clamp(190px, 20vw, 280px)', accent: '#3DE0A8', img: FB_ISLANDS.workshop, dur: '6.8s', del: '-1.3s' },
      { id: 'well', num: '04', name: 'Wishing Well', xPct: 36, yPct: 30, width: 'clamp(155px, 16vw, 225px)', accent: '#FFE6A3', img: FB_ISLANDS.well, dur: '7.9s', del: '-3.0s' },
      { id: 'unknown', num: '05', name: 'The Unknown', xPct: 65, yPct: 28, width: 'clamp(160px, 16.5vw, 232px)', accent: '#78DCE8', img: FB_ISLANDS.unknown, dur: '8.6s', del: '-0.4s' },
    ];

    const root = document.createElement('div');
    root.id = 'iris-webgl-fallback';
    root.className = 'iris-fb9';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Beyond the Iris — Interactive 2.5D Dream Universe');

    root.innerHTML = `
      <!-- Layer 1: Distant starfield & constellations -->
      <canvas class="iris-fb9__stars" aria-hidden="true"></canvas>

      <!-- Layer 2: Enormous luminous crescent planet & Milky Way nebula -->
      <div class="iris-fb9__layer iris-fb9__sky-wrap" aria-hidden="true">
        <img class="iris-fb9__sky-img" src="${FB_SKY_URL}" alt="">
        <div class="iris-fb9__sky-tint"></div>
      </div>

      <!-- Layer 3: Distant floating mountain ranges -->
      <div class="iris-fb9__layer iris-fb9__mountains" aria-hidden="true">
        <svg viewBox="0 0 1440 400" preserveAspectRatio="none">
          <defs>
            <linearGradient id="fbMtnFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0d2336" stop-opacity="0.72"/>
              <stop offset="100%" stop-color="#030609" stop-opacity="0.96"/>
            </linearGradient>
            <linearGradient id="fbMtnMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#0a2926" stop-opacity="0.82"/>
              <stop offset="100%" stop-color="#030609" stop-opacity="1"/>
            </linearGradient>
          </defs>
          <path fill="url(#fbMtnFar)" d="M0 245 Q130 145 270 215 T580 185 T910 210 T1220 140 T1440 205 L1440 400 L0 400 Z"/>
          <path fill="url(#fbMtnMid)" d="M0 295 Q190 220 380 280 T760 250 T1120 278 T1440 232 L1440 400 L0 400 Z"/>
        </svg>
      </div>

      <!-- Layer 4: Drifting translucent cloud formations -->
      <div class="iris-fb9__layer iris-fb9__clouds" aria-hidden="true">
        <div class="iris-fb9__cloud-band iris-fb9__cloud-band--c"></div>
        <div class="iris-fb9__cloud-band iris-fb9__cloud-band--a"></div>
        <div class="iris-fb9__cloud-band iris-fb9__cloud-band--b"></div>
      </div>

      <!-- Layer 5: Five interactive painted floating islands + Lumi + Collectible Fragments -->
      <div class="iris-fb9__layer iris-fb9__world" id="fb9-world">
        <svg class="iris-fb9__constellation" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="#78DCE8" stroke-width="0.14" stroke-dasharray="0.6 0.9" fill="none">
            <line x1="50" y1="56" x2="22" y2="45"/>
            <line x1="50" y1="56" x2="78" y2="46"/>
            <line x1="50" y1="56" x2="36" y2="30"/>
            <line x1="50" y1="56" x2="65" y2="28"/>
            <line x1="36" y1="30" x2="65" y2="28"/>
          </g>
        </svg>
        <div class="iris-fb9__lumi" id="fb9-lumi" aria-hidden="true">
          <svg viewBox="0 0 32 24" fill="none">
            <path d="M16 12C11 3 2 2 2 10c0 6 8 6 14 2z" fill="#FFE6A3" fill-opacity="0.9"/>
            <path d="M16 12C21 3 30 2 30 10c0 6-8 6-14 2z" fill="#78DCE8" fill-opacity="0.9"/>
            <circle cx="16" cy="12" r="2.2" fill="#FFFFFF"/>
          </svg>
        </div>
        ${islandDefs
          .map(
            (isl) => `
          <div class="iris-fb9__island" role="button" tabindex="0" data-fb9-id="${isl.id}"
            style="--ix:${isl.xPct}%;--iy:${isl.yPct}%;--iw:${isl.width};--iaccent:${isl.accent};--fdur:${isl.dur};--fdel:${isl.del};"
            aria-label="${esc(isl.num)} ${esc(isl.name)} — Explore">
            <span class="iris-fb9__island-aura" aria-hidden="true"></span>
            <img class="iris-fb9__island-img" src="${isl.img}" alt="${esc(isl.name)}" draggable="false">
            <button type="button" class="iris-fb9__frag-btn" data-fb9-frag="${isl.id}" aria-label="Collect Iris Fragment on ${esc(isl.name)}"></button>
            <span class="iris-fb9__island-meta">
              <span class="iris-fb9__island-index">${esc(isl.num)}</span>
              <span class="iris-fb9__island-name">${esc(isl.name)}</span>
            </span>
          </div>`
          )
          .join('')}
      </div>

      <!-- Layer 7: Foreground forest framing silhouettes -->
      <div class="iris-fb9__layer iris-fb9__fg-forest" aria-hidden="true"></div>

      <!-- Layers 6, 8 & 9: Waterfall mist, glowing flowers, fireflies & lens dust -->
      <canvas class="iris-fb9__fx" aria-hidden="true"></canvas>

      <div class="iris-fb9__vignette" aria-hidden="true"></div>

      <div class="iris-fb9__whisper" id="fb9-whisper">You&rsquo;ve finally arrived.</div>

      <header class="iris-fb9__hud">
        <div class="iris-fb9__brand">
          <span class="iris-fb9__brand-title">Beyond the Iris</span>
          <span class="iris-fb9__brand-hint" id="fb9-frag-status">Fragments: 0/5 · Drag sky · Click island</span>
        </div>
        <div class="iris-fb9__hud-actions">
          <button type="button" class="iris-fb9__pill" id="fb9-pass-btn" aria-label="Open Dream Passport">Passport</button>
          <button type="button" class="iris-fb9__pill iris-fb9__pill--icon" id="fb9-settings-btn" aria-expanded="false" aria-controls="fb9-settings" aria-label="Display settings">
            ${ICON_SLIDERS}
          </button>
          <button type="button" class="iris-fb9__pill" id="fb9-wake-btn">
            <span>Wake Up</span>
            ${ICON_CLOSE}
          </button>
        </div>
      </header>

      <!-- Technical WebGL2 notice tucked inside optional Settings popover -->
      <aside class="iris-fb9__settings" id="fb9-settings" hidden>
        <h4>Renderer Information</h4>
        <p>${esc(REASON_COPY[reason] || REASON_COPY['webgl2-unsupported'])}</p>
        <p>You are currently exploring the illustrated 9-layer parallax edition of Beyond the Iris.</p>
        <div class="iris-fb9__settings-meta">Mode: 2.5D Layered Universe${detail ? ` · ${esc(detail)}` : ''}</div>
      </aside>

      <nav class="iris-fb9__dock" aria-label="Jump to floating island">
        ${islandDefs.map((isl) => `<button type="button" class="iris-fb9__dock-btn" data-fb9-jump="${isl.id}">${esc(isl.name)}</button>`).join('')}
      </nav>

      <aside class="iris-fb9__panel" id="fb9-panel" aria-live="polite"></aside>
    `;

    document.body.style.overflow = 'hidden';
    document.body.appendChild(root);

    const whisper = root.querySelector('#fb9-whisper');
    const panel = root.querySelector('#fb9-panel');
    const settingsBtn = root.querySelector('#fb9-settings-btn');
    const settingsPop = root.querySelector('#fb9-settings');
    const wakeBtn = root.querySelector('#fb9-wake-btn');
    const starsCv = root.querySelector('.iris-fb9__stars');
    const fxCv = root.querySelector('.iris-fb9__fx');
    const sCtx = starsCv.getContext('2d');
    const fCtx = fxCv.getContext('2d');

    const whisperTimer = window.setTimeout(() => whisper?.classList.add('is-gone'), 4200);

    // Camera state (mouse parallax + drag pan + wheel zoom + smooth fly-to island)
    let camX = 0;
    let camY = 0;
    let targetX = 0;
    let targetY = 0;
    let camZ = 1;
    let targetZ = 1;
    let mousePX = 0;
    let mousePY = 0;
    let dragging = false;
    let lastPX = 0;
    let lastPY = 0;
    let dragDist = 0;
    let selectedId = null;
    let hoveredIsland = null;
    const heldKeys = new Set();

    const clampCam = () => {
      const maxX = Math.max(120, window.innerWidth * 0.28) * camZ;
      const maxY = Math.max(80, window.innerHeight * 0.22) * camZ;
      targetX = Math.max(-maxX, Math.min(maxX, targetX));
      targetY = Math.max(-maxY, Math.min(maxY, targetY));
      targetZ = Math.max(0.84, Math.min(1.62, targetZ));
    };

    const applyCamVars = () => {
      const tx = camX + mousePX;
      const ty = camY + mousePY;
      root.style.setProperty('--cam-x', `${tx.toFixed(1)}px`);
      root.style.setProperty('--cam-y', `${ty.toFixed(1)}px`);
      root.style.setProperty('--cam-z', `${camZ.toFixed(3)}`);
    };

    const resizeCanvases = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      [starsCv, fxCv].forEach((c) => {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      });
      if (sCtx) sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (fCtx) fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvases();

    // Stars (Layer 1)
    const stars = Array.from({ length: 130 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.84,
      r: 0.6 + Math.random() * 1.45,
      ph: Math.random() * Math.PI * 2,
      sp: 0.6 + Math.random() * 1.8,
      c: ['#E4F5FF', '#FFE6A3', '#78DCE8', '#3DE0A8'][Math.floor(Math.random() * 4)],
    }));
    let shooter = { active: false, x: 0, y: 0, vx: 0, vy: 0, life: 0, wait: 3.5 };

    // Fireflies, glowing meadow buds, waterfall mist droplets & lens dust (Layers 6, 8, 9)
    const fxPts = Array.from({ length: 78 }, (_, idx) => {
      const kind = idx < 22 ? 'meadow' : idx < 56 ? 'firefly' : 'dust';
      return {
        kind,
        x: Math.random(),
        y: kind === 'meadow' ? 0.78 + Math.random() * 0.2 : Math.random(),
        r: kind === 'dust' ? 1.0 + Math.random() * 2.2 : kind === 'firefly' ? 1.2 + Math.random() * 1.9 : 1.3 + Math.random() * 1.8,
        ph: Math.random() * Math.PI * 2,
        sp: 0.004 + Math.random() * 0.012,
        col: ['#E4F5FF', '#FFE6A3', '#78DCE8', '#3DE0A8'][idx % 4],
      };
    });
    const sparks = [];

    const spawnBurst = (cx, cy, accent = '#78DCE8', count = 14) => {
      if (prefersReducedMotion) return;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 22 + Math.random() * 68;
        sparks.push({ x: cx, y: cy, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd - 14, r: 1.1 + Math.random() * 1.8, life: 0.65 + Math.random() * 0.6, age: 0, col: i % 2 ? accent : '#FFE6A3' });
      }
    };

    const drawStaticFrame = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (sCtx) {
        sCtx.clearRect(0, 0, w, h);
        for (const s of stars) {
          sCtx.globalAlpha = 0.55;
          sCtx.fillStyle = s.c;
          sCtx.beginPath();
          sCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          sCtx.fill();
        }
        sCtx.globalAlpha = 1;
      }
      if (fCtx) {
        fCtx.clearRect(0, 0, w, h);
        for (const p of fxPts) {
          fCtx.globalAlpha = p.kind === 'meadow' ? 0.52 : 0.34;
          fCtx.fillStyle = p.col;
          fCtx.beginPath();
          fCtx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
          fCtx.fill();
        }
        fCtx.globalAlpha = 1;
      }
    };

    let rafId = 0;
    let lastNow = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      const t = now * 0.001;
      const w = window.innerWidth;
      const h = window.innerHeight;

      if (!selectedId) {
        const panSpd = 280 * dt;
        if (heldKeys.has('ArrowLeft') || heldKeys.has('KeyA')) { targetX += panSpd; clampCam(); }
        if (heldKeys.has('ArrowRight') || heldKeys.has('KeyD')) { targetX -= panSpd; clampCam(); }
        if (heldKeys.has('ArrowUp') || heldKeys.has('KeyW')) { targetY += panSpd; clampCam(); }
        if (heldKeys.has('ArrowDown') || heldKeys.has('KeyS')) { targetY -= panSpd; clampCam(); }
      }

      camX += (targetX - camX) * Math.min(1, dt * 8);
      camY += (targetY - camY) * Math.min(1, dt * 8);
      camZ += (targetZ - camZ) * Math.min(1, dt * 6);
      applyCamVars();

      // Layer 1 Stars + shooting star
      if (sCtx) {
        sCtx.clearRect(0, 0, w, h);
        for (const s of stars) {
          const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * s.sp + s.ph));
          sCtx.globalAlpha = a;
          sCtx.fillStyle = s.c;
          sCtx.beginPath();
          sCtx.arc(s.x * w + camX * 0.04, s.y * h + camY * 0.03, s.r, 0, Math.PI * 2);
          sCtx.fill();
        }
        shooter.wait -= dt;
        if (!shooter.active && shooter.wait <= 0) {
          shooter = { active: true, x: w * (0.55 + Math.random() * 0.4), y: h * (0.06 + Math.random() * 0.2), vx: -420, vy: 145, life: 0.9, wait: 7 + Math.random() * 9 };
        }
        if (shooter.active) {
          shooter.life -= dt;
          shooter.x += shooter.vx * dt;
          shooter.y += shooter.vy * dt;
          const grad = sCtx.createLinearGradient(shooter.x, shooter.y, shooter.x - shooter.vx * 0.16, shooter.y - shooter.vy * 0.16);
          grad.addColorStop(0, 'rgba(228,245,255,0.92)');
          grad.addColorStop(1, 'rgba(120,220,232,0)');
          sCtx.globalAlpha = Math.max(0, Math.min(1, shooter.life * 1.4));
          sCtx.strokeStyle = grad;
          sCtx.lineWidth = 1.6;
          sCtx.beginPath();
          sCtx.moveTo(shooter.x, shooter.y);
          sCtx.lineTo(shooter.x - shooter.vx * 0.16, shooter.y - shooter.vy * 0.16);
          sCtx.stroke();
          if (shooter.life <= 0) shooter.active = false;
        }
        sCtx.globalAlpha = 1;
      }

      // Layers 6, 8, 9 Mist, Flowers, Fireflies & Hover Sparks
      if (fCtx) {
        fCtx.clearRect(0, 0, w, h);
        // Subtle rising waterfall mist plumes under Well & Unknown
        [
          { x: 0.36, y: 0.38 },
          { x: 0.65, y: 0.36 },
        ].forEach((wf, wi) => {
          const sx = wf.x * w + camX * 0.92;
          const sy = wf.y * h + camY * 0.65;
          for (let d = 0; d < 7; d++) {
            const p = ((t * 0.45 + d * 0.14 + wi * 0.3) % 1);
            fCtx.globalAlpha = (1 - p) * 0.24;
            fCtx.fillStyle = '#78DCE8';
            fCtx.beginPath();
            fCtx.arc(sx + Math.sin(t * 2 + d) * 14, sy + p * 86, 2 + p * 8, 0, Math.PI * 2);
            fCtx.fill();
          }
        });

        for (const p of fxPts) {
          let px;
          let py;
          if (p.kind === 'meadow') {
            px = p.x * w + Math.sin(t * 0.7 + p.ph) * 12 + camX * 1.1;
            py = p.y * h + Math.cos(t * 0.5 + p.ph) * 4;
          } else if (p.kind === 'firefly') {
            px = ((p.x + Math.sin(t * 0.32 + p.ph) * 0.03) % 1 + 1) % 1 * w + camX * 0.72;
            py = ((p.y - t * p.sp * 0.22) % 1 + 1) % 1 * h + camY * 0.45;
          } else {
            px = ((p.x + t * p.sp * 0.12) % 1) * w;
            py = ((p.y - t * p.sp * 0.08) % 1 + 1) % 1 * h;
          }
          const a = p.kind === 'dust' ? 0.16 + 0.12 * Math.sin(t + p.ph) : 0.32 + 0.42 * (0.5 + 0.5 * Math.sin(t * 1.9 + p.ph));
          fCtx.globalAlpha = a;
          fCtx.fillStyle = p.col;
          fCtx.beginPath();
          fCtx.arc(px, py, p.r, 0, Math.PI * 2);
          fCtx.fill();
        }

        if (hoveredIsland && Math.random() < 0.22) {
          const r = hoveredIsland.getBoundingClientRect();
          sparks.push({ x: r.left + r.width * (0.25 + Math.random() * 0.5), y: r.top + r.height * (0.3 + Math.random() * 0.45), vx: (Math.random() - 0.5) * 20, vy: -18 - Math.random() * 26, r: 1.1 + Math.random() * 1.4, life: 0.9, age: 0, col: '#FFE6A3' });
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.age += dt;
          if (sp.age >= sp.life) { sparks.splice(i, 1); continue; }
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          fCtx.globalAlpha = (1 - sp.age / sp.life) * 0.9;
          fCtx.fillStyle = sp.col;
          fCtx.beginPath();
          fCtx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          fCtx.fill();
        }
        fCtx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    if (prefersReducedMotion) drawStaticFrame();
    else rafId = window.requestAnimationFrame(tick);

    const buildPanelHtml = (id) => {
      const saveState = (() => {
        try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
      })();
      const frags = Array.isArray(saveState.fragments) ? saveState.fragments : [];

      if (id === 'passport') {
        return `
          <div class="iris-fb9__panel-eyebrow">Dream Passport</div>
          <h3>Traveller ${esc(saveState.travellerId || '#10428')}</h3>
          <p>Iris Fragments collected: <strong>${frags.length}/5</strong> · Visits: <strong>${saveState.visits || 1}</strong> · Saved privately in your browser.</p>
          <p style="font-size:12.5px;color:#FFE6A3">Gather all 5 glowing sparks across the floating islands to unlock <strong>The Unknown</strong> and witness The Hidden Truth.</p>
          <div class="iris-fb9__actions">
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
          </div>
        `;
      }
      if (id === 'origin') {
        return `
          <div class="iris-fb9__panel-eyebrow">Island 01 · The Origin</div>
          <h3>${esc(cfg.brand?.owner || 'Dakshit Bhandari')}</h3>
          <p style="color:#FFE6A3"><em>&ldquo;Every creation begins somewhere. Mine began with curiosity.&rdquo;</em></p>
          <p>${esc(cfg.brand?.name || 'PixelhausGoat')} crafts bespoke websites, interactive leaderboards, and creator ecosystems built to break away from generic templates.</p>
          <div class="iris-fb9__actions">
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
          </div>
        `;
      }
      if (id === 'archive') {
        const portals = projects
          .map(
            (p) => `
            <a class="iris-fb9__portal-card" style="--pcol:${esc(p.accent || '#78DCE8')}" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">
              <strong>${esc(p.title)} ↗</strong>
              <span>${esc(p.category)}</span>
            </a>`
          )
          .join('');
        return `
          <div class="iris-fb9__panel-eyebrow">Island 02 · Interactive Portals</div>
          <h3>The Archive Universes</h3>
          <div class="iris-fb9__portal-grid">${portals}</div>
          <p style="font-size:11.5px;color:rgba(228,245,255,0.62)">All four are interactive concept projects built for dakshit.xyz.</p>
          <div class="iris-fb9__actions">
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
          </div>
        `;
      }
      if (id === 'workshop') {
        return `
          <div class="iris-fb9__panel-eyebrow">Island 03 · Build Your Website</div>
          <h3>Dream Website Studio</h3>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            <input id="fb9-wb-name" placeholder="Brand / Creator name" style="padding:8px 10px;border-radius:8px;background:#040a14;border:1px solid rgba(120,220,232,0.3);color:#fff;font-size:13px">
            <select id="fb9-wb-type" style="padding:8px 10px;border-radius:8px;background:#040a14;border:1px solid rgba(120,220,232,0.3);color:#fff;font-size:13px">
              <option>Creator Rewards Platform</option>
              <option>Streaming &amp; Race Hub</option>
              <option>Esports Battle Arena</option>
              <option>Custom Portfolio</option>
            </select>
          </div>
          <div class="iris-fb9__actions">
            <a class="iris-fb9__btn" id="fb9-wb-mail" href="mailto:${esc(email)}?subject=${encodeURIComponent('Dream Website Brief')}">Open Email Draft ↗</a>
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
          </div>
        `;
      }
      if (id === 'well') {
        return `
          <div class="iris-fb9__panel-eyebrow">Island 04 · The Wishing Well</div>
          <h3>Release a Lantern</h3>
          <p style="color:#FFE6A3"><em>&ldquo;Some wishes become stars. Others become extraordinary projects. Leave yours here.&rdquo;</em></p>
          <div class="iris-fb9__actions">
            <button type="button" class="iris-fb9__btn" id="fb9-release-lantern">Release Star Lantern</button>
            <a class="iris-fb9__btn iris-fb9__btn--ghost" href="mailto:${esc(email)}?subject=${encodeURIComponent('Project Enquiry — Beyond the Iris')}">Email ${esc(email)} ↗</a>
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" id="fb9-copy-email">Copy Email</button>
            <a class="iris-fb9__btn iris-fb9__btn--ghost" href="${esc(ig)}" target="_blank" rel="noopener noreferrer">${esc(igHandle)} ↗</a>
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
          </div>
        `;
      }
      if (frags.length >= 5) {
        return `
          <div class="iris-fb9__panel-eyebrow">Island 05 · Lucid Sanctuary Open</div>
          <h3>The Hidden Truth</h3>
          <p>All five Iris Fragments burn in harmony. Step forward to witness what lived behind the eye all along.</p>
          <div class="iris-fb9__actions">
            <button type="button" class="iris-fb9__btn" id="fb9-trigger-ending">Awaken The Hidden Truth</button>
            <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
          </div>
        `;
      }
      return `
        <div class="iris-fb9__panel-eyebrow">Island 05 · The Forgotten Realm</div>
        <h3>The Sealed Iris Gate</h3>
        <p>${frags.length} of 5 Iris Fragments restored. Tap the golden sparks floating beside each island to awaken this gateway right here.</p>
        <div class="iris-fb9__actions">
          <button type="button" class="iris-fb9__btn iris-fb9__btn--ghost" data-fb9-back>Back to Sky</button>
        </div>
      `;
    };

    const clearSelection = () => {
      selectedId = null;
      root.classList.remove('has-focus', 'is-flying');
      panel.classList.remove('is-open');
      root.querySelectorAll('.iris-fb9__island').forEach((el) => el.classList.remove('is-selected'));
      root.querySelectorAll('.iris-fb9__dock-btn').forEach((el) => el.classList.remove('is-active'));
      targetX = 0;
      targetY = 0;
      targetZ = 1;
      if (prefersReducedMotion) {
        camX = 0; camY = 0; camZ = 1; applyCamVars();
      }
    };

    const focusIsland = (id) => {
      const def = islandDefs.find((d) => d.id === id);
      if (!def) return;
      selectedId = id;
      settingsPop.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
      root.classList.add('has-focus', 'is-flying');
      whisper?.classList.add('is-gone');

      root.querySelectorAll('.iris-fb9__island').forEach((el) => {
        el.classList.toggle('is-selected', el.getAttribute('data-fb9-id') === id);
      });
      root.querySelectorAll('.iris-fb9__dock-btn').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-fb9-jump') === id);
      });

      const isMobile = window.innerWidth <= 768;
      const offsetX = isMobile ? 0 : -window.innerWidth * 0.16;
      const offsetY = isMobile ? -window.innerHeight * 0.14 : 0;
      targetZ = isMobile ? 1.24 : 1.42;
      targetX = (50 - def.xPct) / 100 * window.innerWidth * targetZ + offsetX;
      targetY = (50 - def.yPct) / 100 * window.innerHeight * targetZ + offsetY;
      clampCam();

      if (prefersReducedMotion) {
        camX = targetX; camY = targetY; camZ = targetZ; applyCamVars();
      }

      const btn = root.querySelector(`[data-fb9-id="${id}"]`);
      if (btn) {
        const r = btn.getBoundingClientRect();
        spawnBurst(r.left + r.width * 0.5, r.top + r.height * 0.5, def.accent, 18);
      }

      panel.innerHTML = buildPanelHtml(id);
      panel.classList.add('is-open');
      bindPanelActions();
    };

    const fragMap = {
      origin: 'frag-origin',
      archive: 'frag-archive',
      well: 'frag-waterfall',
      workshop: 'frag-workshop',
      unknown: 'frag-astronaut',
    };
    const syncFbFragments = () => {
      try {
        const s = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
        const list = Array.isArray(s.fragments) ? s.fragments : [];
        const statusEl = root.querySelector('#fb9-frag-status');
        if (statusEl) statusEl.textContent = `Fragments: ${list.length}/5 · Drag sky · Click island`;
        Object.entries(fragMap).forEach(([islId, fragId]) => {
          root.querySelector(`[data-fb9-frag="${islId}"]`)?.classList.toggle('is-got', list.includes(fragId));
        });
      } catch {}
    };
    syncFbFragments();

    const lumiEl = root.querySelector('#fb9-lumi');
    const moveLumiTo = (xPct, yPct) => {
      if (lumiEl) {
        lumiEl.style.left = `${xPct}%`;
        lumiEl.style.top = `${Math.max(12, yPct - 8)}%`;
      }
    };

    const bindPanelActions = () => {
      panel.querySelector('[data-fb9-back]')?.addEventListener('click', clearSelection);
      panel.querySelector('#fb9-copy-email')?.addEventListener('click', (ev) => {
        void navigator.clipboard?.writeText(email).catch(() => {});
        ev.currentTarget.textContent = 'Copied';
      });
      panel.querySelector('#fb9-release-lantern')?.addEventListener('click', () => {
        const lan = document.createElement('div');
        lan.className = 'iris-fb9__lantern';
        lan.style.left = `${window.innerWidth * 0.42}px`;
        lan.style.top = `${window.innerHeight * 0.44}px`;
        document.body.appendChild(lan);
        window.requestAnimationFrame(() => {
          lan.style.transform = `translate(${(Math.random() - 0.5) * 160}px, -${window.innerHeight * 0.72}px) scale(0.35)`;
          lan.style.opacity = '0';
        });
        window.setTimeout(() => lan.remove(), 4000);
      });
      panel.querySelector('#fb9-trigger-ending')?.addEventListener('click', () => {
        try {
          const s = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
          s.secretSeen = true;
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
        } catch {}
        hero.classList.add('iris-universe-awakened');
        cleanup();
        showReturnWhisper();
      });
      const wbName = panel.querySelector('#fb9-wb-name');
      const wbType = panel.querySelector('#fb9-wb-type');
      const wbMail = panel.querySelector('#fb9-wb-mail');
      if (wbName && wbType && wbMail) {
        const upd = () => {
          const b = wbName.value || 'My Creator Hub';
          wbMail.href = `mailto:${email}?subject=${encodeURIComponent(`Dream Website Brief — ${b}`)}&body=${encodeURIComponent(`Brand: ${b}\nCategory: ${wbType.value}\nSent from Beyond the Iris.`)}`;
        };
        wbName.addEventListener('input', upd);
        wbType.addEventListener('change', upd);
      }
    };

    root.querySelector('#fb9-pass-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      settingsPop.hidden = true;
      panel.innerHTML = buildPanelHtml('passport');
      panel.classList.add('is-open');
      bindPanelActions();
    });

    root.querySelectorAll('[data-fb9-frag]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const islId = btn.getAttribute('data-fb9-frag');
        const fragId = fragMap[islId];
        if (!fragId) return;
        try {
          const s = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
          const set = new Set(Array.isArray(s.fragments) ? s.fragments : []);
          set.add(fragId);
          s.fragments = Array.from(set);
          if (s.fragments.length >= 5) { s.secretUnlocked = true; s.lucidUnlocked = true; }
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
        } catch {}
        const r = btn.getBoundingClientRect();
        spawnBurst(r.left + r.width * 0.5, r.top + r.height * 0.5, '#FFE6A3', 22);
        syncFbFragments();
        if (selectedId === 'unknown') {
          panel.innerHTML = buildPanelHtml('unknown');
          bindPanelActions();
        }
      });
    });

    root.querySelectorAll('.iris-fb9__island').forEach((btn) => {
      btn.addEventListener('pointerenter', () => {
        hoveredIsland = btn;
        const r = btn.getBoundingClientRect();
        const def = islandDefs.find((d) => d.id === btn.getAttribute('data-fb9-id'));
        if (def) moveLumiTo(def.xPct, def.yPct);
        spawnBurst(r.left + r.width * 0.5, r.top + r.height * 0.5, def?.accent || '#78DCE8', 8);
      });
      btn.addEventListener('pointerleave', () => {
        if (hoveredIsland === btn) hoveredIsland = null;
      });
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target.closest('[data-fb9-frag]')) return;
        if (dragDist > 8) return;
        const id = btn.getAttribute('data-fb9-id');
        if (selectedId === id) clearSelection();
        else focusIsland(id);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const id = btn.getAttribute('data-fb9-id');
          if (selectedId === id) clearSelection();
          else focusIsland(id);
        }
      });
    });

    root.querySelectorAll('[data-fb9-jump]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        focusIsland(btn.getAttribute('data-fb9-jump'));
      });
    });

    settingsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = settingsPop.hidden;
      if (open && selectedId) clearSelection();
      settingsPop.hidden = !open;
      settingsBtn.setAttribute('aria-expanded', String(open));
    });

    // Pointer drag + parallax + wheel zoom
    const onPointerDown = (e) => {
      if (e.target.closest('button, a, .iris-fb9__panel, .iris-fb9__settings, .iris-fb9__dock, .iris-fb9__hud')) return;
      dragging = true;
      dragDist = 0;
      lastPX = e.clientX;
      lastPY = e.clientY;
      root.classList.add('is-dragging');
      settingsPop.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
    };

    const onPointerMove = (e) => {
      if (!prefersReducedMotion && !selectedId) {
        mousePX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * -28;
        mousePY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * -18;
      }
      if (!dragging) return;
      const dx = e.clientX - lastPX;
      const dy = e.clientY - lastPY;
      lastPX = e.clientX;
      lastPY = e.clientY;
      dragDist += Math.hypot(dx, dy);
      if (selectedId && dragDist > 12) clearSelection();
      targetX += dx;
      targetY += dy;
      clampCam();
    };

    const onPointerUp = () => {
      dragging = false;
      root.classList.remove('is-dragging');
    };

    const onWheel = (e) => {
      if (e.target.closest('.iris-fb9__panel')) return;
      e.preventDefault();
      if (selectedId) clearSelection();
      targetZ += e.deltaY * -0.0008;
      clampCam();
    };

    const getFocusables = () =>
      Array.from(root.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')).filter(
        (el) => !el.disabled && el.offsetParent !== null
      );

    const onKeyDown = (e) => {
      heldKeys.add(e.code);
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!settingsPop.hidden) {
          settingsPop.hidden = true;
          settingsBtn.setAttribute('aria-expanded', 'false');
        } else if (selectedId) {
          clearSelection();
        } else {
          cleanup();
        }
        return;
      }
      if (e.key === 'Tab') {
        const items = getFocusables();
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    const onKeyUp = (e) => heldKeys.delete(e.code);

    const cleanup = () => {
      window.clearTimeout(whisperTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvases);
      root.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      root.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      root.remove();
      activeFallbackCleanup = null;
      restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
    };

    activeFallbackCleanup = cleanup;
    window.addEventListener('resize', resizeCanvases);
    root.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    root.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    wakeBtn.addEventListener('click', cleanup);
    window.setTimeout(() => wakeBtn.focus(), 60);
  };

  // =====================================================================
  // 5-STAGE CINEMATIC PORTAL ENTRY (~2.5s):
  // Recognition -> Attraction -> Entering the Iris -> The Void -> Awakening
  // =====================================================================
  const playChoreographedEntry = () =>
    new Promise((resolve) => {
      const fx = document.createElement('div');
      fx.className = 'iris-entry-fx';
      fx.setAttribute('aria-hidden', 'true');

      const cv = document.createElement('canvas');
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
      fx.appendChild(cv);

      const dot = document.createElement('div');
      dot.className = 'iris-entry-point';
      fx.appendChild(dot);

      const entryHud = document.createElement('div');
      entryHud.className = 'iris-entry-hud';
      const entryText = document.createElement('span');
      entryText.textContent = 'Entering the iris…';
      const entrySkip = document.createElement('button');
      entrySkip.type = 'button';
      entrySkip.className = 'iris-entry-skip';
      entrySkip.textContent = 'Skip';
      entryHud.append(entryText, entrySkip);
      fx.appendChild(entryHud);

      let skippedEarly = false;
      let abortedEarly = false;
      const onEntryKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          abortedEarly = true;
        } else if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          skippedEarly = true;
        }
      };
      window.addEventListener('keydown', onEntryKey);
      entrySkip.addEventListener('click', () => { skippedEarly = true; });
      window.setTimeout(() => {
        if (!skippedEarly && !abortedEarly && entryHud.isConnected) entryHud.classList.add('is-visible');
      }, 260);

      document.body.appendChild(fx);
      const ctx = cv.getContext('2d');

      const startCoords = syncOriginVars();
      document.documentElement.style.setProperty('--dot-x', `${startCoords.x.toFixed(1)}px`);
      document.documentElement.style.setProperty('--dot-y', `${startCoords.y.toFixed(1)}px`);

      // Stage 1 — Recognition (0.0–0.4s): lock gaze directly at viewer & contract pupil briefly
      window.__IRIS_EYE_OVERRIDE__ = { gx: 0, gy: 0 };
      hero.classList.add('iris-phase-contract');
      document.body.classList.add('iris-entry-dim');

      const streakSeeds = Array.from({ length: 145 }, () => ({
        a: Math.random() * Math.PI * 2,
        r: 14 + Math.random() * 90,
        sp: 2.3 + Math.random() * 5.8,
        w: 0.8 + Math.random() * 1.9,
        c: ['#E4F5FF', '#78DCE8', '#FFE6A3', '#3DE0A8'][Math.floor(Math.random() * 4)],
      }));

      // Fragmented memory glints & faint constellation nodes inside Stage 4 (The Void)
      const memories = Array.from({ length: 24 }, (_, idx) => ({
        a: (idx / 24) * Math.PI * 2 + Math.random() * 0.3,
        r: 22 + Math.random() * 140,
        sp: 1.4 + Math.random() * 3.1,
        sz: 6 + Math.random() * 18,
        hue: idx % 3 === 0 ? '#78DCE8' : idx % 3 === 1 ? '#FFE6A3' : '#3DE0A8',
      }));

      const t0 = performance.now();
      let stage2 = false;
      let stage3 = false;
      let stage4 = false;
      let stage5 = false;

      const step = (now) => {
        const elapsed = (now - t0) / 1000;
        const drift = Math.min(1, Math.max(0, (elapsed - 1.25) / 0.6));
        const ox = startCoords.x + (cv.width * 0.5 - startCoords.x) * drift;
        const oy = startCoords.y + (cv.height * 0.5 - startCoords.y) * drift;

        document.documentElement.style.setProperty('--iris-ox', `${ox.toFixed(1)}px`);
        document.documentElement.style.setProperty('--iris-oy', `${oy.toFixed(1)}px`);
        document.documentElement.style.setProperty('--dot-x', `${ox.toFixed(1)}px`);
        document.documentElement.style.setProperty('--dot-y', `${oy.toFixed(1)}px`);

        // Stage 2 — Attraction (0.4–1.0s): rapid dilation + iris fibres glow + dim surroundings
        if (!stage2 && elapsed >= 0.4) {
          stage2 = true;
          hero.classList.remove('iris-phase-contract');
          hero.classList.add('iris-phase-dilate');
        }
        // Stage 3 — Entering the Iris (1.0–1.75s): camera dive with lensing + chromatic streaks
        if (!stage3 && elapsed >= 1.0) {
          stage3 = true;
          document.body.classList.add('iris-portal-zooming');
        }
        // Stage 4 — The Void (1.75–2.45s): constellations & memory shards before awakening
        if (!stage4 && elapsed >= 1.75) {
          stage4 = true;
          document.body.classList.add('iris-portal-dark');
          dot.classList.add('is-visible');
        }
        // Stage 5 — Awakening (2.3s+): single bright soft flash
        if (!stage5 && elapsed >= 2.28) {
          stage5 = true;
          dot.classList.add('is-bloom');
        }

        if (ctx) {
          ctx.clearRect(0, 0, cv.width, cv.height);
          const maxDim = Math.hypot(cv.width, cv.height);

          if (elapsed >= 0.4 && elapsed < 1.88) {
            const p = Math.min(1, (elapsed - 0.4) / 1.4);

            // Expanding iris fibre rings + gravitational lensing arcs
            for (let r = 0; r < 4; r++) {
              const rp = (p * 1.45 + r * 0.24) % 1;
              const rad = 16 + rp * rp * maxDim * 0.56;
              ctx.strokeStyle =
                r % 2 === 0
                  ? `rgba(61, 224, 168, ${(0.24 * (1 - rp)).toFixed(3)})`
                  : `rgba(120, 220, 232, ${(0.18 * (1 - rp)).toFixed(3)})`;
              ctx.lineWidth = 1.1 + (1 - rp) * 3.8;
              ctx.beginPath();
              ctx.arc(ox, oy, rad, 0, Math.PI * 2);
              ctx.stroke();
            }

            // Stage 3 chromatic aberration + radial streaks
            if (elapsed >= 0.96) {
              const lp = Math.min(1, (elapsed - 0.96) / 0.8);
              ctx.lineCap = 'round';
              for (const s of streakSeeds) {
                const oldR = s.r;
                s.r += s.sp * (4.5 + lp * 24);
                if (s.r > maxDim * 0.68) s.r = 14 + Math.random() * 44;
                const x1 = ox + Math.cos(s.a) * oldR;
                const y1 = oy + Math.sin(s.a) * oldR;
                const x2 = ox + Math.cos(s.a) * s.r;
                const y2 = oy + Math.sin(s.a) * s.r;
                if (y1 > cv.height - 92 && y2 > cv.height - 92) continue;

                const alpha = Math.min(0.9, lp * 0.9) * (1 - Math.max(0, (elapsed - 1.72) / 0.16));
                // Subtle red/cyan chromatic fringe on speed streaks
                ctx.globalAlpha = alpha * 0.28;
                ctx.strokeStyle = '#ff6b6b';
                ctx.lineWidth = s.w * 0.9;
                ctx.beginPath();
                ctx.moveTo(x1 + 2.2, y1);
                ctx.lineTo(x2 + 2.2, y2);
                ctx.stroke();

                const grad = ctx.createLinearGradient(x1, y1, x2, y2);
                grad.addColorStop(0, 'rgba(3,6,9,0)');
                grad.addColorStop(0.6, s.c);
                grad.addColorStop(1, '#FFFFFF');
                ctx.strokeStyle = grad;
                ctx.globalAlpha = alpha;
                ctx.lineWidth = s.w * (0.9 + lp * 1.1);
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
              }
              ctx.globalAlpha = 1;
            }

            if (elapsed > 1.48) {
              const dp = Math.min(1, (elapsed - 1.48) / 0.34);
              ctx.fillStyle = `rgba(3, 6, 9, ${dp.toFixed(3)})`;
              ctx.fillRect(0, 0, cv.width, cv.height);
            }
          } else if (elapsed >= 1.88) {
            // Stage 4 — The Void: stars, constellation lines & fragmented memory shards
            ctx.fillStyle = '#030609';
            ctx.fillRect(0, 0, cv.width, cv.height);
            const vp = Math.min(1, (elapsed - 1.88) / 0.56);
            const prev = [];
            for (const m of memories) {
              m.r += m.sp * (6 + vp * 18);
              const mx = ox + Math.cos(m.a) * m.r;
              const my = oy + Math.sin(m.a) * m.r;
              prev.push({ x: mx, y: my });
              ctx.globalAlpha = (1 - vp * 0.65) * 0.58;
              ctx.fillStyle = m.hue;
              ctx.beginPath();
              ctx.arc(mx, my, 1.4 + vp * 1.8, 0, Math.PI * 2);
              ctx.fill();
              // Soft luminous memory bokeh orb (organic, zero boxy wireframe rects!)
              const mRad = 3 + m.sz * (0.45 + vp * 0.5);
              const mg = ctx.createRadialGradient(mx, my, 0, mx, my, mRad);
              mg.addColorStop(0, '#FFFFFF');
              mg.addColorStop(0.28, m.hue);
              mg.addColorStop(1, 'rgba(3,6,9,0)');
              ctx.fillStyle = mg;
              ctx.globalAlpha = (1 - vp * 0.65) * 0.52;
              ctx.beginPath();
              ctx.arc(mx, my, mRad, 0, Math.PI * 2);
              ctx.fill();
            }
            // Constellation threads connecting nearby void stars
            ctx.strokeStyle = 'rgba(120, 220, 232, 0.14)';
            ctx.lineWidth = 0.8;
            ctx.globalAlpha = (1 - vp * 0.8) * 0.85;
            for (let i = 0; i < prev.length - 1; i += 2) {
              ctx.beginPath();
              ctx.moveTo(prev[i].x, prev[i].y);
              ctx.lineTo(prev[i + 1].x, prev[i + 1].y);
              ctx.stroke();
            }
            ctx.globalAlpha = 1;
          }
        }

        if (abortedEarly) {
          window.removeEventListener('keydown', onEntryKey);
          fx.remove();
          resolve(null);
        } else if (skippedEarly || elapsed >= 2.52) {
          window.removeEventListener('keydown', onEntryKey);
          resolve(fx);
        } else {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    });

  // Procedural star tunnel for reverse Wake Up / failed video decode
  const playWarpTunnel = (originX, originY, reverse = false) =>
    new Promise((resolve) => {
      if (prefersReducedMotion) { resolve(); return; }
      const overlay = document.createElement('div');
      overlay.className = 'iris-tunnel-overlay';
      const canvas = document.createElement('canvas');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      overlay.appendChild(canvas);
      document.body.appendChild(overlay);

      const ctx = canvas.getContext('2d');
      const cx = reverse ? canvas.width * 0.5 : originX;
      const cy = reverse ? canvas.height * 0.5 : originY;
      const stars = Array.from({ length: 180 }, () => ({
        a: Math.random() * Math.PI * 2,
        r: reverse ? 70 + Math.random() * 620 : 6 + Math.random() * 44,
        speed: 1.4 + Math.random() * 4.8,
        c: ['#E4F5FF', '#78DCE8', '#FFE6A3', '#8885C9'][Math.floor(Math.random() * 4)],
      }));

      const dur = reverse ? 1050 : 2100;
      const t0 = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        ctx.fillStyle = reverse ? 'rgba(3, 6, 9, 0.24)' : 'rgba(3, 6, 9, 0.18)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const maxDim = Math.hypot(canvas.width, canvas.height);
        ctx.lineCap = 'round';
        for (const s of stars) {
          const oldR = s.r;
          s.r = reverse ? Math.max(2, s.r - s.speed * (10 + (1 - p) * 18)) : s.r + s.speed * (7 + ease * 24);
          if (!reverse && s.r > maxDim * 0.65) s.r = 8 + Math.random() * 38;
          s.a += reverse ? -0.014 : 0.016;
          ctx.lineWidth = 1.4 + (s.speed / 6.2) * 2.1;
          ctx.strokeStyle = s.c;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(s.a) * oldR, cy + Math.sin(s.a) * oldR);
          ctx.lineTo(cx + Math.cos(s.a) * s.r, cy + Math.sin(s.a) * s.r);
          ctx.stroke();
        }
        if (p < 1) window.requestAnimationFrame(step);
        else { overlay.remove(); resolve(); }
      };
      step(t0 + 16);
    });

  // =====================================================================
  // PHASE 03 — DESKTOP 16:9 FOREST-EXTENDED CYCLING VIDEO + PORTRAIT MOBILE
  // Original warp-transition.mp4 (1080x1920) stays 100% untouched.
  // =====================================================================
  const playWarpVideo = (softFlash, onVideoStarted, initialMuted) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-video-overlay';
      wrap.setAttribute('aria-label', 'Cycling dream transition into Beyond the Iris');

      // Matching painted forest environment extending across desktop 16:9 sides
      const wings = document.createElement('div');
      wings.className = 'iris-video-wings';
      wings.setAttribute('aria-hidden', 'true');

      const vignette = document.createElement('div');
      vignette.className = 'iris-video-edge-vignette';

      const video = document.createElement('video');
      video.className = 'iris-video-el';
      video.src = WARP_VIDEO_URL;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.preload = 'auto';
      video.controls = false;
      video.loop = false;

      // Cross-boundary drifting glowing wildflowers, spores & fireflies spanning full width
      const pCanvas = document.createElement('canvas');
      pCanvas.className = 'iris-video-particles';
      pCanvas.setAttribute('aria-hidden', 'true');
      const pCtx = pCanvas.getContext('2d');
      const resizePCanvas = () => {
        pCanvas.width = window.innerWidth;
        pCanvas.height = window.innerHeight;
      };
      resizePCanvas();
      window.addEventListener('resize', resizePCanvas);

      const bridgeParticles = Array.from({ length: 68 }, (_, i) => ({
        x: Math.random(),
        y: Math.random(),
        vx: (i % 2 === 0 ? 1 : -1) * (0.008 + Math.random() * 0.02),
        vy: -0.01 - Math.random() * 0.022,
        r: 0.9 + Math.random() * 2.1,
        ph: Math.random() * Math.PI * 2,
        c: ['#E4F5FF', '#FFE6A3', '#78DCE8', '#3DE0A8'][i % 4],
      }));

      const controls = document.createElement('div');
      controls.className = 'iris-video-controls';

      let currentMuted = initialMuted;
      const muteBtn = document.createElement('button');
      muteBtn.type = 'button';
      muteBtn.className = 'iris-video-btn iris-video-btn--icon';
      muteBtn.setAttribute('aria-label', currentMuted ? 'Unmute audio' : 'Mute audio');
      muteBtn.innerHTML = currentMuted ? ICON_VOL_OFF : ICON_VOL_ON;

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'iris-video-btn';
      skipBtn.setAttribute('aria-label', 'Skip intro into dream world');
      skipBtn.innerHTML = `${ICON_SKIP}<span>Skip Intro</span>`;

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'iris-video-btn iris-video-btn--icon';
      closeBtn.setAttribute('aria-label', 'Return to portfolio');
      closeBtn.innerHTML = ICON_CLOSE;

      const progressWrap = document.createElement('div');
      progressWrap.className = 'iris-video-progress';
      const progressFill = document.createElement('div');
      progressFill.className = 'iris-video-progress__fill';
      progressWrap.appendChild(progressFill);

      controls.append(muteBtn, skipBtn, closeBtn);
      wrap.append(wings, vignette, video, pCanvas, controls, progressWrap);
      document.body.appendChild(wrap);

      let finished = false;
      let bridgeStarted = false;
      let fxRaf = 0;
      let idleTimer = 0;

      const resetIdle = () => {
        wrap.classList.remove('is-idle');
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => wrap.classList.add('is-idle'), 4800);
      };
      wrap.addEventListener('pointermove', resetIdle, { passive: true });
      wrap.addEventListener('touchstart', resetIdle, { passive: true });
      wrap.addEventListener('focusin', resetIdle);

      const bridgeEl = document.createElement('div');
      bridgeEl.className = 'iris-bridge-overlay';
      bridgeEl.innerHTML = `<img src="${BRIDGE_IMG_URL}" alt="" aria-hidden="true">`;
      const onBridgeStart = () => {
        if (!bridgeEl.isConnected) document.body.appendChild(bridgeEl);
        window.requestAnimationFrame(() => bridgeEl.classList.add('is-visible'));
      };

      const renderLoop = (now) => {
        if (finished) return;
        const t = now * 0.001;
        if (video.duration > 0) {
          const frac = Math.max(0, Math.min(1, video.currentTime / video.duration));
          progressFill.style.transform = `scaleX(${frac.toFixed(4)})`;
          if (!bridgeStarted && video.duration - video.currentTime <= 0.65) {
            bridgeStarted = true;
            onBridgeStart();
          }
        }
        if (pCtx && !prefersReducedMotion && window.innerWidth > window.innerHeight) {
          const w = pCanvas.width;
          const h = pCanvas.height;
          pCtx.clearRect(0, 0, w, h);
          for (const p of bridgeParticles) {
            p.x = (p.x + p.vx * 0.016 + 1) % 1;
            p.y = (p.y + p.vy * 0.016 + 1) % 1;
            const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.2 + p.ph));
            pCtx.globalAlpha = alpha;
            pCtx.fillStyle = p.c;
            pCtx.beginPath();
            pCtx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
            pCtx.fill();
          }
          pCtx.globalAlpha = 1;
        }
        fxRaf = window.requestAnimationFrame(renderLoop);
      };

      const cleanup = (outcome) => {
        if (finished) return;
        finished = true;
        window.cancelAnimationFrame(fxRaf);
        window.clearTimeout(idleTimer);
        window.clearTimeout(safetyTimer);
        window.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', resizePCanvas);
        if (outcome === 'ended' || outcome === 'skipped') {
          if (!bridgeEl.isConnected) {
            document.body.appendChild(bridgeEl);
            bridgeEl.classList.add('is-visible');
          }
        } else {
          bridgeEl.remove();
        }
        try {
          video.pause();
          video.removeAttribute('src');
          video.load();
        } catch {}
        wrap.remove();
        resolve({ outcome, muted: currentMuted, bridgeEl: outcome === 'ended' || outcome === 'skipped' ? bridgeEl : null });
      };

      const onKey = (e) => {
        resetIdle();
        if (e.key === 'Escape') { e.preventDefault(); cleanup('closed'); }
        else if (e.key === 'm' || e.key === 'M') muteBtn.click();
        else if (e.key === ' ' || e.key === 'Enter') {
          if (document.activeElement === muteBtn || document.activeElement === closeBtn) return;
          e.preventDefault();
          cleanup('skipped');
        }
      };
      window.addEventListener('keydown', onKey);

      muteBtn.addEventListener('click', () => {
        currentMuted = !currentMuted;
        video.muted = currentMuted;
        muteBtn.innerHTML = currentMuted ? ICON_VOL_OFF : ICON_VOL_ON;
        muteBtn.setAttribute('aria-label', currentMuted ? 'Unmute audio' : 'Mute audio');
        writeMutedPref(currentMuted);
        resetIdle();
      });
      skipBtn.addEventListener('click', () => cleanup('skipped'));
      closeBtn.addEventListener('click', () => cleanup('closed'));
      video.addEventListener('ended', () => cleanup('ended'), { once: true });
      video.addEventListener('error', () => cleanup('error'), { once: true });

      const safetyTimer = window.setTimeout(() => cleanup('error'), 18000);

      const startPlay = async () => {
        try {
          video.muted = currentMuted;
          await video.play();
        } catch {
          try {
            currentMuted = true;
            video.muted = true;
            muteBtn.innerHTML = ICON_VOL_OFF;
            muteBtn.setAttribute('aria-label', 'Unmute audio');
            await video.play();
          } catch {
            cleanup('error');
            return;
          }
        }
        window.requestAnimationFrame(() => {
          wrap.classList.add('is-active');
          softFlash?.classList.add('is-dissolve');
          window.setTimeout(() => softFlash?.remove(), 950);
          resetIdle();
        });
        onVideoStarted?.();
        fxRaf = window.requestAnimationFrame(renderLoop);
      };
      void startPlay();
    });

  const enterDreamWorld = async () => {
    if (launching || activeWorld) return;
    launching = true;
    savedScrollY = window.scrollY;
    hovering = false;
    hero.classList.remove('iris-portal-hover');
    document.body.classList.remove('iris-hover-dim');
    const unifiedMuted = readMutedPref();
    const stopHeartbeat = playPortalHeartbeat(unifiedMuted);

    if (!prefersReducedMotion && !document.fullscreenElement) {
      const el = document.documentElement;
      const reqFs = el.requestFullscreen || el.webkitRequestFullscreen;
      if (reqFs) {
        try { void Promise.resolve(reqFs.call(el)).catch(() => {}); } catch {}
      }
    }

    const originCoords = getPupilCenter();
    const modPromise = preloadModule();

    let preparedWorld = null;
    let worldReadyPromise = null;
    let fatalPrepError = null;
    let worldReadyResolved = false;

    const beginSilentWorldPrep = () => {
      if (worldReadyPromise) return worldReadyPromise;
      worldReadyPromise = (async () => {
        const res = await modPromise;
        if (!res || !res.ok || !res.mod) {
          fatalPrepError = { reason: 'module-import-error', detail: lastImportError || res?.error || '' };
          return false;
        }
        const mod = res.mod;
        if (!mod.isWebGL2Available || !mod.isWebGL2Available()) {
          fatalPrepError = { reason: 'webgl2-unsupported', detail: '' };
          return false;
        }
        return await new Promise((resolveReady) => {
          try {
            let settled = false;
            const finish = (ok) => {
              if (settled) return;
              settled = true;
              worldReadyResolved = ok;
              resolveReady(ok);
            };
            const timeout = window.setTimeout(() => finish(true), 6000);
            preparedWorld = mod.launchDreamWorld({
              config: window.PIXELHAUS_CONFIG,
              reducedMotion: prefersReducedMotion,
              assetBase: './',
              originScreenPos: originCoords,
              initialMuted: readMutedPref(),
              silentMount: true,
              onReady: () => {
                window.clearTimeout(timeout);
                finish(true);
              },
              onMuteChange: (m) => writeMutedPref(m),
              onFatalError: (reason, detail) => {
                window.clearTimeout(timeout);
                fatalPrepError = { reason, detail: detail || '' };
                if (activeWorld || preparedWorld) {
                  try { (activeWorld || preparedWorld)?.dispose?.(); } catch {}
                  activeWorld = null;
                  preparedWorld = null;
                  showDreamFallback(reason, detail || '');
                }
                finish(false);
              },
              onWakeUp: async (finalState) => {
                if (typeof finalState?.muted === 'boolean') writeMutedPref(finalState.muted);
                const sawSecret = Boolean(finalState?.secretSeen);
                activeWorld = null;
                preparedWorld = null;
                await playWarpTunnel(originCoords.x, originCoords.y, true);
                restorePortfolio({ blink: true, focusTrigger: true, secretSeen: sawSecret });
              },
            });
          } catch (err) {
            fatalPrepError = { reason: 'renderer-init-error', detail: err instanceof Error ? err.message : String(err || '') };
            resolveReady(false);
          }
        });
      })();
      return worldReadyPromise;
    };

    let bridgeEl = null;

    if (!prefersReducedMotion) {
      const fx = await playChoreographedEntry();
      stopHeartbeat();
      if (!fx) {
        restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
        return;
      }

      const softFlash = document.createElement('div');
      softFlash.className = 'iris-dream-flash is-peak';
      document.body.appendChild(softFlash);
      fx.remove();

      const videoRes = await playWarpVideo(softFlash, () => {
        void beginSilentWorldPrep();
      }, unifiedMuted);

      if (videoRes.outcome === 'closed') {
        try { preparedWorld?.dispose?.(); } catch {}
        preparedWorld = null;
        softFlash.remove();
        restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
        return;
      }

      bridgeEl = videoRes.bridgeEl;
      if (videoRes.outcome === 'error') {
        void beginSilentWorldPrep();
        await playWarpTunnel(originCoords.x, originCoords.y, false);
        if (!bridgeEl) {
          bridgeEl = document.createElement('div');
          bridgeEl.className = 'iris-bridge-overlay is-visible';
          bridgeEl.innerHTML = `<img src="${BRIDGE_IMG_URL}" alt="" aria-hidden="true">`;
          document.body.appendChild(bridgeEl);
        }
      }
      softFlash.remove();
    } else {
      stopHeartbeat();
    }

    await beginSilentWorldPrep();

    if (fatalPrepError || !preparedWorld) {
      bridgeEl?.remove();
      showDreamFallback(fatalPrepError?.reason || 'renderer-init-error', fatalPrepError?.detail || '');
      return;
    }

    activeWorld = preparedWorld;
    document.body.style.overflow = 'hidden';
    if (typeof activeWorld.setMuted === 'function') activeWorld.setMuted(readMutedPref());
    if (typeof activeWorld.presentWorld === 'function') activeWorld.presentWorld();

    if (bridgeEl) {
      await new Promise((r) => window.setTimeout(r, worldReadyResolved ? 160 : 280));
      bridgeEl.classList.add('is-dissolve');
      window.setTimeout(() => bridgeEl?.remove(), 1400);
    }
  };

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    void enterDreamWorld();
  });

  window.__BEYOND_THE_IRIS_TRIGGER__ = enterDreamWorld;
  window.__BEYOND_THE_IRIS_TEST_FALLBACK__ = (reason = 'webgl2-unsupported') => {
    savedScrollY = window.scrollY;
    showDreamFallback(reason);
  };
})();
