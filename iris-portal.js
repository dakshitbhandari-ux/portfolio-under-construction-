/**
 * BEYOND THE IRIS V2 — Alive Eyeball, Choreographed Portal Entry,
 * Fit-Full Cycling Cinematic, Seamless Bridge & Interactive 2.5D Fallback.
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
  const MODULE_URL = './assets/beyond-the-iris/iris-world.js?v=12';
  const CSS_URL = './assets/beyond-the-iris/iris-world.css?v=12';
  const WARP_VIDEO_URL = './assets/beyond-the-iris/warp-transition.mp4?v=5';
  const BRIDGE_IMG_URL = './assets/beyond-the-iris/video-bridge.jpg?v=1';
  const FALLBACK_BG_URL = './assets/beyond-the-iris/fallback-forest.jpg?v=1';
  const STORAGE_KEY = 'pixelhaus_beyond_the_iris_v1';

  // Restore subtle universe reflection inside resting pupil if Secret Ending was completed!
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
    } catch {
      // Ignore quota/privacy restrictions
    }
  };

  // Ambient darkening vignette + discreet hover micro-label (zero ring/bubble)
  const envDim = document.createElement('div');
  envDim.className = 'iris-env-dim';
  envDim.setAttribute('aria-hidden', 'true');
  document.body.appendChild(envDim);

  const hoverCue = document.createElement('div');
  hoverCue.className = 'iris-hover-cue';
  hoverCue.setAttribute('aria-hidden', 'true');
  hoverCue.innerHTML = '<span>Enter Beyond the Iris</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  document.body.appendChild(hoverCue);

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

  // Phase 1: Irregular natural blinking every 4–9 seconds (with occasional soft double-blink)
  const triggerBlink = (className = 'is-natural-blink', durMs = 280) => {
    if (!eyelid || prefersReducedMotion) return Promise.resolve();
    eyelid.classList.add('is-js-blink');
    eyelid.classList.remove('is-natural-blink', 'is-portal-blink');
    void eyelid.offsetWidth; // restart keyframe cleanly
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
    const bImg = new Image();
    bImg.src = BRIDGE_IMG_URL;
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

  // Subtle gravitational dust pulled straight into the pupil center (no circular ring/bubble)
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
    if (!prefersReducedMotion) {
      ensureHoverCanvas();
      if (!hoverRaf) hoverRaf = window.requestAnimationFrame(tickHover);
    }
  });

  trigger.addEventListener('pointerleave', () => {
    hovering = false;
    // Remove hover cue & dim immediately when launching continuous entry shot
  hero.classList.remove('iris-portal-hover');
  document.body.classList.remove('iris-hover-dim');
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
      // Remove hover cue & dim immediately when launching continuous entry shot
  hero.classList.remove('iris-portal-hover');
  document.body.classList.remove('iris-hover-dim');
      document.body.classList.remove('iris-hover-dim');
    }
  });

  // Clean restoration helper guaranteed on every exit or failure path
  const restorePortfolio = (opts = { blink: true, focusTrigger: true }) => {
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
    if (opts.blink) {
      void triggerBlink('is-natural-blink', 280);
    }
    if (opts.focusTrigger) {
      window.setTimeout(() => {
        try {
          trigger.focus({ preventScroll: true });
        } catch {}
      }, 60);
    }
    launching = false;
  };

  // Phase 9: Interactive 2.5D Fallback Dream World with focus trap, parallax & Escape
  const REASON_COPY = {
    'webgl2-unsupported': 'WebGL2 is disabled or unavailable on this browser/device — you are exploring the atmospheric 2.5D dream passage.',
    'module-import-error': 'The interactive 3D module could not finish loading over this connection — you are exploring the 2.5D dream passage.',
    'renderer-init-error': 'Your graphics driver declined initializing the 3D scene — you are exploring the 2.5D dream passage.',
    'context-lost': 'The 3D graphics context was interrupted by your device — transitioned safely into the 2.5D dream passage.',
  };

  const showDreamFallback = (reason = 'webgl2-unsupported', detail = '') => {
    if (activeFallbackCleanup) activeFallbackCleanup();
    const cfg = window.PIXELHAUS_CONFIG || {};
    const projects = Array.isArray(cfg.projects) ? cfg.projects : [];
    const services = Array.isArray(cfg.services) ? cfg.services : [];
    const email = cfg.contact?.email || 'dakshitunoffical@gmail.com';
    const ig = cfg.contact?.instagram || 'https://www.instagram.com/pixelhausgoat/';
    const igHandle = cfg.contact?.instagramHandle || '@pixelhausgoat';

    const modal = document.createElement('div');
    modal.id = 'iris-webgl-fallback';
    modal.className = 'iris-fallback';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'iris-fb-title');

    const projectCards = projects
      .map(
        (p, idx) => `
          <a class="iris-fallback__card" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">
            <span class="iris-fallback__card-num">Archive 0${idx + 1} · ${esc(p.category)}</span>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.description)}</p>
            <span class="iris-fallback__card-cta">Open Live Site ↗</span>
          </a>
        `
      )
      .join('');

    modal.innerHTML = `
      <img class="iris-fallback__bg" src="${FALLBACK_BG_URL}" alt="" aria-hidden="true">
      <div class="iris-fallback__scrim" aria-hidden="true"></div>
      <canvas class="iris-fallback__canvas" aria-hidden="true"></canvas>
      <div class="iris-fallback__inner">
        <div class="iris-fallback__top">
          <span class="iris-fallback__badge">Beyond the Iris · 2.5D Passage</span>
          <button type="button" class="iris-fallback__wake" id="iris-fallback-close">
            <span>Wake Up</span>
            ${ICON_CLOSE}
          </button>
        </div>

        <div class="iris-fallback__hero">
          <h2 id="iris-fb-title">You&rsquo;ve finally arrived.</h2>
          <p>Explore the islands behind the iris right here — browse live projects, inspect the craft behind PixelhausGoat, or send a note straight into the sky.</p>
          <p class="iris-fallback__reason">${esc(REASON_COPY[reason] || REASON_COPY['webgl2-unsupported'])}${detail ? ` (${esc(detail)})` : ''}</p>
        </div>

        <div class="iris-fallback__grid">
          <button type="button" class="iris-fallback__card" data-fb-island="origin">
            <span class="iris-fallback__card-num">Island 01</span>
            <h3>The Origin</h3>
            <p>The identity, story, and creative direction behind PixelhausGoat.</p>
            <span class="iris-fallback__card-cta">Read Story</span>
          </button>
          <button type="button" class="iris-fallback__card" data-fb-island="workshop">
            <span class="iris-fallback__card-num">Island 03</span>
            <h3>The Workshop</h3>
            <p>Frontend engineering, leaderboards, motion systems, and creator hubs.</p>
            <span class="iris-fallback__card-cta">View Capabilities</span>
          </button>
          <button type="button" class="iris-fallback__card" data-fb-island="well">
            <span class="iris-fallback__card-num">Island 04</span>
            <h3>The Wishing Well</h3>
            <p>Send a project idea or message directly to ${esc(email)}.</p>
            <span class="iris-fallback__card-cta">Open Contact</span>
          </button>
          ${projectCards}
        </div>

        <div class="iris-fallback__detail" id="iris-fb-detail" hidden></div>
      </div>
    `;

    document.body.style.overflow = 'hidden';
    document.body.appendChild(modal);

    const bg = modal.querySelector('.iris-fallback__bg');
    const detailBox = modal.querySelector('#iris-fb-detail');
    const closeBtn = modal.querySelector('#iris-fallback-close');
    const cv = modal.querySelector('.iris-fallback__canvas');
    const ctx = cv?.getContext?.('2d');
    let fbRaf = 0;

    // Gentle parallax particles inside 2.5D fallback
    const resizeCv = () => {
      if (!cv) return;
      cv.width = window.innerWidth;
      cv.height = window.innerHeight;
    };
    resizeCv();
    const fireflies = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.9 + Math.random() * 1.9,
      sp: 0.008 + Math.random() * 0.018,
      ph: Math.random() * Math.PI * 2,
      col: ['#E4F5FF', '#78DCE8', '#FFE6A3', '#8885C9'][Math.floor(Math.random() * 4)],
    }));

    const drawFb = (now) => {
      if (!ctx || !cv) return;
      const t = now * 0.001;
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (const f of fireflies) {
        const px = ((f.x + Math.sin(t * 0.35 + f.ph) * 0.025) % 1) * cv.width;
        const py = ((f.y - t * f.sp * 0.25) % 1 + 1) % 1 * cv.height;
        const a = 0.28 + Math.sin(t * 1.8 + f.ph) * 0.32;
        ctx.globalAlpha = Math.max(0.08, a);
        ctx.fillStyle = f.col;
        ctx.beginPath();
        ctx.arc(px, py, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      fbRaf = window.requestAnimationFrame(drawFb);
    };
    if (!prefersReducedMotion && ctx) {
      fbRaf = window.requestAnimationFrame(drawFb);
    }

    const onPointerMove = (e) => {
      if (prefersReducedMotion || !bg) return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * -18;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * -12;
      bg.style.setProperty('--fb-px', `${nx.toFixed(1)}px`);
      bg.style.setProperty('--fb-py', `${ny.toFixed(1)}px`);
    };

    const showIslandDetail = (kind) => {
      if (!detailBox) return;
      detailBox.hidden = false;
      if (kind === 'origin') {
        detailBox.innerHTML = `
          <h3>The Origin — ${esc(cfg.brand?.owner || 'Dakshit Bhandari')}</h3>
          <p>${esc(cfg.brand?.name || 'PixelhausGoat')} focuses on custom websites, interactive leaderboards, and creator platforms designed to stand out beyond generic templates. Tagline: <strong>${esc(cfg.brand?.tagline || 'Pixels That Hit Different.')}</strong></p>
        `;
      } else if (kind === 'workshop') {
        const list = services.map((s) => `<li><strong>${esc(s.title)}:</strong> ${esc(s.short)}</li>`).join('');
        detailBox.innerHTML = `
          <h3>The Workshop — Craft &amp; Capabilities</h3>
          <p>Systems engineered for streamers, esports communities, and modern online brands.</p>
          <ul style="margin:0;padding-left:18px;font-size:13.5px;line-height:1.7;color:rgba(228,245,255,0.8)">${list || '<li>Custom Websites &amp; Creator Platforms</li><li>Interactive Leaderboards &amp; Dashboards</li>'}</ul>
        `;
      } else if (kind === 'well') {
        detailBox.innerHTML = `
          <h3>The Wishing Well — Direct Contact</h3>
          <p>No fake forms or placeholder servers. Open your email client or copy the address directly to start a conversation.</p>
          <div class="iris-fallback__actions">
            <a class="iris-fallback__detail-btn" href="mailto:${esc(email)}?subject=${encodeURIComponent('Project Enquiry — Beyond the Iris')}">Email ${esc(email)} ↗</a>
            <button type="button" class="iris-fallback__detail-btn" id="iris-fb-copy">Copy Email</button>
            <a class="iris-fallback__detail-btn" href="${esc(ig)}" target="_blank" rel="noopener noreferrer">${esc(igHandle)} ↗</a>
          </div>
        `;
        detailBox.querySelector('#iris-fb-copy')?.addEventListener('click', (ev) => {
          void navigator.clipboard?.writeText(email).catch(() => {});
          ev.currentTarget.textContent = 'Copied';
        });
      }
      detailBox.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    };

    modal.querySelectorAll('[data-fb-island]').forEach((btn) => {
      btn.addEventListener('click', () => showIslandDetail(btn.getAttribute('data-fb-island')));
    });

    // Strict Tab focus trap inside dialog
    const getFocusables = () =>
      Array.from(modal.querySelectorAll('button, a[href], input, textarea, [tabindex]:not([tabindex="-1"])')).filter(
        (el) => !el.disabled && el.offsetParent !== null
      );

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        cleanup();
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

    const cleanup = () => {
      window.cancelAnimationFrame(fbRaf);
      window.removeEventListener('resize', resizeCv);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('keydown', onKeyDown);
      modal.remove();
      activeFallbackCleanup = null;
      restorePortfolio({ blink: true, focusTrigger: true });
    };

    activeFallbackCleanup = cleanup;
    window.addEventListener('resize', resizeCv);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('keydown', onKeyDown);
    closeBtn?.addEventListener('click', cleanup);
    window.setTimeout(() => closeBtn?.focus(), 40);
  };

  // Phase 2: Continuous Choreographed Entry Shot (0.0 -> 2.3s)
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
      entryText.textContent = 'Opening the iris…';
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
      window.setTimeout(() => { if (!skippedEarly && !abortedEarly && entryHud.isConnected) entryHud.classList.add('is-visible'); }, 260);

      document.body.appendChild(fx);
      const ctx = cv.getContext('2d');

      const startCoords = syncOriginVars();
      document.documentElement.style.setProperty('--dot-x', `${startCoords.x.toFixed(1)}px`);
      document.documentElement.style.setProperty('--dot-y', `${startCoords.y.toFixed(1)}px`);

      // Lock gaze forward directly at visitor & contract pupil briefly (0.0–0.4s)
      window.__IRIS_EYE_OVERRIDE__ = { gx: 0, gy: 0 };
      hero.classList.add('iris-phase-contract');
      document.body.classList.add('iris-entry-dim');

      const streakSeeds = Array.from({ length: 140 }, () => ({
        a: Math.random() * Math.PI * 2,
        r: 12 + Math.random() * 88,
        sp: 2.2 + Math.random() * 5.8,
        w: 0.7 + Math.random() * 1.8,
        c: ['#E4F5FF', '#78DCE8', '#FFE6A3', '#8885C9'][Math.floor(Math.random() * 4)],
      }));

      const t0 = performance.now();
      let phase2Started = false;
      let phase3Started = false;
      let phase4Started = false;
      let dotBloom = false;

      const step = (now) => {
        const elapsed = (now - t0) / 1000;
        // Lock vortex strictly to the UNSCALED pupil coordinates (never follow scaling DOM!)
        const ox = startCoords.x + (cv.width * 0.5 - startCoords.x) * Math.min(1, Math.max(0, (elapsed - 1.35) / 0.65));
        const oy = startCoords.y + (cv.height * 0.5 - startCoords.y) * Math.min(1, Math.max(0, (elapsed - 1.35) / 0.65));

        document.documentElement.style.setProperty('--iris-ox', `${ox.toFixed(1)}px`);
        document.documentElement.style.setProperty('--iris-oy', `${oy.toFixed(1)}px`);
        document.documentElement.style.setProperty('--dot-x', `${ox.toFixed(1)}px`);
        document.documentElement.style.setProperty('--dot-y', `${oy.toFixed(1)}px`);

        // 0.4–1.1s: rapid pupil dilation + dream reflection reveal
        if (!phase2Started && elapsed >= 0.4) {
          phase2Started = true;
          hero.classList.remove('iris-phase-contract');
          hero.classList.add('iris-phase-dilate');
        }

        // 1.1–1.8s: accelerate smoothly toward pupil with lensing + radial streaks
        if (!phase3Started && elapsed >= 1.1) {
          phase3Started = true;
          document.body.classList.add('iris-portal-zooming');
        }

        // 1.8–2.3s: complete deep-space darkness with single distant point of light
        if (!phase4Started && elapsed >= 1.8) {
          phase4Started = true;
          document.body.classList.add('iris-portal-dark');
          dot.classList.add('is-visible');
        }

        if (!dotBloom && elapsed >= 2.18) {
          dotBloom = true;
          dot.classList.add('is-bloom');
        }

        if (ctx) {
          ctx.clearRect(0, 0, cv.width, cv.height);

          if (elapsed >= 0.4 && elapsed < 1.95) {
            const p = Math.min(1, (elapsed - 0.4) / 1.45);
            const maxDim = Math.hypot(cv.width, cv.height);

            // Subtle gravitational lensing rings expanding from pupil
            for (let r = 0; r < 3; r++) {
              const rp = (p * 1.4 + r * 0.28) % 1;
              const rad = 16 + rp * rp * maxDim * 0.56;
              ctx.strokeStyle = r === 1 ? `rgba(120, 220, 232, ${(0.22 * (1 - rp)).toFixed(3)})` : `rgba(228, 245, 255, ${(0.14 * (1 - rp)).toFixed(3)})`;
              ctx.lineWidth = 1.2 + (1 - rp) * 3.5;
              ctx.beginPath();
              ctx.arc(ox, oy, rad, 0, Math.PI * 2);
              ctx.stroke();
            }

            // Subtle chromatic offset streaks during rapid acceleration (1.1–1.8s)
            if (elapsed >= 1.0) {
              const lp = Math.min(1, (elapsed - 1.0) / 0.8);
              ctx.lineCap = 'round';
              for (const s of streakSeeds) {
                const oldR = s.r;
                s.r += s.sp * (4 + lp * 22);
                if (s.r > maxDim * 0.65) s.r = 14 + Math.random() * 44;
                const x1 = ox + Math.cos(s.a) * oldR;
                const y1 = oy + Math.sin(s.a) * oldR;
                const x2 = ox + Math.cos(s.a) * s.r;
                const y2 = oy + Math.sin(s.a) * s.r;

                // Keep bottom Skip bar zone completely clear of streak clutter
                if (y1 > cv.height - 92 && y2 > cv.height - 92) continue;

                const grad = ctx.createLinearGradient(x1, y1, x2, y2);
                grad.addColorStop(0, 'rgba(3,6,9,0)');
                grad.addColorStop(0.65, s.c);
                grad.addColorStop(1, '#FFFFFF');
                ctx.strokeStyle = grad;
                ctx.globalAlpha = Math.min(0.88, lp * 0.88) * (1 - Math.max(0, (elapsed - 1.75) / 0.2));
                ctx.lineWidth = s.w * (0.95 + lp * 1.15);
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();
              }
              ctx.globalAlpha = 1;
            }

            // Smooth blackout veil sealing into 1.8s darkness
            if (elapsed > 1.45) {
              const dp = Math.min(1, (elapsed - 1.45) / 0.38);
              ctx.fillStyle = `rgba(3, 6, 9, ${dp.toFixed(3)})`;
              ctx.fillRect(0, 0, cv.width, cv.height);
            }
          } else if (elapsed >= 1.95) {
            ctx.fillStyle = '#030609';
            ctx.fillRect(0, 0, cv.width, cv.height);
          }
        }

        if (abortedEarly) {
          window.removeEventListener('keydown', onEntryKey);
          fx.remove();
          resolve(null);
        } else if (skippedEarly || elapsed >= 2.38) {
          window.removeEventListener('keydown', onEntryKey);
          resolve(fx);
        } else {
          window.requestAnimationFrame(step);
        }
      };

      window.requestAnimationFrame(step);
    });

  // Procedural star tunnel fallback ONLY for reverse Wake Up / failed video decode
  const playWarpTunnel = (originX, originY, reverse = false) =>
    new Promise((resolve) => {
      if (prefersReducedMotion) {
        resolve();
        return;
      }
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
        if (p < 1) {
          window.requestAnimationFrame(step);
        } else {
          overlay.remove();
          resolve();
        }
      };
      step(t0 + 16);
    });

  // Phase 3: Cycling video — Fit-Full automatic on landscape, portrait on mobile,
  // 3 minimal auto-hiding SVG controls, unified audio pref across video + 3D world.
  const playWarpVideo = (softFlash, onVideoStarted, initialMuted) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-video-overlay';
      wrap.setAttribute('aria-label', 'Cycling dream transition into Beyond the Iris');

      const ambCanvas = document.createElement('canvas');
      ambCanvas.className = 'iris-video-ambient';
      ambCanvas.width = 96;
      ambCanvas.height = 170;
      const ambCtx = ambCanvas.getContext('2d');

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

      // Minimal 3-button controls (Sound SVG, discreet Skip, Close)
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
      wrap.append(ambCanvas, vignette, video, controls, progressWrap);
      document.body.appendChild(wrap);

      let finished = false;
      let bridgeStarted = false;
      let mirrorRaf = 0;
      let idleTimer = 0;

      const resetIdle = () => {
        wrap.classList.remove('is-idle');
        window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => {
          wrap.classList.add('is-idle');
        }, 5600);
      };
      wrap.addEventListener('pointermove', resetIdle, { passive: true });
      wrap.addEventListener('touchstart', resetIdle, { passive: true });
      wrap.addEventListener('focusin', resetIdle);

      const drawAmbient = () => {
        if (ambCtx && video.readyState >= 2) {
          ambCtx.drawImage(video, 0, 0, ambCanvas.width, ambCanvas.height);
        }
      };
      video.addEventListener('loadeddata', drawAmbient);
      video.addEventListener('canplay', drawAmbient);
      const mirrorInterval = window.setInterval(drawAmbient, 80);

      const mirrorFrame = () => {
        if (finished) return;
        drawAmbient();
        if (video.duration > 0) {
          const frac = Math.max(0, Math.min(1, video.currentTime / video.duration));
          progressFill.style.transform = `scaleX(${frac.toFixed(4)})`;
          if (!bridgeStarted && video.duration - video.currentTime <= 0.65) {
            bridgeStarted = true;
            onBridgeStart?.();
          }
        }
        mirrorRaf = window.requestAnimationFrame(mirrorFrame);
      };

      const bridgeEl = document.createElement('div');
      bridgeEl.className = 'iris-bridge-overlay';
      bridgeEl.innerHTML = `<img src="${BRIDGE_IMG_URL}" alt="" aria-hidden="true">`;
      let onBridgeStart = () => {
        if (!bridgeEl.isConnected) document.body.appendChild(bridgeEl);
        window.requestAnimationFrame(() => bridgeEl.classList.add('is-visible'));
      };

      const cleanup = (outcome) => {
        if (finished) return;
        finished = true;
        window.cancelAnimationFrame(mirrorRaf);
        window.clearInterval(mirrorInterval);
        window.clearTimeout(idleTimer);
        window.clearTimeout(safetyTimer);
        window.removeEventListener('keydown', onKey);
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
        if (e.key === 'Escape') {
          e.preventDefault();
          cleanup('closed');
        } else if (e.key === 'm' || e.key === 'M') {
          muteBtn.click();
        } else if (e.key === ' ' || e.key === 'Enter') {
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
        mirrorRaf = window.requestAnimationFrame(mirrorFrame);
      };
      void startPlay();
    });

  const enterDreamWorld = async () => {
    if (launching || activeWorld) return;
    launching = true;
    savedScrollY = window.scrollY;
    hovering = false;
    // Remove hover cue & dim immediately when launching continuous entry shot
  hero.classList.remove('iris-portal-hover');
  document.body.classList.remove('iris-hover-dim');
    const unifiedMuted = readMutedPref();

    // Enter genuine browser fullscreen synchronously inside click gesture
    if (!prefersReducedMotion && !document.fullscreenElement) {
      const el = document.documentElement;
      const reqFs = el.requestFullscreen || el.webkitRequestFullscreen;
      if (reqFs) {
        try {
          void Promise.resolve(reqFs.call(el)).catch(() => {});
        } catch {}
      }
    }

    const originCoords = getPupilCenter();
    const modPromise = preloadModule();

    // Silent background 3D Dream World preparation handle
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
              onMuteChange: (m) => {
                writeMutedPref(m);
              },
              onFatalError: (reason, detail) => {
                window.clearTimeout(timeout);
                fatalPrepError = { reason, detail: detail || '' };
                if (activeWorld || preparedWorld) {
                  try {
                    (activeWorld || preparedWorld)?.dispose?.();
                  } catch {}
                  activeWorld = null;
                  preparedWorld = null;
                  showDreamFallback(reason, detail || '');
                }
                finish(false);
              },
              onWakeUp: async (finalState) => {
                if (typeof finalState?.muted === 'boolean') writeMutedPref(finalState.muted);
                activeWorld = null;
                preparedWorld = null;
                await playWarpTunnel(originCoords.x, originCoords.y, true);
                restorePortfolio({ blink: true, focusTrigger: true });
              },
            });
          } catch (err) {
            fatalPrepError = {
              reason: 'renderer-init-error',
              detail: err instanceof Error ? err.message : String(err || ''),
            };
            resolveReady(false);
          }
        });
      })();
      return worldReadyPromise;
    };

    let bridgeEl = null;

    if (!prefersReducedMotion) {
      // Phase 2: Continuous shot from eyeball -> darkness -> distant starlight
      const fx = await playChoreographedEntry();
      if (!fx) {
        restorePortfolio({ blink: true, focusTrigger: true });
        return;
      }

      // Single soft moonlight flash bridging directly into the cycling cinematic
      const softFlash = document.createElement('div');
      softFlash.className = 'iris-dream-flash is-peak';
      document.body.appendChild(softFlash);
      fx.remove();

      // Phase 3: Cycling cinematic while 3D world silently mounts & renders frame 1 underneath
      const videoRes = await playWarpVideo(softFlash, () => {
        void beginSilentWorldPrep();
      }, unifiedMuted);

      if (videoRes.outcome === 'closed') {
        try {
          preparedWorld?.dispose?.();
        } catch {}
        preparedWorld = null;
        softFlash.remove();
        restorePortfolio({ blink: true, focusTrigger: true });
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
    }

    // Ensure 3D Dream World finished frame 1 render before lifting the visual bridge
    await beginSilentWorldPrep();

    if (fatalPrepError || !preparedWorld) {
      bridgeEl?.remove();
      showDreamFallback(fatalPrepError?.reason || 'renderer-init-error', fatalPrepError?.detail || '');
      return;
    }

    // Phase 4: Reveal the ALREADY-RENDERED 3D world cleanly underneath the fading video bridge
    activeWorld = preparedWorld;
    document.body.style.overflow = 'hidden';
    if (typeof activeWorld.setMuted === 'function') {
      activeWorld.setMuted(readMutedPref());
    }
    if (typeof activeWorld.presentWorld === 'function') {
      activeWorld.presentWorld();
    }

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

  // Helper for QA verification without altering portfolio UI
  window.__BEYOND_THE_IRIS_TRIGGER__ = enterDreamWorld;
  window.__BEYOND_THE_IRIS_TEST_FALLBACK__ = (reason = 'webgl2-unsupported') => {
    savedScrollY = window.scrollY;
    showDreamFallback(reason);
  };
})();