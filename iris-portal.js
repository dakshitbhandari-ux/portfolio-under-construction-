/**
 * BEYOND THE IRIS V5 — REALITY REIMAGINED
 * - WebGL2 Procedural Macro-Iris Dive (replaces artificial CSS homepage zoom!)
 * - Landscape screens (desktop/laptop/ultrawide): straight into native 16:9 real-time 3D cycling sequence!
 * - Portrait mobile screens: untouched 1080x1920 warp-transition.mp4 -> 3D valley!
 * - Seamless photographic 16:9 2.5D fallback (v5-valley-panorama.jpg) with architectural pins!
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
  const MODULE_URL = './assets/beyond-the-iris/iris-world.js?v=16';
  const CSS_URL = './assets/beyond-the-iris/iris-world.css?v=16';
  const WARP_VIDEO_URL = './assets/beyond-the-iris/warp-transition.mp4?v=5';
  const BRIDGE_IMG_URL = './assets/beyond-the-iris/video-bridge.jpg?v=1';
  const V5_PANORAMA_URL = './assets/beyond-the-iris/v5-valley-panorama.jpg?v=1';
  const STORAGE_KEY = 'pixelhaus_beyond_the_iris_v1';

  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved && saved.secretSeen) hero.classList.add('iris-universe-awakened');
  } catch {}
  window.__IRIS_MARK_AWAKENED__ = () => hero.classList.add('iris-universe-awakened');

  const ICON_VOL_ON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`;
  const ICON_VOL_OFF = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
  const ICON_SKIP = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/></svg>`;
  const ICON_CLOSE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`;
  const ICON_SLIDERS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="9" cy="7" r="2.2" fill="#05080A"/><circle cx="15" cy="17" r="2.2" fill="#05080A"/></svg>`;

  const readMutedPref = () => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      return Boolean(parsed && parsed.muted);
    } catch { return false; }
  };
  const writeMutedPref = (muted) => {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      parsed.muted = Boolean(muted);
      parsed.lastPlayedAt = new Date().toISOString();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    } catch {}
  };

  // Subtle organic heartbeat cue (fires ONLY after user click)
  const playPortalHeartbeat = (muted) => {
    if (muted || prefersReducedMotion) return () => {};
    let ctx = null;
    const timers = [];
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return () => {};
      ctx = new AC();
      const beat = (delayMs, freq, peak, dur) => {
        timers.push(window.setTimeout(() => {
          if (!ctx || ctx.state === 'closed') return;
          try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.54, now + dur);
            const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 128;
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, now);
            g.gain.linearRampToValueAtTime(peak, now + 0.04);
            g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
            osc.connect(lp).connect(g).connect(ctx.destination);
            osc.start(now); osc.stop(now + dur + 0.04);
          } catch {}
        }, delayMs));
      };
      beat(180, 58, 0.2, 0.24);
      beat(410, 48, 0.14, 0.22);
      beat(1180, 62, 0.24, 0.26);
      beat(2560, 66, 0.28, 0.34);
    } catch {}
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (ctx) try { void ctx.close().catch(() => {}); } catch {}
    };
  };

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

  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const getPupilCenter = () => {
    const r = (pupilLayer || irisPivot).getBoundingClientRect();
    return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
  };

  const triggerBlink = (className = 'is-natural-blink', durMs = 280) => {
    if (!eyelid || prefersReducedMotion) return Promise.resolve();
    eyelid.classList.add('is-js-blink');
    eyelid.classList.remove('is-natural-blink', 'is-portal-blink');
    void eyelid.offsetWidth;
    eyelid.classList.add(className);
    return new Promise((res) => window.setTimeout(() => { eyelid.classList.remove(className); res(); }, durMs));
  };

  const scheduleNextBlink = () => {
    window.clearTimeout(blinkTimer);
    if (prefersReducedMotion) return;
    blinkTimer = window.setTimeout(async () => {
      if (!launching && !activeWorld && !document.hidden) {
        await triggerBlink('is-natural-blink', 270);
        if (Math.random() < 0.16 && !launching && !activeWorld) {
          await new Promise((r) => window.setTimeout(r, 140));
          await triggerBlink('is-natural-blink', 240);
        }
      }
      scheduleNextBlink();
    }, 4000 + Math.random() * 5000);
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

  const preloadModule = () => {
    if (preloadedMod) return Promise.resolve({ ok: true, mod: preloadedMod });
    if (preloadPromise) return preloadPromise;
    injectWorldCss();
    const pano = new Image(); pano.src = V5_PANORAMA_URL;
    preloadPromise = import(MODULE_URL)
      .then((mod) => { preloadedMod = mod; lastImportError = ''; return { ok: true, mod }; })
      .catch((err) => {
        preloadPromise = null;
        lastImportError = err instanceof Error ? err.message : String(err || 'Module load failed');
        return { ok: false, error: lastImportError };
      });
    return preloadPromise;
  };

  const ensureHoverCanvas = () => {
    if (hoverCanvas) return;
    hoverCanvas = document.createElement('canvas');
    hoverCanvas.className = 'iris-portal-particles';
    hoverCanvas.width = 320; hoverCanvas.height = 320;
    hoverCanvas.setAttribute('aria-hidden', 'true');
    trigger.appendChild(hoverCanvas);
    hoverCtx = hoverCanvas.getContext('2d');
  };

  const tickHover = () => {
    if (!hoverCtx || !hoverCanvas) return;
    const pr = irisPivot.getBoundingClientRect();
    const tr = trigger.getBoundingClientRect();
    const cx = tr.width > 0 ? ((pr.left + pr.width * 0.5 - tr.left) / tr.width - 0.5) * 152 + 160 : 160;
    const cy = tr.height > 0 ? ((pr.top + pr.height * 0.5 - tr.top) / tr.height - 0.5) * 152 + 160 : 160;
    hoverCtx.clearRect(0, 0, 320, 320);
    if (hovering && particles.length < 24) {
      particles.push({ angle: Math.random() * Math.PI * 2, dist: 72 + Math.random() * 82, speed: 0.65 + Math.random() * 1.1, size: 0.8 + Math.random() * 1.4, color: ['#DCE7ED', '#E8BC79', '#647986'][particles.length % 3], alpha: 0 });
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      const pull = 1 + (1 - Math.min(1, p.dist / 150)) * 1.5;
      p.dist -= p.speed * pull;
      p.angle += 0.015 * pull;
      p.alpha = p.dist < 18 ? Math.max(0, p.dist / 18) : Math.min(0.76, p.alpha + 0.04);
      hoverCtx.globalAlpha = p.alpha;
      hoverCtx.fillStyle = p.color;
      hoverCtx.beginPath();
      hoverCtx.arc(cx + Math.cos(p.angle) * p.dist, cy + Math.sin(p.angle) * p.dist, p.size, 0, Math.PI * 2);
      hoverCtx.fill();
      if (p.dist <= 4) particles.splice(i, 1);
    }
    hoverCtx.globalAlpha = 1;
    hoverRaf = hovering || particles.length > 0 ? window.requestAnimationFrame(tickHover) : 0;
  };

  trigger.addEventListener('pointerenter', () => {
    if (launching || activeWorld) return;
    hovering = true;
    hero.classList.add('iris-portal-hover');
    document.body.classList.add('iris-hover-dim');
    void preloadModule();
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

  const showReturnWhisper = () => {
    document.querySelector('.iris-return-whisper')?.remove();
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
    document.body.classList.remove('iris-portal-dark', 'iris-hover-dim', 'iris-entry-dim');
    hero.classList.remove('iris-portal-hover', 'iris-phase-contract', 'iris-phase-dilate');
    window.__IRIS_EYE_OVERRIDE__ = null;
    document.body.style.overflow = '';
    if (document.fullscreenElement) {
      void (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
    }
    window.scrollTo({ top: savedScrollY, behavior: 'auto' });
    if (opts.blink) void triggerBlink('is-natural-blink', 280);
    if (opts.secretSeen) showReturnWhisper();
    if (opts.focusTrigger) window.setTimeout(() => { try { trigger.focus({ preventScroll: true }); } catch {} }, 60);
    launching = false;
  };

  // =====================================================================
  // P1 — WEBGL2 PROCEDURAL MACRO-IRIS DIVE (0.0 -> 3.5s, 5 sequences)
  // No CSS homepage scaling! Real optical iris stroma & moonlight reveal.
  // =====================================================================
  const playMacroIrisDive = (originCoords) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-macro-overlay';
      wrap.setAttribute('aria-hidden', 'true');

      const cv = document.createElement('canvas');
      cv.className = 'iris-macro-canvas';
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const resize = () => {
        cv.width = Math.max(2, Math.round(window.innerWidth * dpr));
        cv.height = Math.max(2, Math.round(window.innerHeight * dpr));
      };
      resize();
      wrap.appendChild(cv);

      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'iris-macro-skip';
      skipBtn.textContent = 'Skip';
      wrap.appendChild(skipBtn);

      document.body.appendChild(wrap);

      // Lock character eye gaze straight at visitor for Sequence 1 (0–0.6s)
      window.__IRIS_EYE_OVERRIDE__ = { gx: 0, gy: 0 };
      hero.classList.add('iris-phase-contract');
      document.body.classList.add('iris-entry-dim');

      let aborted = false;
      let skipped = false;
      const onKey = (e) => {
        if (e.key === 'Escape') { e.preventDefault(); aborted = true; }
        else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); skipped = true; }
      };
      window.addEventListener('keydown', onKey);
      window.addEventListener('resize', resize);
      skipBtn.addEventListener('click', () => { skipped = true; });

      // Compile #version 300 es WebGL2 macro-iris shader
      const gl = cv.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' });
      let prog = null;
      let uRes, uTime, uOrigin, uAspect;
      if (gl) {
        const vsSrc = `#version 300 es
          in vec2 aPos;
          void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;
        const fsSrc = `#version 300 es
          precision highp float;
          uniform vec2 uRes;
          uniform vec2 uOrigin;
          uniform float uTime;
          uniform float uAspect;
          out vec4 fragColor;

          float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
          float noise(vec2 p) {
            vec2 i = floor(p), f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
          }
          float fbm(vec2 p) {
            float v = 0.0, a = 0.5;
            for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.04; a *= 0.5; }
            return v;
          }
          float smooth01(float e0, float e1, float x) {
            float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
            return t * t * (3.0 - 2.0 * t);
          }

          vec3 sampleIris(vec2 p, float pupilR, float blurAmt, float t) {
            float r = length(p);
            float ang = atan(p.y, p.x);

            // Subtle optical barrel refraction around expanding pupil rim
            vec2 rp = p;
            float lens = smooth01(pupilR * 1.65, pupilR * 0.72, r);
            rp *= (1.0 - lens * 0.14);
            float rr = length(rp);

            // Layered fibrous radial iris stroma (emerald forest -> silver-gold collarette)
            float f1 = fbm(vec2(cos(ang) * 9.0, sin(ang) * 9.0) + rr * 3.8);
            float f2 = noise(vec2(ang * 26.0 + f1 * 2.1, rr * (18.0 - blurAmt * 12.0)));
            float f3 = noise(vec2(ang * 58.0 - rr * 4.0, rr * 10.0));
            float fibres = mix(f2 * 0.65 + f3 * 0.35, 0.52, blurAmt * 0.78);
            float crypts = smoothstep(0.28, 0.76, fbm(vec2(ang * 7.5, rr * 7.2)));

            vec3 deepEmerald = vec3(0.032, 0.105, 0.075);
            vec3 midEmerald  = vec3(0.095, 0.255, 0.185);
            vec3 collGold    = vec3(0.56, 0.44, 0.24);
            vec3 rimDark     = vec3(0.014, 0.026, 0.024);

            float irisNorm = clamp((rr - pupilR) / max(0.001, 0.52 - pupilR), 0.0, 1.0);
            vec3 irisCol = mix(collGold, midEmerald, smooth01(0.0, 0.28, irisNorm));
            irisCol = mix(irisCol, deepEmerald, smooth01(0.28, 0.78, irisNorm));
            irisCol *= (0.58 + fibres * 0.85) * (0.68 + crypts * 0.42);
            // Dark limbal ring
            irisCol = mix(irisCol, rimDark, smooth01(0.84, 1.02, irisNorm));

            // Sclera / obsidian surround beyond iris edge
            vec3 outerCol = vec3(0.015, 0.022, 0.026);
            float irisMask = 1.0 - smooth01(0.50, 0.54 + blurAmt * 0.08, rr);

            // Miniature moonlit forest & crescent horizon reflected inside the expanding pupil!
            vec2 pupUv = p / max(0.001, pupilR);
            float treeSil = sin(pupUv.x * 16.0) * 0.08 + sin(pupUv.x * 37.0) * 0.04;
            float horizon = smooth01(0.06, -0.06, pupUv.y + 0.18 + treeSil);
            float moonSpot = exp(-dot(pupUv - vec2(-0.18, 0.34), pupUv - vec2(-0.18, 0.34)) * 28.0);
            float reflectFade = smooth01(0.45, 1.25, t) * (1.0 - smooth01(1.9, 2.5, t));
            vec3 pupilCol = mix(vec3(0.012, 0.026, 0.038), vec3(0.08, 0.16, 0.19), smooth01(-0.2, 0.65, pupUv.y));
            pupilCol += vec3(0.76, 0.84, 0.88) * moonSpot * 0.85;
            pupilCol = mix(pupilCol, vec3(0.01, 0.018, 0.016), horizon * 0.82);
            pupilCol = mix(vec3(0.006, 0.008, 0.01), pupilCol, reflectFade * 0.72);

            float pupilEdge = smooth01(pupilR - 0.018 - blurAmt * 0.04, pupilR + 0.022 + blurAmt * 0.04, rr);
            vec3 col = mix(pupilCol, mix(outerCol, irisCol, irisMask), pupilEdge);

            // Soft corneal catchlight drifting smoothly across curved lens
            vec2 glintPos = vec2(-0.19, 0.17) * (1.0 - blurAmt * 0.45);
            float glint = exp(-dot(p - glintPos, p - glintPos) * 26.0);
            col += vec3(0.84, 0.90, 0.93) * glint * (0.45 * (1.0 - smooth01(1.6, 2.45, t)));

            return col;
          }

          void main() {
            vec2 uv = gl_FragCoord.xy / uRes;
            vec2 ctr = mix(uOrigin, vec2(0.5, 0.5), smooth01(0.65, 1.65, uTime));
            vec2 p = (uv - ctr) * vec2(uAspect, 1.0);

            // Sequence 1 (0–0.6s): contraction; Sequence 2 (0.6–1.4s): dilation; Sequence 3 (1.4–2.5s): optical dive!
            float contract = smooth01(0.0, 0.5, uTime) * (1.0 - smooth01(0.55, 1.0, uTime));
            float dilate = smooth01(0.6, 1.45, uTime);
            float pupilR = 0.24 - contract * 0.05 + dilate * 0.19;

            float dive = smooth01(1.32, 2.52, uTime);
            float zoom = mix(1.0, 0.095, pow(dive, 2.15));
            vec2 pz = p * zoom;
            float blurAmt = smooth01(1.5, 2.48, uTime);

            // Subtle chromatic RGB dispersion rushing past iris fibres during Sequence 3
            float ca = dive * 0.0045;
            vec3 col = vec3(
              sampleIris(pz * (1.0 + ca), pupilR, blurAmt, uTime).r,
              sampleIris(pz, pupilR, blurAmt, uTime).g,
              sampleIris(pz * (1.0 - ca), pupilR, blurAmt, uTime).b
            );

            // Fade smoothly in from real eye at t=0.0..0.58s
            float enterAlpha = smooth01(0.18, 0.62, uTime);
            // Sequence 4 (2.5–2.9s): complete darkness + single distant pinpoint of moonlight!
            float darkMix = smooth01(2.26, 2.56, uTime);
            vec3 obsidian = vec3(0.012, 0.018, 0.022);
            vec2 mp = (uv - vec2(0.5, 0.5)) * vec2(uAspect, 1.0);
            float md = length(mp);
            float pinSize = mix(0.009, 0.042, smooth01(2.55, 2.95, uTime));
            float pinpoint = exp(-md * md / max(0.00001, pinSize * pinSize));
            vec3 moonDot = vec3(0.86, 0.91, 0.93) * pinpoint * smooth01(2.48, 2.66, uTime);

            // Sequence 5 (2.9–3.5s): controlled soft moonlight bloom reveal into cycling forest!
            float bloom = smooth01(2.9, 3.22, uTime);
            float alpha = enterAlpha * (1.0 - smooth01(3.15, 3.5, uTime));
            vec3 finalCol = mix(col, obsidian + moonDot, darkMix);
            finalCol = mix(finalCol, vec3(0.84, 0.89, 0.91), bloom * 0.68);
            fragColor = vec4(finalCol, alpha);
          }`;

        const compile = (type, src) => {
          const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
          if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
          return s;
        };
        const vs = compile(gl.VERTEX_SHADER, vsSrc);
        const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
        if (vs && fs) {
          prog = gl.createProgram();
          gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
          if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) prog = null;
        }
        if (prog) {
          gl.useProgram(prog);
          const buf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(prog, 'aPos');
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          uRes = gl.getUniformLocation(prog, 'uRes');
          uTime = gl.getUniformLocation(prog, 'uTime');
          uOrigin = gl.getUniformLocation(prog, 'uOrigin');
          uAspect = gl.getUniformLocation(prog, 'uAspect');
        }
      }

      const oxNorm = originCoords.x / Math.max(1, window.innerWidth);
      const oyNorm = 1.0 - originCoords.y / Math.max(1, window.innerHeight);
      const t0 = performance.now();
      let stage2Set = false;

      const step = (now) => {
        const sec = (now - t0) / 1000;
        if (!stage2Set && sec >= 0.58) {
          stage2Set = true;
          hero.classList.remove('iris-phase-contract');
          hero.classList.add('iris-phase-dilate');
        }
        if (prog && gl) {
          gl.viewport(0, 0, cv.width, cv.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.useProgram(prog);
          gl.uniform2f(uRes, cv.width, cv.height);
          gl.uniform2f(uOrigin, oxNorm, oyNorm);
          gl.uniform1f(uTime, sec);
          gl.uniform1f(uAspect, cv.width / Math.max(1, cv.height));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        } else {
          // Minimal fallback fade if WebGL2 context blocked on dive canvas
          const dark = Math.min(1, sec / 1.4);
          wrap.style.background = `rgba(4,7,9,${dark.toFixed(3)})`;
        }

        if (aborted) {
          window.removeEventListener('keydown', onKey);
          window.removeEventListener('resize', resize);
          wrap.remove();
          resolve(false);
        } else if (skipped || sec >= 3.45) {
          window.removeEventListener('keydown', onKey);
          window.removeEventListener('resize', resize);
          wrap.remove();
          resolve(true);
        } else {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    });

  // =====================================================================
  // COHESIVE 16:9 PHOTOGRAPHIC 2.5D FALLBACK (v5-valley-panorama.jpg)
  // Zero separated cutout islands! Clean architectural landmark pins!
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
    const email = cfg.contact?.email || 'dakshitunoffical@gmail.com';
    const ig = cfg.contact?.instagram || 'https://www.instagram.com/pixelhausgoat/';
    const igHandle = cfg.contact?.instagramHandle || '@pixelhausgoat';

    // Exact geographic coordinates matching v5-valley-panorama.jpg landmarks!
    const pins = [
      { id: 'origin', num: '01', name: 'The Origin', xPct: 50, yPct: 84, fragId: 'frag-origin' },
      { id: 'archive', num: '02', name: 'The Archive', xPct: 23, yPct: 48, fragId: 'frag-archive' },
      { id: 'workshop', num: '03', name: 'The Workshop', xPct: 68, yPct: 74, fragId: 'frag-workshop' },
      { id: 'well', num: '04', name: 'Wishing Well', xPct: 49, yPct: 64, fragId: 'frag-waterfall' },
      { id: 'unknown', num: '05', name: 'The Unknown', xPct: 61, yPct: 26, fragId: 'frag-astronaut' },
    ];

    const root = document.createElement('div');
    root.id = 'iris-webgl-fallback';
    root.className = 'iris-v5fb';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Beyond the Iris — Photorealistic 2.5D Valley');

    const dockLabels = { origin: 'Origin', archive: 'Archive', workshop: 'Workshop', well: 'Well', unknown: 'Unknown' };
    root.innerHTML = `
      <div class="iris-v5fb__stage" id="v5fb-stage">
        <img class="iris-v5fb__photo" src="${V5_PANORAMA_URL}" alt="Moonlit highland fjord valley with cliff observatory arch, river cabin, waterfall and distant basalt massif" draggable="false">
        <div class="iris-v5fb__mist" aria-hidden="true"></div>
        <canvas class="iris-v5fb__fx" aria-hidden="true"></canvas>
        ${pins.map((p) => `
          <button type="button" class="iris-v5fb__pin" data-pin="${p.id}" style="left:${p.xPct}%;top:${p.yPct}%" aria-label="${esc(p.num)} ${esc(p.name)}">
            <span class="iris-v5fb__dot"></span>
            <span class="iris-v5fb__label"><em>${esc(p.num)}</em> ${esc(p.name)}</span>
          </button>`).join('')}
      </div>

      <div class="iris-v5fb__vignette" aria-hidden="true"></div>

      <header class="iris-v5fb__hud">
        <div class="iris-v5fb__brand">
          <span>Beyond the Iris</span>
          <small id="v5fb-frag-status">0/5 Fragments · Illustrated Valley</small>
        </div>
        <div class="iris-v5fb__actions">
          <button type="button" class="iris-v5fb__pill" id="v5fb-pass-btn">Passport</button>
          <button type="button" class="iris-v5fb__pill iris-v5fb__pill--icon" id="v5fb-settings-btn" aria-expanded="false" aria-label="Display info">${ICON_SLIDERS}</button>
          <button type="button" class="iris-v5fb__pill" id="v5fb-wake-btn"><span>Wake Up</span>${ICON_CLOSE}</button>
        </div>
      </header>

      <aside class="iris-v5fb__settings" id="v5fb-settings" hidden>
        <h4>Display Mode</h4>
        <p>${esc(REASON_COPY[reason] || REASON_COPY['webgl2-unsupported'])}</p>
        <p>Viewing the cohesive 16:9 photorealistic valley edition.${detail ? ` (${esc(detail)})` : ''}</p>
      </aside>

      <nav class="iris-v5fb__dock" aria-label="Destinations">
        ${pins.map((p) => `<button type="button" data-pin-jump="${p.id}">${esc(dockLabels[p.id] || p.name)}</button>`).join('')}
      </nav>

      <aside class="iris-v5fb__panel" id="v5fb-panel" aria-live="polite"></aside>
    `;

    document.body.style.overflow = 'hidden';
    document.body.appendChild(root);

    const stage = root.querySelector('#v5fb-stage');
    const panel = root.querySelector('#v5fb-panel');
    const settingsBtn = root.querySelector('#v5fb-settings-btn');
    const settingsPop = root.querySelector('#v5fb-settings');
    const wakeBtn = root.querySelector('#v5fb-wake-btn');
    const fxCv = root.querySelector('.iris-v5fb__fx');
    const fCtx = fxCv.getContext('2d');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      fxCv.width = Math.round(window.innerWidth * dpr);
      fxCv.height = Math.round(window.innerHeight * dpr);
      if (fCtx) fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes = Array.from({ length: 48 }, (_, i) => ({
      x: Math.random(),
      y: 0.48 + Math.random() * 0.52,
      r: 0.7 + Math.random() * 1.4,
      ph: Math.random() * Math.PI * 2,
      sp: 0.008 + Math.random() * 0.015,
      col: i % 3 === 0 ? '#E8BC79' : i % 3 === 1 ? '#F4F1DD' : '#DCE7ED',
    }));

    let mx = 0; let my = 0; let tx = 0; let ty = 0; let raf = 0;
    const onMove = (e) => {
      if (prefersReducedMotion) return;
      tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * -18;
      ty = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * -10;
    };
    const tick = (now) => {
      mx += (tx - mx) * 0.08;
      my += (ty - my) * 0.08;
      stage.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0) scale(1.035)`;
      if (fCtx) {
        const w = window.innerWidth; const h = window.innerHeight;
        const t = now * 0.001;
        fCtx.clearRect(0, 0, w, h);
        for (const m of motes) {
          const px = ((m.x + Math.sin(t * 0.25 + m.ph) * 0.02 + 1) % 1) * w;
          const py = ((m.y - t * m.sp * 0.14 + 1) % 1) * h;
          fCtx.globalAlpha = 0.2 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.6 + m.ph));
          fCtx.fillStyle = m.col;
          fCtx.beginPath(); fCtx.arc(px, py, m.r, 0, Math.PI * 2); fCtx.fill();
        }
        fCtx.globalAlpha = 1;
      }
      raf = window.requestAnimationFrame(tick);
    };
    if (!prefersReducedMotion) raf = window.requestAnimationFrame(tick);

    const getSave = () => {
      try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
    };
    const syncFrags = () => {
      const s = getSave();
      const frags = Array.isArray(s.fragments) ? s.fragments : [];
      const el = root.querySelector('#v5fb-frag-status');
      if (el) el.textContent = `${frags.length}/5 Fragments`;
      pins.forEach((p) => root.querySelector(`[data-pin="${p.id}"]`)?.classList.toggle('is-collected', frags.includes(p.fragId)));
    };
    syncFrags();

    const buildPanel = (id) => {
      const s = getSave();
      const frags = Array.isArray(s.fragments) ? s.fragments : [];
      const pin = pins.find((p) => p.id === id);
      const hasFrag = pin && frags.includes(pin.fragId);
      const collectBtn = pin && !hasFrag ? `<button type="button" class="iris-v5fb__btn" id="v5fb-collect" data-fid="${pin.fragId}">Gather Fragment</button>` : '';

      if (id === 'passport') {
        return `<span class="eyebrow">Dream Passport</span><h3>Traveller ${esc(s.travellerId || '#10428')}</h3>
          <p>Fragments gathered: <strong>${frags.length}/5</strong> · Visits: <strong>${s.visits || 1}</strong> · Saved locally.</p>
          <div class="btns"><button type="button" class="iris-v5fb__btn ghost" data-close>Close</button></div>`;
      }
      if (id === 'origin') {
        return `<span class="eyebrow">01 · The Origin</span><h3>${esc(cfg.brand?.owner || 'Dakshit Bhandari')}</h3>
          <p>${esc(cfg.brand?.name || 'PixelhausGoat')} builds bespoke interactive websites, creator hubs, and leaderboards grounded in strong typography and atmosphere.</p>
          <div class="btns">${collectBtn}<button type="button" class="iris-v5fb__btn ghost" data-close>Back to Valley</button></div>`;
      }
      if (id === 'archive') {
        const list = projects.map((p) => `<a class="proj" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer"><strong>${esc(p.title)} ↗</strong><span>${esc(p.category)}</span></a>`).join('');
        return `<span class="eyebrow">02 · Cliff Observatory</span><h3>The Archive</h3><div class="proj-list">${list}</div>
          <div class="btns">${collectBtn}<button type="button" class="iris-v5fb__btn ghost" data-close>Back to Valley</button></div>`;
      }
      if (id === 'workshop') {
        return `<span class="eyebrow">03 · River Cabin</span><h3>The Workshop</h3>
          <p>Start a brief for a custom creator rewards platform, streaming hub, or interactive portfolio.</p>
          <div class="btns"><a class="iris-v5fb__btn" href="mailto:${esc(email)}?subject=${encodeURIComponent('Project Brief — Beyond the Iris')}">Draft Email ↗</a>${collectBtn}<button type="button" class="iris-v5fb__btn ghost" data-close>Back to Valley</button></div>`;
      }
      if (id === 'well') {
        return `<span class="eyebrow">04 · Moonlit Lake</span><h3>The Wishing Well</h3>
          <p>Leave a note directly at <strong>${esc(email)}</strong> or message <a href="${esc(ig)}" target="_blank" rel="noopener noreferrer" style="color:#DCE7ED">${esc(igHandle)}</a>.</p>
          <div class="btns"><button type="button" class="iris-v5fb__btn" id="v5fb-copy">Copy Email</button>${collectBtn}<button type="button" class="iris-v5fb__btn ghost" data-close>Back to Valley</button></div>`;
      }
      if (frags.length >= 5) {
        return `<span class="eyebrow">05 · Basalt Peak Unsealed</span><h3>The Hidden Truth</h3>
          <p>All five Fragments resonate across the valley. Ready to step back through the eye?</p>
          <div class="btns"><button type="button" class="iris-v5fb__btn" id="v5fb-ending">Awaken</button><button type="button" class="iris-v5fb__btn ghost" data-close>Back</button></div>`;
      }
      return `<span class="eyebrow">05 · Distant Massif</span><h3>The Unknown</h3>
        <p>${frags.length} of 5 Fragments gathered. Visit each valley landmark to gather the rest.</p>
        <div class="btns">${collectBtn}<button type="button" class="iris-v5fb__btn ghost" data-close>Back to Valley</button></div>`;
    };

    const openPanel = (id) => {
      settingsPop.hidden = true;
      settingsBtn.setAttribute('aria-expanded', 'false');
      panel.innerHTML = buildPanel(id);
      panel.classList.add('is-open');
      panel.querySelector('[data-close]')?.addEventListener('click', () => panel.classList.remove('is-open'));
      panel.querySelector('#v5fb-copy')?.addEventListener('click', (ev) => {
        void navigator.clipboard?.writeText(email).catch(() => {});
        ev.currentTarget.textContent = 'Copied';
      });
      panel.querySelector('#v5fb-collect')?.addEventListener('click', (ev) => {
        const fid = ev.currentTarget.getAttribute('data-fid');
        const s = getSave();
        const set = new Set(Array.isArray(s.fragments) ? s.fragments : []);
        if (fid) set.add(fid);
        s.fragments = Array.from(set);
        if (s.fragments.length >= 5) { s.secretUnlocked = true; s.lucidUnlocked = true; }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
        syncFrags();
        openPanel(id);
      });
      panel.querySelector('#v5fb-ending')?.addEventListener('click', () => {
        const s = getSave(); s.secretSeen = true;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
        hero.classList.add('iris-universe-awakened');
        cleanup();
        showReturnWhisper();
      });
    };

    root.querySelectorAll('[data-pin]').forEach((b) => b.addEventListener('click', () => openPanel(b.getAttribute('data-pin'))));
    root.querySelectorAll('[data-pin-jump]').forEach((b) => b.addEventListener('click', () => openPanel(b.getAttribute('data-pin-jump'))));
    root.querySelector('#v5fb-pass-btn')?.addEventListener('click', () => openPanel('passport'));
    settingsBtn.addEventListener('click', () => {
      const open = settingsPop.hidden;
      settingsPop.hidden = !open;
      settingsBtn.setAttribute('aria-expanded', String(open));
    });

    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (!settingsPop.hidden) { settingsPop.hidden = true; settingsBtn.setAttribute('aria-expanded', 'false'); }
        else if (panel.classList.contains('is-open')) panel.classList.remove('is-open');
        else cleanup();
      }
    };

    const cleanup = () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
      root.remove();
      activeFallbackCleanup = null;
      restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
    };
    activeFallbackCleanup = cleanup;
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('keydown', onKey);
    wakeBtn.addEventListener('click', cleanup);
    window.setTimeout(() => wakeBtn.focus(), 60);
  };

  // Portrait mobile ONLY video player (never shown on landscape laptops!)
  const playMobilePortraitVideo = (initialMuted, onVideoStarted) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-video-overlay';
      const video = document.createElement('video');
      video.className = 'iris-video-el';
      video.src = WARP_VIDEO_URL;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.preload = 'auto';
      video.controls = false;
      const controls = document.createElement('div');
      controls.className = 'iris-video-controls';
      let currentMuted = initialMuted;
      const muteBtn = document.createElement('button');
      muteBtn.type = 'button'; muteBtn.className = 'iris-video-btn iris-video-btn--icon';
      muteBtn.innerHTML = currentMuted ? ICON_VOL_OFF : ICON_VOL_ON;
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button'; skipBtn.className = 'iris-video-btn';
      skipBtn.innerHTML = `${ICON_SKIP}<span>Skip</span>`;
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button'; closeBtn.className = 'iris-video-btn iris-video-btn--icon';
      closeBtn.innerHTML = ICON_CLOSE;
      controls.append(muteBtn, skipBtn, closeBtn);
      wrap.append(video, controls);
      document.body.appendChild(wrap);

      let done = false;
      const finish = (outcome) => {
        if (done) return; done = true;
        window.clearTimeout(timer);
        try { video.pause(); video.removeAttribute('src'); video.load(); } catch {}
        wrap.remove();
        resolve({ outcome, muted: currentMuted });
      };
      muteBtn.addEventListener('click', () => {
        currentMuted = !currentMuted; video.muted = currentMuted;
        muteBtn.innerHTML = currentMuted ? ICON_VOL_OFF : ICON_VOL_ON;
        writeMutedPref(currentMuted);
      });
      skipBtn.addEventListener('click', () => finish('skipped'));
      closeBtn.addEventListener('click', () => finish('closed'));
      video.addEventListener('ended', () => finish('ended'), { once: true });
      video.addEventListener('error', () => finish('error'), { once: true });
      const timer = window.setTimeout(() => finish('error'), 18000);
      video.muted = currentMuted;
      video.play().then(() => {
        wrap.classList.add('is-active');
        onVideoStarted?.();
      }).catch(() => {
        currentMuted = true; video.muted = true; muteBtn.innerHTML = ICON_VOL_OFF;
        video.play().then(() => { wrap.classList.add('is-active'); onVideoStarted?.(); }).catch(() => finish('error'));
      });
    });

  // Main Entry Pipeline!
  const enterDreamWorld = async () => {
    if (launching || activeWorld) return;
    launching = true;
    savedScrollY = window.scrollY;
    hovering = false;
    hero.classList.remove('iris-portal-hover');
    document.body.classList.remove('iris-hover-dim');
    const unifiedMuted = readMutedPref();
    const stopHeartbeat = playPortalHeartbeat(unifiedMuted);

    const originCoords = getPupilCenter();
    const modPromise = preloadModule();
    const isLandscape = window.innerWidth >= window.innerHeight;

    let preparedWorld = null;
    let worldReadyPromise = null;
    let fatalPrepError = null;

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
            const finish = (ok) => { if (!settled) { settled = true; resolveReady(ok); } };
            const timeout = window.setTimeout(() => finish(true), 6000);
            preparedWorld = mod.launchDreamWorld({
              config: window.PIXELHAUS_CONFIG,
              reducedMotion: prefersReducedMotion,
              assetBase: './',
              originScreenPos: originCoords,
              initialMuted: readMutedPref(),
              silentMount: true,
              onReady: () => { window.clearTimeout(timeout); finish(true); },
              onMuteChange: (m) => writeMutedPref(m),
              onFatalError: (reason, detail) => {
                window.clearTimeout(timeout);
                fatalPrepError = { reason, detail: detail || '' };
                if (activeWorld || preparedWorld) {
                  try { (activeWorld || preparedWorld)?.dispose?.(); } catch {}
                  activeWorld = null; preparedWorld = null;
                  showDreamFallback(reason, detail || '');
                }
                finish(false);
              },
              onWakeUp: (finalState) => {
                if (typeof finalState?.muted === 'boolean') writeMutedPref(finalState.muted);
                const sawSecret = Boolean(finalState?.secretSeen);
                activeWorld = null; preparedWorld = null;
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

    if (!prefersReducedMotion) {
      // Wait slightly before heavy 3D shader/HDRI compile so the macro-iris dive animates smoothly!
      const warmTimer = isLandscape ? window.setTimeout(() => void beginSilentWorldPrep(), 1850) : 0;
      const completed = await playMacroIrisDive(originCoords);
      if (warmTimer) window.clearTimeout(warmTimer);
      stopHeartbeat();
      if (!completed) {
        try { preparedWorld?.dispose?.(); } catch {}
        preparedWorld = null;
        restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
        return;
      }

      // Portrait mobile ONLY uses warp-transition.mp4; Landscape goes straight into real-time 16:9 3D cycling!
      if (!isLandscape) {
        const vidRes = await playMobilePortraitVideo(unifiedMuted, () => void beginSilentWorldPrep());
        if (vidRes.outcome === 'closed') {
          try { preparedWorld?.dispose?.(); } catch {}
          preparedWorld = null;
          restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
          return;
        }
      }
    } else {
      stopHeartbeat();
    }

    await beginSilentWorldPrep();

    if (fatalPrepError || !preparedWorld) {
      showDreamFallback(fatalPrepError?.reason || 'renderer-init-error', fatalPrepError?.detail || '');
      return;
    }

    activeWorld = preparedWorld;
    document.body.style.overflow = 'hidden';
    if (typeof activeWorld.setMuted === 'function') activeWorld.setMuted(readMutedPref());
    if (typeof activeWorld.presentWorld === 'function') activeWorld.presentWorld();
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
  window.__BEYOND_THE_IRIS_TEST_MACRO_SHADER__ = (origin = getPupilCenter()) => {
    void playMacroIrisDive(origin);
  };
})();
