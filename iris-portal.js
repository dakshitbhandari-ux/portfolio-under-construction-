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
  const MODULE_URL = './assets/beyond-the-iris/iris-world.js?v=29';
  const CSS_URL = './assets/beyond-the-iris/iris-world.css?v=29';
  const GARDEN_PREVIEW_STILL = './assets/beyond-the-iris/garden/stills/01-garden.jpg?v=29';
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
    // Pre-compile the lightweight macro-iris shader during browser idle time (0 network bytes)
    // so even an instant tap/click with no prior hover starts frame 1 with 0ms compile lag!
    const idleWarm = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 1200));
    idleWarm(() => { try { if (!launching && !activeWorld) getOrInitMacroDiveGL(); } catch {} });
  }

  const injectWorldCss = () => {
    if (cssInjected) return;
    cssInjected = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CSS_URL;
    document.head.appendChild(link);
  };

  const checkHostWebGL2 = () => {
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl2', { failIfMajorPerformanceCaveat: false });
      return Boolean(gl && typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext);
    } catch {
      return false;
    }
  };
  let gardenPrefetched = false;
  let warmDiveCtx = null;
  let activeSessionToken = 0;

  const prefetchGardenFiles = () => {
    if (gardenPrefetched) return;
    gardenPrefetched = true;
    [
      GARDEN_PREVIEW_STILL,
      './assets/beyond-the-iris/garden/valley-data.json',
      './assets/beyond-the-iris/garden/valley-heightmap.bin',
      './assets/beyond-the-iris/garden/kumaon-extras.json',
      './assets/beyond-the-iris/garden/models/tulip-prototypes.glb',
      './assets/beyond-the-iris/garden/models/touring-bicycle.glb',
      './assets/beyond-the-iris/garden/models/anemones-and-lamps.glb',
      './assets/beyond-the-iris/garden/cc0/river_walk_1_1k.hdr',
    ].forEach((u) => {
      try { void fetch(u, { credentials: 'same-origin' }).catch(() => {}); } catch {}
    });
  };

  // Pre-compile the WebGL2 macro-iris shader lazily on hover/idle so click frame 1 has 0ms compile hitch!
  const getOrInitMacroDiveGL = () => {
    if (warmDiveCtx) return warmDiveCtx;
    const cv = document.createElement('canvas');
    cv.className = 'iris-macro-canvas';
    const gl = cv.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
    let prog = null;
    let uRes = null, uTime = null, uOrigin = null, uAspect = null;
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
        float fbm3(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 3; i++) { v += a * noise(p); p *= 2.04; a *= 0.5; }
          return v;
        }
        float smooth01(float e0, float e1, float x) {
          float t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
          return t * t * (3.0 - 2.0 * t);
        }

        vec3 sampleIrisStroma(vec2 p, float pupilR, float blurAmt) {
          float r = length(p);
          float ang = atan(p.y, p.x);
          float lens = smooth01(pupilR * 1.65, pupilR * 0.72, r);
          vec2 rp = p * (1.0 - lens * 0.14);
          float rr = length(rp);

          float f1 = fbm3(vec2(cos(ang) * 9.0, sin(ang) * 9.0) + rr * 3.8);
          float f2 = noise(vec2(ang * 26.0 + f1 * 2.1, rr * (18.0 - blurAmt * 12.0)));
          float f3 = noise(vec2(ang * 58.0 - rr * 4.0, rr * 10.0));
          float fibres = mix(f2 * 0.65 + f3 * 0.35, 0.52, blurAmt * 0.78);
          float crypts = smoothstep(0.28, 0.76, fbm3(vec2(ang * 7.5, rr * 7.2)));

          vec3 deepEmerald = vec3(0.032, 0.105, 0.075);
          vec3 midEmerald  = vec3(0.095, 0.255, 0.185);
          vec3 collGold    = vec3(0.56, 0.44, 0.24);
          vec3 rimDark     = vec3(0.014, 0.026, 0.024);

          float irisNorm = clamp((rr - pupilR) / max(0.001, 0.52 - pupilR), 0.0, 1.0);
          vec3 irisCol = mix(collGold, midEmerald, smooth01(0.0, 0.28, irisNorm));
          irisCol = mix(irisCol, deepEmerald, smooth01(0.28, 0.78, irisNorm));
          irisCol *= (0.58 + fibres * 0.85) * (0.68 + crypts * 0.42);
          irisCol = mix(irisCol, rimDark, smooth01(0.84, 1.02, irisNorm));

          vec3 outerCol = vec3(0.015, 0.022, 0.026);
          float irisMask = 1.0 - smooth01(0.50, 0.54 + blurAmt * 0.08, rr);
          return mix(outerCol, irisCol, irisMask);
        }

        vec3 samplePupilReflection(vec2 p, float pupilR, float t) {
          vec2 pupUv = p / max(0.001, pupilR);
          float treeSil = smooth01(0.08, -0.32, pupUv.y + sin(pupUv.x * 8.0) * 0.07 + cos(pupUv.x * 15.0) * 0.04);
          float sunSpot = exp(-dot(pupUv - vec2(-0.14, 0.22), pupUv - vec2(-0.14, 0.22)) * 10.5);
          // Smooth circular optical tulip & morning-dew bokeh discs (ZERO blocky noise grid squares!)
          float bokehY1 = exp(-dot(pupUv - vec2(-0.26, -0.26), pupUv - vec2(-0.26, -0.26)) * 28.0);
          float bokehY2 = exp(-dot(pupUv - vec2(0.05, -0.32), pupUv - vec2(0.05, -0.32)) * 24.0);
          float bokehY3 = exp(-dot(pupUv - vec2(0.30, -0.22), pupUv - vec2(0.30, -0.22)) * 34.0);
          float bokehP1 = exp(-dot(pupUv - vec2(-0.08, -0.13), pupUv - vec2(-0.08, -0.13)) * 30.0);
          float bokehP2 = exp(-dot(pupUv - vec2(0.20, -0.09), pupUv - vec2(0.20, -0.09)) * 36.0);
          float bokehR1 = exp(-dot(pupUv - vec2(-0.32, -0.05), pupUv - vec2(-0.32, -0.05)) * 40.0);

          vec2 dg = pupUv * 6.5 + vec2(0.3, -t * 0.06);
          vec2 dc = floor(dg);
          vec2 df = fract(dg) - 0.5;
          float dr = hash(dc);
          vec2 dOff = vec2(hash(dc + 4.1) - 0.5, hash(dc + 9.7) - 0.5) * 0.44;
          float dewBokeh = exp(-dot(df - dOff, df - dOff) * 34.0) * smooth01(0.58, 0.92, dr) * smooth01(-0.15, 0.25, pupUv.y) * smooth01(0.92, 0.45, length(pupUv));

          float reflectFade = smooth01(0.22, 0.92, t) * (1.0 - smooth01(1.9, 2.55, t));
          vec3 pupilCol = mix(vec3(0.035, 0.045, 0.022), vec3(0.16, 0.15, 0.09), smooth01(-0.4, 0.55, pupUv.y));
          pupilCol += vec3(1.0, 0.86, 0.50) * (sunSpot * 0.72 + dewBokeh * 0.58);
          pupilCol = mix(pupilCol, vec3(0.08, 0.12, 0.05), treeSil * 0.54);
          pupilCol += vec3(0.96, 0.76, 0.22) * (bokehY1 + bokehY2 * 0.92 + bokehY3 * 0.82) * 0.82;
          pupilCol += vec3(0.90, 0.49, 0.38) * (bokehP1 + bokehP2 * 0.86) * 0.74;
          pupilCol += vec3(0.70, 0.17, 0.21) * bokehR1 * 0.66;
          return mix(vec3(0.014, 0.016, 0.012), pupilCol, reflectFade * 0.92);
        }

        void main() {
          vec2 uv = gl_FragCoord.xy / uRes;
          vec2 ctr = mix(uOrigin, vec2(0.5, 0.5), smooth01(0.65, 1.65, uTime));
          vec2 p = (uv - ctr) * vec2(uAspect, 1.0);

          float contract = smooth01(0.0, 0.5, uTime) * (1.0 - smooth01(0.55, 1.0, uTime));
          float dilate = smooth01(0.6, 1.45, uTime);
          float pupilR = 0.24 - contract * 0.05 + dilate * 0.19;

          float dive = smooth01(1.32, 2.52, uTime);
          float zoom = mix(1.0, 0.095, pow(dive, 2.15));
          vec2 pz = p * zoom;
          float blurAmt = smooth01(1.5, 2.48, uTime);

          float rr = length(pz * (1.0 - smooth01(pupilR * 1.65, pupilR * 0.72, length(pz)) * 0.14));
          float pupilEdge = smooth01(pupilR - 0.018 - blurAmt * 0.04, pupilR + 0.022 + blurAmt * 0.04, rr);
          vec3 pupilCol = (pupilEdge < 0.999) ? samplePupilReflection(pz, pupilR, uTime) : vec3(0.0);

          float ca = dive * 0.0045;
          vec3 stromaCol = vec3(0.0);
          if (pupilEdge > 0.001) {
            if (ca > 0.0004) {
              stromaCol = vec3(
                sampleIrisStroma(pz * (1.0 + ca), pupilR, blurAmt).r,
                sampleIrisStroma(pz, pupilR, blurAmt).g,
                sampleIrisStroma(pz * (1.0 - ca), pupilR, blurAmt).b
              );
            } else {
              stromaCol = sampleIrisStroma(pz, pupilR, blurAmt);
            }
          }
          vec3 col = mix(pupilCol, stromaCol, pupilEdge);

          vec2 glintPos = vec2(-0.19, 0.17) * (1.0 - blurAmt * 0.45);
          float glint = exp(-dot(pz - glintPos, pz - glintPos) * 26.0);
          col += vec3(0.84, 0.90, 0.93) * glint * (0.45 * (1.0 - smooth01(1.6, 2.45, uTime)));

          float enterAlpha = smooth01(0.18, 0.62, uTime);
          float darkMix = smooth01(2.2, 2.48, uTime);
          vec3 warmUmber = vec3(0.09, 0.07, 0.04);
          vec2 mp = (uv - vec2(0.5, 0.5)) * vec2(uAspect, 1.0);
          float md = length(mp);
          float pinSize = mix(0.018, 0.58, smooth01(2.42, 2.95, uTime));
          float pinpoint = exp(-md * md / max(0.0002, pinSize * pinSize));
          vec3 sunDot = vec3(1.0, 0.88, 0.58) * pinpoint * smooth01(2.38, 2.68, uTime);

          float bloom = smooth01(2.68, 3.02, uTime);
          float alpha = enterAlpha * (1.0 - smooth01(3.0, 3.45, uTime));
          vec3 finalCol = mix(col, warmUmber + sunDot, darkMix);
          finalCol = mix(finalCol, vec3(0.96, 0.86, 0.64), bloom * 0.76);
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
        // Warm 1×1 draw so GPU driver finishes linking before click
        cv.width = 4; cv.height = 4;
        gl.viewport(0, 0, 4, 4);
        gl.uniform2f(uRes, 4, 4);
        gl.uniform2f(uOrigin, 0.5, 0.5);
        gl.uniform1f(uTime, 0);
        gl.uniform1f(uAspect, 1);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
    warmDiveCtx = { cv, gl, prog, uRes, uTime, uOrigin, uAspect };
    return warmDiveCtx;
  };

  const preloadModule = () => {
    prefetchGardenFiles();
    if (!prefersReducedMotion) {
      const idle = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 80));
      idle(() => { try { getOrInitMacroDiveGL(); } catch {} });
    }
    if (preloadedMod) return Promise.resolve({ ok: true, mod: preloadedMod });
    if (preloadPromise) return preloadPromise;
    injectWorldCss();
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
    hero.style.setProperty('--iris-prox', '1');
    document.body.classList.add('iris-hover-dim');
    if (trigger.matches(':focus-visible')) document.body.classList.add('iris-kb-focus');
    const c = getPupilCenter();
    document.documentElement.style.setProperty('--iris-ox', `${c.x.toFixed(1)}px`);
    document.documentElement.style.setProperty('--iris-oy', `${c.y.toFixed(1)}px`);
    void preloadModule();
    if (!prefersReducedMotion) {
      ensureHoverCanvas();
      hovering = true;
      if (!hoverRaf) hoverRaf = window.requestAnimationFrame(tickHover);
    }
  });

  trigger.addEventListener('blur', () => {
    document.body.classList.remove('iris-kb-focus');
    hovering = false;
    hero.style.removeProperty('--iris-prox');
    if (!launching) {
      hero.classList.remove('iris-portal-hover', 'iris-phase-alt-reflect');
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
    document.body.classList.remove('iris-portal-dark', 'iris-hover-dim', 'iris-entry-dim', 'iris-kb-focus');
    hero.classList.remove('iris-portal-hover', 'iris-phase-contract', 'iris-phase-dilate', 'iris-phase-alt-reflect');
    hero.style.removeProperty('--iris-prox');
    window.__IRIS_EYE_OVERRIDE__ = null;
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    if (document.fullscreenElement) {
      void (document.exitFullscreen || document.webkitExitFullscreen)?.call(document)?.catch?.(() => {});
    }
    window.scrollTo({ top: savedScrollY, behavior: 'auto' });
    if (opts.blink) void triggerBlink('is-natural-blink', 310);
    if (opts.secretSeen) showReturnWhisper();
    if (opts.focusTrigger) window.setTimeout(() => { try { trigger.focus({ preventScroll: true }); } catch {} }, 60);
    launching = false;
  };

  // =====================================================================
  // P1 — COMPRESSED MACRO-IRIS DIVE (~1.95s -> warm exposure bloom -> backlit petals!)
  // Pushes smoothly into the actual clicked pupil, blooms softly once, and reveals
  // backlit garden petals with exit/preview/retry controls if loading takes longer.
  // =====================================================================
  const playMacroIrisDive = (originCoords, onBloomPeak = null, callbacks = {}) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-macro-overlay';
      wrap.style.cssText = 'position:fixed;inset:0;z-index:9550;overflow:hidden;pointer-events:auto;';

      // Backlit garden petal preview layer sitting behind the dissolving bloom so a visitor NEVER sees a blank black/white hold!
      const petalBg = document.createElement('div');
      petalBg.style.cssText = `position:absolute;inset:0;background:#1d2116 url("${GARDEN_PREVIEW_STILL}") center 54%/cover no-repeat;opacity:0;transform:scale(1.035);transition:opacity 0.42s ease,transform 1.4s ease-out;filter:brightness(0.94) saturate(1.05);`;
      wrap.appendChild(petalBg);

      const diveCtx = getOrInitMacroDiveGL();
      const { cv, gl, prog, uRes, uTime, uOrigin, uAspect } = diveCtx;
      cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;';
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const resize = () => {
        cv.width = Math.max(2, Math.round(window.innerWidth * dpr));
        cv.height = Math.max(2, Math.round(window.innerHeight * dpr));
      };
      resize();
      wrap.appendChild(cv);

      // Persistent top-right Exit + Skip controls throughout entry
      const topBar = document.createElement('div');
      topBar.style.cssText = 'position:absolute;top:max(16px,env(safe-area-inset-top));right:max(18px,env(safe-area-inset-right));display:flex;gap:8px;z-index:3;';
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'iris-macro-skip';
      skipBtn.style.cssText = 'position:static;height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(246,240,226,0.28);background:rgba(18,20,14,0.58);backdrop-filter:blur(8px);color:#f6f0e2;font-size:0.8rem;cursor:pointer;';
      skipBtn.textContent = 'Skip';
      const exitBtn = document.createElement('button');
      exitBtn.type = 'button';
      exitBtn.setAttribute('aria-label', 'Exit back to portfolio');
      exitBtn.style.cssText = 'height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(246,240,226,0.28);background:rgba(18,20,14,0.58);backdrop-filter:blur(8px);color:#f6f0e2;font-size:0.8rem;cursor:pointer;';
      exitBtn.textContent = 'Exit ×';
      topBar.append(skipBtn, exitBtn);
      wrap.appendChild(topBar);

      // Slow-connection / retry status bar (shown ONLY if 3D preparation takes > 3.2s or fails)
      const statusBox = document.createElement('div');
      statusBox.hidden = true;
      statusBox.setAttribute('role', 'status');
      statusBox.setAttribute('data-dive-status', '');
      statusBox.style.cssText = 'position:absolute;bottom:max(26px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);display:none;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px;padding:10px 18px;border-radius:999px;background:rgba(18,20,14,0.78);border:1px solid rgba(233,196,106,0.38);backdrop-filter:blur(10px);color:#f6f0e2;font-size:0.82rem;z-index:3;max-width:92vw;';
      statusBox.innerHTML = `
        <span data-dive-msg>Preparing the woodland trail…</span>
        <button type="button" data-dive-stills style="height:30px;padding:0 12px;border-radius:999px;border:none;background:#e9c46a;color:#1d180f;font-weight:500;font-size:0.78rem;cursor:pointer;">Open Stills Edition</button>
        <button type="button" data-dive-retry hidden style="height:30px;padding:0 12px;border-radius:999px;border:1px solid rgba(246,240,226,0.35);background:transparent;color:#f6f0e2;font-size:0.78rem;cursor:pointer;">Retry 3D</button>
      `;
      wrap.appendChild(statusBox);
      document.body.appendChild(wrap);

      // Immediate pupil contraction on click frame 0!
      window.__IRIS_EYE_OVERRIDE__ = { gx: 0, gy: 0 };
      hero.classList.add('iris-phase-contract');
      document.body.classList.add('iris-entry-dim');

      let settled = false;
      let skipped = false;
      let peakStarted = false;
      let worldReady = !onBloomPeak;
      let slowTimer = 0;

      const finish = (outcome) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(slowTimer);
        window.removeEventListener('keydown', onKey);
        window.removeEventListener('resize', resize);
        resolve({ outcome, overlayEl: wrap });
      };

      const onKey = (e) => {
        if (e.key === 'Escape') { e.preventDefault(); finish('cancelled'); }
        else if (e.key === ' ' || e.key === 'Enter') {
          if (document.activeElement && wrap.contains(document.activeElement) && document.activeElement !== skipBtn) return;
          e.preventDefault();
          skipped = true;
        }
      };
      window.addEventListener('keydown', onKey);
      window.addEventListener('resize', resize);
      skipBtn.addEventListener('click', () => { skipped = true; });
      exitBtn.addEventListener('click', () => finish('cancelled'));
      statusBox.querySelector('[data-dive-stills]')?.addEventListener('click', () => finish('stills'));
      statusBox.querySelector('[data-dive-retry]')?.addEventListener('click', () => {
        if (callbacks.onRetry) {
          const msgEl = statusBox.querySelector('[data-dive-msg]');
          const retryEl = statusBox.querySelector('[data-dive-retry]');
          if (msgEl) msgEl.textContent = 'Retrying 3D garden…';
          if (retryEl) retryEl.hidden = true;
          Promise.resolve(callbacks.onRetry()).then((ok) => {
            if (ok) worldReady = true;
            else {
              if (msgEl) msgEl.textContent = '3D load slow or interrupted.';
              if (retryEl) retryEl.hidden = false;
            }
          });
        }
      });

      // Push directly toward the actual clicked pupil coordinates (gentle 22% drift toward centre during dive)
      const oxStart = originCoords.x / Math.max(1, window.innerWidth);
      const oyStart = 1.0 - originCoords.y / Math.max(1, window.innerHeight);
      const t0 = performance.now();
      let stage2Set = false;
      let petalsShown = false;
      let dissolveStart = null;

      // Compress 3.45s shader timeline into a crisp 1.95s dive (timeScale = 1.62)!
      const TIME_SCALE = 1.62;

      const startPeakPrep = () => {
        if (peakStarted) return;
        peakStarted = true;
        if (!petalsShown) {
          petalsShown = true;
          petalBg.style.opacity = '1';
          petalBg.style.transform = 'scale(1.0)';
        }
        if (onBloomPeak) {
          slowTimer = window.setTimeout(() => {
            if (!settled && !worldReady) {
              statusBox.hidden = false;
              statusBox.style.display = 'flex';
            }
          }, 3200);
          window.setTimeout(() => {
            Promise.resolve(onBloomPeak()).then((res) => {
              if (settled) return;
              if (res && res.failed) {
                statusBox.hidden = false;
                statusBox.style.display = 'flex';
                const msgEl = statusBox.querySelector('[data-dive-msg]');
                const retryEl = statusBox.querySelector('[data-dive-retry]');
                if (msgEl) msgEl.textContent = 'Connection interrupted while loading 3D assets.';
                if (retryEl) retryEl.hidden = false;
              } else {
                worldReady = true;
              }
            });
          }, 0);
        }
      };

      const step = (now) => {
        if (settled) return;
        const elapsedSec = (now - t0) / 1000;
        const scaledSec = skipped ? 3.0 : elapsedSec * TIME_SCALE;
        let shaderSec = scaledSec;

        if (!stage2Set && scaledSec >= 0.52) {
          stage2Set = true;
          hero.classList.remove('iris-phase-contract');
          hero.classList.add('iris-phase-dilate');
        }

        // At warm exposure bloom peak (shaderSec >= 2.86 -> ~1.76s real time), reveal backlit petals & run prep
        if (scaledSec >= 2.86) {
          startPeakPrep();
          if (!worldReady) {
            // Softly fade bloom slightly to 0.35 so backlit tulip petals remain warmly visible while loading (no white/black freeze!)
            shaderSec = 3.22;
            skipBtn.hidden = true;
          } else {
            if (dissolveStart === null) dissolveStart = now;
            shaderSec = 3.12 + ((now - dissolveStart) / 1000) * 1.45;
          }
        }

        // Keep shader origin anchored on the actual clicked pupil instead of snapping early to screen center!
        const ox = oxStart + (0.5 - oxStart) * 0.22;
        const oy = oyStart + (0.5 - oyStart) * 0.22;

        if (prog && gl && !gl.isContextLost()) {
          gl.viewport(0, 0, cv.width, cv.height);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.useProgram(prog);
          gl.uniform2f(uRes, cv.width, cv.height);
          gl.uniform2f(uOrigin, ox, oy);
          gl.uniform1f(uTime, Math.min(3.46, shaderSec));
          gl.uniform1f(uAspect, cv.width / Math.max(1, cv.height));
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        } else if (!petalsShown) {
          petalsShown = true;
          petalBg.style.opacity = '1';
        }

        if (worldReady && shaderSec >= 3.45) {
          finish('completed');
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
    'webgl2-unsupported': 'Stills Edition · 3D graphics unavailable on this device',
    'module-import-error': 'Stills Edition · Connection too slow for 3D stream',
    'renderer-init-error': 'Stills Edition · 3D context declined by graphics driver',
    'context-lost': 'Stills Edition · 3D graphics session interrupted',
    'preview': 'Stills Edition · Illustrated six-stop lookbook',
  };

  const showDreamFallback = (reason = 'webgl2-unsupported', detail = '') => {
    // Guarantee at most ONE fallback instance ever exists
    if (activeFallbackCleanup) {
      activeFallbackCleanup({ silent: true });
    }
    document.querySelectorAll('#iris-webgl-fallback').forEach((n) => n.remove());

    const STILLS = [
      {
        id: 'garden',
        num: '01',
        name: 'The Tulip Walk',
        img: './assets/beyond-the-iris/garden/stills/01-garden.jpg?v=29',
        focal: '56% 58%',
        alt: 'Late afternoon sunlight filtering past a dark oak trunk and a parked green touring bicycle with a flower basket onto butter-yellow, peach and dark red woodland tulips.',
        text: 'Butter-yellow and coral tulips line the sunlit curve beneath the guardian oak, where a green touring bicycle rests with its basket of flowers.',
        action: 'Ring bicycle bell',
        notes: [1174.66, 1479.98, 1760.0],
      },
      {
        id: 'forest',
        num: '02',
        name: 'Butterfly Clearing',
        img: './assets/beyond-the-iris/garden/stills/02-forest.jpg?v=29',
        focal: '52% 54%',
        alt: 'A small chestnut fawn with ivory spots standing among cream and blush wood anemones in a sunlit forest clearing, looking up toward a pale butterfly.',
        text: 'In a break beneath the oaks and pines, a spotted chestnut fawn pauses among wild anemones while a cream butterfly hovers just above its nose.',
        action: 'Listen to the clearing',
        notes: [587.33, 739.99, 880.0],
      },
      {
        id: 'cottage',
        num: '03',
        name: 'Foxglove Cottage',
        img: './assets/beyond-the-iris/garden/stills/03-cottage.jpg?v=29',
        focal: '50% 48%',
        alt: 'Three-quarter view of Foxglove Cottage with cream lime plaster, dark aged timber framing, offset gables, flower balconies, climbing roses and warm lamplight inside.',
        text: 'Half-timbered gables and climbing roses frame Foxglove Cottage. Through the open door wait bookshelves, a hearth clock, an open diary and a brass gramophone.',
        action: 'Play gramophone motif',
        notes: [293.66, 369.99, 440.0],
      },
      {
        id: 'lake',
        num: '04',
        name: 'The Lily Pond',
        img: './assets/beyond-the-iris/garden/stills/04-lake.jpg?v=29',
        focal: '50% 60%',
        alt: 'Weathered larch dock with rope rails and warm lanterns overlooking clear teal water with koi fish, white water lilies, and a deeper reflection of night stars in daylight.',
        text: 'Beside the larch jetty, orange koi glide over sunlit pebbles and white water lilies — while farther out, the afternoon pond quietly reflects a sky of stars.',
        action: 'Disturb the water',
        notes: [523.25, 659.25, 783.99],
      },
      {
        id: 'tree',
        num: '05',
        name: 'The Memory Oak',
        img: './assets/beyond-the-iris/garden/stills/05-tree.jpg?v=29',
        focal: '52% 55%',
        alt: 'A broad twisted oak tree with branching roots, an open book resting on a carved wooden bench, and a cedar rope swing hanging from a heavy bough as golden leaves drift upward.',
        text: 'Under the twisted boughs of the Memory Oak, an open notebook rests on a carved bench beside a cedar rope swing where autumn leaves drift slowly upward.',
        action: 'Turn a page',
        notes: [587.33, 739.99, 880.0],
      },
      {
        id: 'edge',
        num: '06',
        name: 'The Iris',
        img: './assets/beyond-the-iris/garden/stills/06-edge.jpg?v=29',
        focal: '50% 46%',
        alt: 'A weathered copper spiral iris sculpture with verdigris patina, radial teal fibres and a star-filled pupil overlooking distant Himalayan mountain ridges.',
        text: 'High on the ridge above the Kumaon hills stands a weathered copper spiral — its star-filled pupil holding a quiet reflection of the tulips where you began.',
        action: 'Return to dakshit.xyz',
        notes: [587.33, 739.99, 880.0],
        isEnding: true,
      },
    ];

    let muted = readMutedPref();
    const playChime = (freqs) => {
      if (muted) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ac = new AC();
        const now = ac.currentTime;
        freqs.forEach((f, i) => {
          const o = ac.createOscillator();
          const g = ac.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + i * 0.32);
          g.gain.setValueAtTime(0.0001, now + i * 0.32);
          g.gain.linearRampToValueAtTime(0.075, now + i * 0.32 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.32 + 1.35);
          o.connect(g).connect(ac.destination);
          o.start(now + i * 0.32);
          o.stop(now + i * 0.32 + 1.45);
        });
        window.setTimeout(() => void ac.close().catch(() => {}), 2500);
      } catch {}
    };

    const root = document.createElement('div');
    root.id = 'iris-webgl-fallback';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Beyond the Iris — The Forgotten Garden (Stills Edition)');
    root.style.cssText = 'position:fixed;inset:0;z-index:9600;background:#171a12;color:#f6f0e2;font-family:Inter,-apple-system,sans-serif;overflow:hidden;user-select:none;';

    const noticeCopy = REASON_COPY[reason] || REASON_COPY['webgl2-unsupported'];
    void detail;

    root.innerHTML = `
      <img id="fgfb-img" src="${STILLS[0].img}" alt="${esc(STILLS[0].alt)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${STILLS[0].focal};transition:opacity 0.28s ease;">
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(14,16,11,0.92) 0%,rgba(14,16,11,0.32) 42%,rgba(14,16,11,0.12) 72%,rgba(14,16,11,0.52) 100%);pointer-events:none;"></div>
      <header style="position:absolute;top:max(16px,env(safe-area-inset-top));left:max(18px,env(safe-area-inset-left));right:max(18px,env(safe-area-inset-right));display:flex;justify-content:space-between;align-items:center;gap:12px;z-index:2;">
        <div style="display:inline-flex;align-items:baseline;gap:9px;padding:6px 14px;border-radius:999px;background:rgba(18,20,14,0.68);border:1px solid rgba(246,240,226,0.18);backdrop-filter:blur(10px);">
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:#e9c46a;" id="fgfb-num">01</span>
          <h2 style="margin:0;font-family:Georgia,serif;font-size:0.98rem;font-weight:500;" id="fgfb-title">${esc(STILLS[0].name)}</h2>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" id="fgfb-mute" aria-label="${muted ? 'Unmute sound' : 'Mute sound'}" style="width:36px;height:36px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1px solid rgba(246,240,226,0.26);background:rgba(18,20,14,0.68);color:#f6f0e2;cursor:pointer;">${muted ? ICON_VOL_OFF : ICON_VOL_ON}</button>
          <button type="button" id="fgfb-exit" aria-label="Exit to portfolio" style="height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(246,240,226,0.28);background:rgba(18,20,14,0.68);color:#f6f0e2;cursor:pointer;font-size:0.82rem;">Exit ×</button>
        </div>
      </header>
      <main style="position:absolute;bottom:max(20px,env(safe-area-inset-bottom));left:max(18px,env(safe-area-inset-left));right:max(18px,env(safe-area-inset-right));max-width:760px;margin:0 auto;display:flex;flex-direction:column;gap:12px;z-index:2;">
        <p id="fgfb-text" style="margin:0;font-family:Georgia,serif;font-size:0.98rem;line-height:1.52;color:rgba(250,244,228,0.95);text-shadow:0 2px 12px rgba(0,0,0,0.8);">${esc(STILLS[0].text)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;">
          <button type="button" id="fgfb-act" style="height:38px;padding:0 18px;border-radius:999px;border:none;background:#e9c46a;color:#1b160d;font-weight:600;font-size:0.84rem;cursor:pointer;">${esc(STILLS[0].action)}</button>
          <nav aria-label="Six garden stops" style="display:flex;gap:6px;flex-wrap:wrap;">
            ${STILLS.map((s, i) => `<button type="button" data-fgfb-i="${i}" aria-label="${esc(s.num + ' ' + s.name)}" aria-current="${i === 0 ? 'step' : 'false'}" style="height:34px;padding:0 11px;border-radius:999px;border:1px solid ${i === 0 ? '#e9c46a' : 'rgba(246,240,226,0.24)'};background:${i === 0 ? 'rgba(233,196,106,0.26)' : 'rgba(18,20,14,0.58)'};color:#f6f0e2;font-size:0.75rem;cursor:pointer;display:inline-flex;align-items:center;gap:6px;"><span style="font-family:'JetBrains Mono',monospace;color:#e9c46a;">${esc(s.num)}</span><span>${esc(s.name.replace(/^The\s+/, ''))}</span></button>`).join('')}
          </nav>
        </div>
        <small style="font-size:0.72rem;color:rgba(246,240,226,0.58);letter-spacing:0.01em;">${esc(noticeCopy)}</small>
      </main>
    `;

    // Lock underlying portfolio scroll cleanly
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.appendChild(root);

    const imgEl = root.querySelector('#fgfb-img');
    const numEl = root.querySelector('#fgfb-num');
    const titleEl = root.querySelector('#fgfb-title');
    const textEl = root.querySelector('#fgfb-text');
    const actBtn = root.querySelector('#fgfb-act');
    const muteBtn = root.querySelector('#fgfb-mute');
    muteBtn.querySelector('svg')?.setAttribute('width', '16');
    muteBtn.querySelector('svg')?.setAttribute('height', '16');

    let idx = 0;
    let loadSeq = 0;

    // Pre-decode all 6 stills quietly in background for instant taps
    STILLS.forEach((s) => { const im = new Image(); im.src = s.img; });

    const show = async (next) => {
      const targetIdx = Math.max(0, Math.min(STILLS.length - 1, next));
      const s = STILLS[targetIdx];
      const reqId = ++loadSeq;

      // Decode incoming image BEFORE swapping so a forest caption NEVER flashes over the previous tulip image!
      try {
        const pre = new Image();
        pre.src = s.img;
        if (pre.decode) await pre.decode();
      } catch {}
      if (reqId !== loadSeq || !root.isConnected) return;

      idx = targetIdx;
      imgEl.src = s.img;
      imgEl.alt = s.alt;
      imgEl.style.objectPosition = s.focal;
      numEl.textContent = s.num;
      titleEl.textContent = s.name;
      textEl.textContent = s.text;
      actBtn.textContent = s.action;
      root.querySelectorAll('[data-fgfb-i]').forEach((b, bi) => {
        const on = bi === idx;
        b.setAttribute('aria-current', on ? 'step' : 'false');
        b.style.background = on ? 'rgba(233,196,106,0.26)' : 'rgba(18,20,14,0.58)';
        b.style.borderColor = on ? '#e9c46a' : 'rgba(246,240,226,0.24)';
      });
    };

    muteBtn.addEventListener('click', () => {
      muted = !muted;
      writeMutedPref(muted);
      muteBtn.innerHTML = muted ? ICON_VOL_OFF : ICON_VOL_ON;
      muteBtn.querySelector('svg')?.setAttribute('width', '16');
      muteBtn.querySelector('svg')?.setAttribute('height', '16');
      muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
    });

    actBtn.addEventListener('click', () => {
      const s = STILLS[idx];
      playChime(s.notes);
      if (s.isEnding) cleanup({ sawSecret: true });
      else void show(idx + 1);
    });
    root.querySelectorAll('[data-fgfb-i]').forEach((b) =>
      b.addEventListener('click', () => void show(Number(b.getAttribute('data-fgfb-i'))))
    );

    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); cleanup({ sawSecret: false }); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); void show(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); void show(idx - 1); }
    };
    const cleanup = (opts = { sawSecret: false, silent: false }) => {
      loadSeq++;
      window.removeEventListener('keydown', onKey);
      root.remove();
      activeFallbackCleanup = null;
      if (!opts.silent) {
        restorePortfolio({ blink: true, focusTrigger: true, secretSeen: Boolean(opts.sawSecret) });
      }
    };
    activeFallbackCleanup = cleanup;
    root.querySelector('#fgfb-exit').addEventListener('click', () => cleanup({ sawSecret: false }));
    window.addEventListener('keydown', onKey);
    window.setTimeout(() => actBtn.focus(), 60);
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

  // Main Entry Pipeline — real first-frame handshake, early WebGL2/reduced-motion checks, stale-callback guards!
  const enterDreamWorld = async (clickCoords = null) => {
    if (launching || activeWorld) return;
    const sessionToken = ++activeSessionToken;
    savedScrollY = window.scrollY;
    hovering = false;
    window.clearTimeout(longHoverTimer);
    hero.classList.remove('iris-portal-hover', 'iris-phase-alt-reflect');
    document.body.classList.remove('iris-hover-dim', 'iris-kb-focus');

    // Early fallback / WebGL2 hardware check BEFORE running heavy transitions!
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('iris') === 'fallback') {
      launching = true;
      showDreamFallback('preview', '');
      return;
    }
    if (!checkHostWebGL2()) {
      launching = true;
      showDreamFallback('webgl2-unsupported', '');
      return;
    }

    launching = true;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const unifiedMuted = readMutedPref();
    const stopHeartbeat = playPortalHeartbeat(unifiedMuted);
    const originCoords = clickCoords || getPupilCenter();
    let modPromise = preloadModule();
    const isLandscape = window.innerWidth >= window.innerHeight;

    let preparedWorld = null;
    let worldReadyPromise = null;
    let fatalPrepError = null;
    let fallbackShownForSession = false;

    const disposeAbandoned = () => {
      if (preparedWorld) {
        try { preparedWorld.dispose?.(); } catch {}
        preparedWorld = null;
      }
      if (activeWorld) {
        try { activeWorld.dispose?.(); } catch {}
        activeWorld = null;
      }
    };

    const showSingleFallback = (reason, detail) => {
      if (sessionToken !== activeSessionToken || fallbackShownForSession) return;
      fallbackShownForSession = true;
      disposeAbandoned();
      showDreamFallback(reason, detail || '');
    };

    // Real first-frame world preparation (NO fake 6s finish(true) timeout!)
    const prepareWorldAttempt = async (forceReloadMod = false) => {
      if (forceReloadMod) {
        preloadPromise = null;
        preloadedMod = null;
        modPromise = preloadModule();
      }
      fatalPrepError = null;
      const res = await modPromise;
      if (sessionToken !== activeSessionToken) return { failed: true };
      if (!res || !res.ok || !res.mod) {
        fatalPrepError = { reason: 'module-import-error', detail: lastImportError || res?.error || '' };
        return { failed: true };
      }
      const mod = res.mod;
      if (!mod.isWebGL2Available || !mod.isWebGL2Available()) {
        fatalPrepError = { reason: 'webgl2-unsupported', detail: '' };
        return { failed: true };
      }
      return await new Promise((resolveReady) => {
        try {
          let settled = false;
          const finish = (payload) => {
            if (!settled) {
              settled = true;
              resolveReady(payload);
            }
          };
          preparedWorld = mod.launchDreamWorld({
            config: window.PIXELHAUS_CONFIG,
            reducedMotion: prefersReducedMotion,
            assetBase: './',
            originScreenPos: originCoords,
            initialMuted: readMutedPref(),
            silentMount: true,
            onReady: () => {
              if (sessionToken !== activeSessionToken) {
                try { preparedWorld?.dispose?.(); } catch {}
                finish({ failed: true });
                return;
              }
              finish({ failed: false });
            },
            onMuteChange: (m) => {
              if (sessionToken === activeSessionToken) writeMutedPref(m);
            },
            onFatalError: (reason, detail) => {
              if (sessionToken !== activeSessionToken) return;
              fatalPrepError = { reason, detail: detail || '' };
              if (activeWorld) {
                showSingleFallback(reason, detail || '');
              }
              finish({ failed: true });
            },
            onWakeUp: (finalState) => {
              if (sessionToken !== activeSessionToken) return;
              activeSessionToken++;
              if (typeof finalState?.muted === 'boolean') writeMutedPref(finalState.muted);
              const sawSecret = Boolean(finalState?.secretSeen);
              activeWorld = null;
              preparedWorld = null;
              restorePortfolio({ blink: true, focusTrigger: true, secretSeen: sawSecret });
            },
          });
        } catch (err) {
          fatalPrepError = { reason: 'renderer-init-error', detail: err instanceof Error ? err.message : String(err || '') };
          resolveReady({ failed: true });
        }
      });
    };

    const beginSilentWorldPrep = (forceRetry = false) => {
      if (worldReadyPromise && !forceRetry) return worldReadyPromise;
      if (forceRetry && preparedWorld) {
        try { preparedWorld.dispose?.(); } catch {}
        preparedWorld = null;
      }
      worldReadyPromise = prepareWorldAttempt(forceRetry);
      return worldReadyPromise;
    };

    let diveOverlayToCleanup = null;

    if (!prefersReducedMotion) {
      const diveRes = await playMacroIrisDive(
        originCoords,
        () => beginSilentWorldPrep(false),
        {
          onRetry: async () => {
            const r = await beginSilentWorldPrep(true);
            return Boolean(r && !r.failed);
          },
        }
      );
      stopHeartbeat();

      if (diveRes.outcome === 'cancelled') {
        activeSessionToken++;
        diveRes.overlayEl?.remove();
        disposeAbandoned();
        restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
        return;
      }
      if (diveRes.outcome === 'stills') {
        diveRes.overlayEl?.remove();
        showSingleFallback('preview', '');
        return;
      }
      diveOverlayToCleanup = diveRes.overlayEl;

      if (!isLandscape && urlParams.get('iris') === 'v5') {
        diveOverlayToCleanup?.remove();
        diveOverlayToCleanup = null;
        const vidRes = await playMobilePortraitVideo(unifiedMuted, () => void beginSilentWorldPrep(false));
        if (vidRes.outcome === 'closed') {
          activeSessionToken++;
          disposeAbandoned();
          restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
          return;
        }
      }
    } else {
      stopHeartbeat();
      // Reduced-motion path: quiet garden-petal crossfade veil with Exit button while preparing real first frame
      const rmWrap = document.createElement('div');
      rmWrap.style.cssText = `position:fixed;inset:0;z-index:9550;background:#1b1f15 url("${GARDEN_PREVIEW_STILL}") center/cover no-repeat;display:flex;align-items:flex-start;justify-content:flex-end;padding:18px;`;
      const rmExit = document.createElement('button');
      rmExit.type = 'button';
      rmExit.textContent = 'Exit ×';
      rmExit.style.cssText = 'height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(246,240,226,0.3);background:rgba(18,20,14,0.72);color:#f6f0e2;cursor:pointer;font-size:0.82rem;';
      rmExit.addEventListener('click', () => {
        activeSessionToken++;
        rmWrap.remove();
        disposeAbandoned();
        restorePortfolio({ blink: false, focusTrigger: true, secretSeen: false });
      });
      rmWrap.appendChild(rmExit);
      document.body.appendChild(rmWrap);
      diveOverlayToCleanup = rmWrap;
    }

    const prepOutcome = await beginSilentWorldPrep(false);
    if (sessionToken !== activeSessionToken) {
      diveOverlayToCleanup?.remove();
      disposeAbandoned();
      return;
    }

    if (!prepOutcome || prepOutcome.failed || fatalPrepError || !preparedWorld) {
      diveOverlayToCleanup?.remove();
      showSingleFallback(fatalPrepError?.reason || 'renderer-init-error', fatalPrepError?.detail || '');
      return;
    }

    activeWorld = preparedWorld;
    if (typeof activeWorld.setMuted === 'function') activeWorld.setMuted(readMutedPref());
    if (typeof activeWorld.presentWorld === 'function') activeWorld.presentWorld();

    // Remove the entrance veil ONLY AFTER the 3D garden root is 100% opaque & first frame is live (zero homepage bleed-through!)
    if (diveOverlayToCleanup) {
      diveOverlayToCleanup.querySelector('[data-dive-status]')?.remove();
      diveOverlayToCleanup.style.transition = 'opacity 0.34s ease';
      diveOverlayToCleanup.style.opacity = '0';
      diveOverlayToCleanup.style.pointerEvents = 'none';
      const el = diveOverlayToCleanup;
      window.setTimeout(() => el.remove(), 360);
    }
  };

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    const hasCoords = typeof e.clientX === 'number' && (e.clientX > 0 || e.clientY > 0);
    const coords = hasCoords ? { x: e.clientX, y: e.clientY } : getPupilCenter();
    void enterDreamWorld(coords);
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
