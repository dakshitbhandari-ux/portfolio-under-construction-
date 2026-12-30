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
  const MODULE_URL = './assets/beyond-the-iris/iris-world.js?v=28';
  const CSS_URL = './assets/beyond-the-iris/iris-world.css?v=28';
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

  let gardenPrefetched = false;
  let warmDiveCtx = null;

  const prefetchGardenFiles = () => {
    if (gardenPrefetched) return;
    gardenPrefetched = true;
    [
      './assets/beyond-the-iris/garden/valley-data.json',
      './assets/beyond-the-iris/garden/valley-heightmap.bin',
      './assets/beyond-the-iris/garden/models/tulip-prototypes.glb',
      './assets/beyond-the-iris/garden/cc0/river_walk_1_1k.hdr',
      './assets/beyond-the-iris/cc0/forest_floor_albedo.jpg',
      './assets/beyond-the-iris/garden/cc0/forest_leaves_02_albedo.jpg',
      './assets/beyond-the-iris/garden/cc0/jolcham_oak_bark_01_albedo.jpg',
      './assets/beyond-the-iris/garden/cc0/weathered_planks_albedo.jpg',
      './assets/beyond-the-iris/garden/cc0/moss_01_albedo.jpg',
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
  // P1 — WEBGL2 PROCEDURAL MACRO-IRIS DIVE (0.0 -> 3.45s, 100% stutter-free!)
  // Runs ZERO Three.js WebGL/CPU scene construction during visible motion (0..2.92s);
  // triggers onPeakFlash() ONLY when the still warm golden flash covers the screen!
  // =====================================================================
  const playMacroIrisDive = (originCoords, onPeakFlash = null) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-macro-overlay';
      wrap.setAttribute('aria-hidden', 'true');

      const diveCtx = getOrInitMacroDiveGL();
      const { cv, gl, prog, uRes, uTime, uOrigin, uAspect } = diveCtx;
      // 1.35 DPR cap cuts Retina pixel fill by >2.2× with identical smooth optical gradients!
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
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
      let peakStarted = false;
      let worldSettled = !onPeakFlash;
      const onKey = (e) => {
        if (e.key === 'Escape') { e.preventDefault(); aborted = true; }
        else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); skipped = true; }
      };
      window.addEventListener('keydown', onKey);
      window.addEventListener('resize', resize);
      skipBtn.addEventListener('click', () => { skipped = true; });

      const oxNorm = originCoords.x / Math.max(1, window.innerWidth);
      const oyNorm = 1.0 - originCoords.y / Math.max(1, window.innerHeight);
      const t0 = performance.now();
      let stage2Set = false;
      let dissolveStart = null;

      const step = (now) => {
        const rawSec = (now - t0) / 1000;
        let sec = rawSec;

        if (!skipped && rawSec >= 2.92) {
          if (!peakStarted && onPeakFlash) {
            peakStarted = true;
            window.setTimeout(() => {
              Promise.resolve(onPeakFlash()).then(() => { worldSettled = true; }, () => { worldSettled = true; });
            }, 0);
          }
          if (!worldSettled) {
            sec = 2.98;
          } else {
            if (dissolveStart === null) dissolveStart = now;
            sec = 2.98 + (now - dissolveStart) / 1000;
          }
        }

        if (!stage2Set && rawSec >= 0.58) {
          stage2Set = true;
          hero.classList.remove('iris-phase-contract');
          hero.classList.add('iris-phase-dilate');
        }
        if (prog && gl && !gl.isContextLost()) {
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
          const dark = Math.min(1, rawSec / 1.4);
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
    const STILLS = [
      { id: 'garden', num: '01', name: 'Flower Garden', img: './assets/beyond-the-iris/garden/stills/01-garden.jpg', text: 'Sunlight filters through the oak onto butter-yellow, peach and dark red tulips. Ring the bell beside the parked bicycle to hear three soft notes.', action: 'Ring bell (3 notes)', notes: [1174.66, 1479.98, 1760.0] },
      { id: 'forest', num: '02', name: 'Whispering Forest', img: './assets/beyond-the-iris/garden/stills/02-forest.jpg', text: 'Mossy fallen logs, sunlit ferns and a pale stag pausing quietly between the trunks before stepping back into the shade.', action: 'Listen quietly', notes: [587.33, 739.99, 880.0] },
      { id: 'cottage', num: '03', name: 'Forgotten Cottage', img: './assets/beyond-the-iris/garden/stills/03-cottage.jpg', text: 'Warm lamplight glows through paned windows above tulip boxes. Inside waits a ticking pendulum clock, a diary sketch of Mirror Lake, and a vinyl record.', action: 'Play record (3 notes)', notes: [293.66, 369.99, 440.0] },
      { id: 'lake', num: '04', name: 'Mirror Lake', img: './assets/beyond-the-iris/garden/stills/04-lake.jpg', text: 'Beneath the golden afternoon valley, the lake reflects a quiet night sky filled with stars and real woodland silhouettes.', action: 'Touch water', notes: [523.25, 659.25, 783.99] },
      { id: 'tree', num: '05', name: 'Ancient Tree', img: './assets/beyond-the-iris/garden/stills/05-tree.jpg', text: 'Sit on the wooden swing beneath the old oak. Slowly, golden autumn leaves begin floating gently back up toward the branches.', action: 'Sit on swing', notes: [587.33, 739.99, 880.0] },
      { id: 'edge', num: '06', name: 'Edge of Dreams', img: './assets/beyond-the-iris/garden/stills/06-edge.jpg', text: 'Above a sea of clouds and layered ridges, a weathered stone doorway reveals the same iris through which you entered.', action: 'Return to dakshit.xyz', notes: [587.33, 739.99, 880.0], isEnding: true },
    ];

    const playChime = (freqs) => {
      if (readMutedPref()) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        const ac = new AC();
        const now = ac.currentTime;
        freqs.forEach((f, i) => {
          const o = ac.createOscillator();
          const g = ac.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(f, now + i * 0.34);
          g.gain.setValueAtTime(0.0001, now + i * 0.34);
          g.gain.linearRampToValueAtTime(0.08, now + i * 0.34 + 0.02);
          g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.34 + 1.4);
          o.connect(g).connect(ac.destination);
          o.start(now + i * 0.34);
          o.stop(now + i * 0.34 + 1.5);
        });
        window.setTimeout(() => void ac.close().catch(() => {}), 2600);
      } catch {}
    };

    const root = document.createElement('div');
    root.id = 'iris-webgl-fallback';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Beyond the Iris — The Forgotten Garden (Stills Edition)');
    root.style.cssText = 'position:fixed;inset:0;z-index:9600;background:#1a1d15;color:#f6f0e2;font-family:Inter,-apple-system,sans-serif;overflow:hidden;';

    let idx = 0;
    root.innerHTML = `
      <img id="fgfb-img" src="${STILLS[0].img}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 0.55s ease;">
      <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(18,20,14,0.88) 0%,rgba(18,20,14,0.18) 45%,rgba(18,20,14,0.42) 100%);pointer-events:none;"></div>
      <header style="position:absolute;top:max(16px,env(safe-area-inset-top));left:max(18px,env(safe-area-inset-left));right:max(18px,env(safe-area-inset-right));display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <div style="padding:6px 12px;border-radius:999px;background:rgba(20,22,16,0.58);backdrop-filter:blur(8px);font-size:0.86rem;">
          <span style="font-family:'JetBrains Mono',monospace;color:#e9c46a;margin-right:8px;" id="fgfb-num">01</span>
          <span style="font-family:Georgia,serif;" id="fgfb-title">Flower Garden</span>
        </div>
        <button type="button" id="fgfb-exit" style="height:36px;padding:0 14px;border-radius:999px;border:1px solid rgba(246,240,226,0.3);background:rgba(20,22,16,0.68);color:#f6f0e2;cursor:pointer;font-size:0.82rem;">Exit ×</button>
      </header>
      <main style="position:absolute;bottom:max(24px,env(safe-area-inset-bottom));left:max(18px,env(safe-area-inset-left));right:max(18px,env(safe-area-inset-right));max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:12px;">
        <p id="fgfb-text" style="font-family:Georgia,serif;font-size:0.96rem;line-height:1.5;color:rgba(250,244,228,0.92);text-shadow:0 2px 12px rgba(0,0,0,0.7);"></p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
          <button type="button" id="fgfb-act" style="height:38px;padding:0 16px;border-radius:999px;border:none;background:#e9c46a;color:#1e1910;font-weight:500;font-size:0.84rem;cursor:pointer;"></button>
          <div style="display:flex;gap:6px;flex-wrap:wrap;" role="tablist" aria-label="Locations">
            ${STILLS.map((s, i) => `<button type="button" data-fgfb-i="${i}" style="height:34px;padding:0 10px;border-radius:999px;border:1px solid rgba(246,240,226,0.28);background:rgba(20,22,16,0.52);color:#f6f0e2;font-size:0.76rem;cursor:pointer;">${esc(s.num)}</button>`).join('')}
          </div>
        </div>
        <small style="font-size:0.72rem;color:rgba(246,240,226,0.6);">${esc(REASON_COPY[reason] || REASON_COPY['webgl2-unsupported'])} Viewing illustrated stills edition.${detail ? ` (${esc(detail)})` : ''}</small>
      </main>
    `;

    document.body.style.overflow = 'hidden';
    document.body.appendChild(root);

    const imgEl = root.querySelector('#fgfb-img');
    const numEl = root.querySelector('#fgfb-num');
    const titleEl = root.querySelector('#fgfb-title');
    const textEl = root.querySelector('#fgfb-text');
    const actBtn = root.querySelector('#fgfb-act');

    const show = (next) => {
      idx = Math.max(0, Math.min(STILLS.length - 1, next));
      const s = STILLS[idx];
      imgEl.style.opacity = '0.35';
      window.setTimeout(() => { imgEl.src = s.img; imgEl.alt = s.name; imgEl.style.opacity = '1'; }, 120);
      numEl.textContent = s.num;
      titleEl.textContent = s.name;
      textEl.textContent = s.text;
      actBtn.textContent = s.action;
      root.querySelectorAll('[data-fgfb-i]').forEach((b, bi) => {
        b.style.background = bi === idx ? 'rgba(233,196,106,0.28)' : 'rgba(20,22,16,0.52)';
        b.style.borderColor = bi === idx ? '#e9c46a' : 'rgba(246,240,226,0.28)';
      });
    };
    show(0);

    actBtn.addEventListener('click', () => {
      const s = STILLS[idx];
      playChime(s.notes);
      if (s.isEnding) cleanup(true);
      else show(idx + 1);
    });
    root.querySelectorAll('[data-fgfb-i]').forEach((b) => b.addEventListener('click', () => show(Number(b.getAttribute('data-fgfb-i')))));

    const onKey = (e) => {
      if (e.key === 'Escape') cleanup(false);
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'ArrowLeft') show(idx - 1);
    };
    const cleanup = (sawSecret = false) => {
      window.removeEventListener('keydown', onKey);
      root.remove();
      activeFallbackCleanup = null;
      restorePortfolio({ blink: true, focusTrigger: true, secretSeen: sawSecret });
    };
    activeFallbackCleanup = () => cleanup(false);
    root.querySelector('#fgfb-exit').addEventListener('click', () => cleanup(false));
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

    if (new URLSearchParams(window.location.search).get('iris') === 'fallback') {
      showDreamFallback('webgl2-unsupported', 'Preview');
      return;
    }

    if (!prefersReducedMotion) {
      // Keep 0.0 -> 2.92s completely clear of Three.js CPU/GPU init (network prefetch only!),
      // then build & compile from cached bytes right behind the still warm golden flash!
      const completed = await playMacroIrisDive(originCoords, () => beginSilentWorldPrep());
      stopHeartbeat();
      if (!completed) {
        try { preparedWorld?.dispose?.(); } catch {}
        preparedWorld = null;
        restorePortfolio({ blink: true, focusTrigger: true, secretSeen: false });
        return;
      }

      // Use native real-time 3D cycling sequence on BOTH laptop (16:9 / 16:10) and mobile!
      // Only fall back to legacy portrait video if user explicitly passes ?iris=v5.
      if (!isLandscape && new URLSearchParams(window.location.search).get('iris') === 'v5') {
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
