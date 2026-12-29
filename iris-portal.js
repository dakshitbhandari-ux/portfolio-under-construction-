/**
 * BEYOND THE IRIS — Lightweight Lazy Portal Entrance
 * Plays the custom Night Ride warp edit video on eyeball click,
 * then flashes seamlessly out into the lazy-loaded 3D Dream World.
 * Zero Three.js/WebGL bytes load until the visitor hovers/clicks the eye.
 */
(() => {
  const trigger = document.getElementById('iris-portal-trigger');
  const hero = document.getElementById('hero');
  const irisBall = document.getElementById('ph-iris-ball');
  const irisPivot = document.getElementById('ph-iris-pivot');
  const eyelid = document.querySelector('.ph-eyelid-blink');
  if (!trigger || !hero || !irisBall || !irisPivot) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MODULE_URL = './assets/beyond-the-iris/iris-world.js?v=3';
  const CSS_URL = './assets/beyond-the-iris/iris-world.css?v=3';
  const WARP_VIDEO_URL = './assets/beyond-the-iris/warp-transition.mp4?v=5';

  let preloadedMod = null;
  let preloadPromise = null;
  let cssInjected = false;
  let hoverCanvas = null;
  let hoverCtx = null;
  let hoverRaf = 0;
  let hovering = false;
  let launching = false;
  let particles = [];
  let savedScrollY = 0;
  let activeWorld = null;
  let videoPrefetched = false;

  const injectWorldCss = () => {
    if (cssInjected) return;
    cssInjected = true;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CSS_URL;
    document.head.appendChild(link);
  };

  const prefetchVideo = () => {
    if (videoPrefetched || prefersReducedMotion) return;
    videoPrefetched = true;
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.type = 'video/mp4';
    link.href = WARP_VIDEO_URL;
    document.head.appendChild(link);
  };

  const preloadModule = () => {
    if (preloadedMod) return Promise.resolve(preloadedMod);
    if (preloadPromise) return preloadPromise;
    injectWorldCss();
    prefetchVideo();
    preloadPromise = import(MODULE_URL)
      .then((mod) => {
        preloadedMod = mod;
        return mod;
      })
      .catch(() => {
        preloadPromise = null;
        return null;
      });
    return preloadPromise;
  };

  // Hover suction particle field directly around the iris
  const ensureHoverCanvas = () => {
    if (hoverCanvas) return;
    hoverCanvas = document.createElement('canvas');
    hoverCanvas.className = 'iris-portal-particles';
    hoverCanvas.width = 280;
    hoverCanvas.height = 280;
    hoverCanvas.setAttribute('aria-hidden', 'true');
    trigger.appendChild(hoverCanvas);
    hoverCtx = hoverCanvas.getContext('2d');
  };

  const spawnParticle = () => {
    const a = Math.random() * Math.PI * 2;
    const dist = 72 + Math.random() * 68;
    const colors = ['#63FF28', '#6CF5FF', '#C6B5FF', '#FF9EDB'];
    particles.push({
      x: 140 + Math.cos(a) * dist,
      y: 140 + Math.sin(a) * dist,
      angle: a,
      dist,
      speed: 0.9 + Math.random() * 1.4,
      size: 1.2 + Math.random() * 2.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0,
    });
  };

  const tickHover = () => {
    if (!hoverCtx || !hoverCanvas) return;
    hoverCtx.clearRect(0, 0, 280, 280);
    if (hovering && particles.length < 34) spawnParticle();

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.dist -= p.speed * 1.65;
      p.angle += 0.025;
      p.x = 140 + Math.cos(p.angle) * p.dist;
      p.y = 140 + Math.sin(p.angle) * p.dist;
      p.alpha = p.dist < 16 ? Math.max(0, p.dist / 16) : Math.min(0.95, p.alpha + 0.06);
      hoverCtx.globalAlpha = p.alpha;
      hoverCtx.fillStyle = p.color;
      hoverCtx.beginPath();
      hoverCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      hoverCtx.fill();
      if (p.dist <= 6) particles.splice(i, 1);
    }
    hoverCtx.globalAlpha = 1;

    if (hovering || particles.length > 0) {
      hoverRaf = window.requestAnimationFrame(tickHover);
    } else {
      hoverRaf = 0;
    }
  };

  trigger.addEventListener('pointerenter', () => {
    if (launching) return;
    hovering = true;
    hero.classList.add('iris-portal-hover');
    void preloadModule();
    if (!prefersReducedMotion) {
      ensureHoverCanvas();
      if (!hoverRaf) hoverRaf = window.requestAnimationFrame(tickHover);
    }
  });

  trigger.addEventListener('pointerleave', () => {
    hovering = false;
    hero.classList.remove('iris-portal-hover');
  });

  // WebGL unsupported graceful fallback modal
  const showWebGLFallback = () => {
    const existing = document.getElementById('iris-webgl-fallback');
    if (existing) return;
    const projects = (window.PIXELHAUS_CONFIG?.projects || []).map(
      (p) => `<li><a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer">${p.title} — ${p.category} ↗</a></li>`
    ).join('');
    const modal = document.createElement('div');
    modal.id = 'iris-webgl-fallback';
    modal.className = 'iris-fallback';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="iris-fallback__card">
        <p class="iris-fallback__eyebrow">Beyond the Iris</p>
        <h2>3D Dream World Unavailable</h2>
        <p>Your browser or device does not have WebGL enabled, so the interactive dream islands cannot render right now. You can still explore every project behind the iris below:</p>
        <ul>${projects}</ul>
        <button type="button" class="btn btn--primary" id="iris-fallback-close">Return to Portfolio</button>
      </div>
    `;
    document.body.appendChild(modal);
    modal.querySelector('#iris-fallback-close')?.addEventListener('click', () => modal.remove());
  };

  // Ethereal radiant flash overlay bridging warp video -> live 3D dream world
  const createFlashOverlay = () => {
    const flash = document.createElement('div');
    flash.className = 'iris-dream-flash';
    flash.setAttribute('aria-hidden', 'true');
    document.body.appendChild(flash);
    return flash;
  };

  // Fallback procedural star warp tunnel (used if video fails to load OR on Wake Up reverse)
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
      const stars = Array.from({ length: 220 }, () => {
        const a = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 5.2;
        const colors = ['#6CF5FF', '#C6B5FF', '#FF9EDB', '#E8F4FF', '#63FF28'];
        return {
          a,
          r: reverse ? 80 + Math.random() * 680 : 4 + Math.random() * 48,
          speed,
          c: colors[Math.floor(Math.random() * colors.length)],
        };
      });

      const dur = reverse ? 1150 : 2800;
      const t0 = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        ctx.fillStyle = reverse ? 'rgba(8, 11, 26, 0.22)' : 'rgba(8, 11, 26, 0.16)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const maxDim = Math.hypot(canvas.width, canvas.height);
        for (let ring = 0; ring < 4; ring++) {
          const phase = ((p * 2.2 + ring * 0.25) % 1);
          const rad = reverse ? (1 - phase) * maxDim * 0.55 : 22 + phase * phase * maxDim * 0.6;
          ctx.strokeStyle = ring % 2 === 0 ? 'rgba(108, 245, 255, 0.45)' : 'rgba(255, 158, 219, 0.45)';
          ctx.lineWidth = 2 + (1 - phase) * 7;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.lineCap = 'round';
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const oldR = s.r;
          s.r = reverse ? Math.max(2, s.r - s.speed * (12 + (1 - p) * 20)) : s.r + s.speed * (8 + ease * 26);
          if (!reverse && s.r > maxDim * 0.65) s.r = 8 + Math.random() * 40;
          s.a += reverse ? -0.015 : 0.018;
          ctx.lineWidth = 2 + (s.speed / 6.7) * 3;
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
      step(t0 + 200);
    });

  // Play the user's custom Night Ride Warp video, with single-decoder ambient blur backdrop on landscape
  const playWarpVideo = (flash) =>
    new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'iris-video-overlay';
      wrap.setAttribute('aria-label', 'Warp transition into Beyond the Iris');

      // Ambient blurred low-res mirror canvas (zero second video decoder lag)
      const ambCanvas = document.createElement('canvas');
      ambCanvas.className = 'iris-video-ambient';
      ambCanvas.width = 96;
      ambCanvas.height = 170;
      const ambCtx = ambCanvas.getContext('2d');

      const video = document.createElement('video');
      video.className = 'iris-video-el';
      video.src = WARP_VIDEO_URL;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.setAttribute('webkit-playsinline', '');
      video.preload = 'auto';
      video.controls = false;
      video.loop = false;

      // Keep minimal controls (Sound toggle + Fit/Fill toggle + Fullscreen toggle + Skip)
      const controls = document.createElement('div');
      controls.className = 'iris-video-controls';
      const muteBtn = document.createElement('button');
      muteBtn.type = 'button';
      muteBtn.className = 'iris-video-btn';
      muteBtn.setAttribute('aria-label', 'Toggle transition audio');
      muteBtn.textContent = 'Sound On';
      const fitBtn = document.createElement('button');
      fitBtn.type = 'button';
      fitBtn.className = 'iris-video-btn';
      fitBtn.setAttribute('aria-label', 'Toggle full frame or fill screen');
      fitBtn.textContent = 'Fit Full';
      const fsBtn = document.createElement('button');
      fsBtn.type = 'button';
      fsBtn.className = 'iris-video-btn';
      fsBtn.setAttribute('aria-label', 'Toggle fullscreen');
      fsBtn.textContent = document.fullscreenElement ? 'Exit FS' : 'Fullscreen';
      const skipBtn = document.createElement('button');
      skipBtn.type = 'button';
      skipBtn.className = 'iris-video-btn iris-video-btn--skip';
      skipBtn.textContent = 'Skip ↗';
      controls.appendChild(muteBtn);
      controls.appendChild(fitBtn);
      controls.appendChild(fsBtn);
      controls.appendChild(skipBtn);

      wrap.appendChild(ambCanvas);
      wrap.appendChild(video);
      wrap.appendChild(controls);
      document.body.appendChild(wrap);

      // Smooth fade-in
      window.requestAnimationFrame(() => wrap.classList.add('is-active'));

      let finished = false;
      let flashStarted = false;
      let mirrorRaf = 0;

      const drawAmbient = () => {
        if (ambCtx && video.readyState >= 2) {
          ambCtx.drawImage(video, 0, 0, ambCanvas.width, ambCanvas.height);
        }
      };
      video.addEventListener('loadeddata', drawAmbient);
      video.addEventListener('canplay', drawAmbient);
      const mirrorInterval = window.setInterval(drawAmbient, 66);

      const mirrorFrame = () => {
        if (finished) return;
        drawAmbient();
        if (!flashStarted && video.duration > 0 && video.duration - video.currentTime <= 0.72) {
          flashStarted = true;
          flash.classList.add('is-peak');
        }
        mirrorRaf = window.requestAnimationFrame(mirrorFrame);
      };

      const cleanup = (ok) => {
        if (finished) return;
        finished = true;
        window.cancelAnimationFrame(mirrorRaf);
        window.clearInterval(mirrorInterval);
        document.removeEventListener('fullscreenchange', onFsChange);
        window.removeEventListener('keydown', onKey);
        window.clearTimeout(safetyTimer);
        if (ok) flash.classList.add('is-peak');
        try {
          video.pause();
          video.removeAttribute('src');
          video.load();
        } catch {}
        wrap.remove();
        resolve(ok);
      };

      const onFsChange = () => {
        fsBtn.textContent = document.fullscreenElement ? 'Exit FS' : 'Fullscreen';
      };
      document.addEventListener('fullscreenchange', onFsChange);
      fsBtn.addEventListener('click', () => {
        if (document.fullscreenElement) {
          void document.exitFullscreen?.().catch(() => {});
        } else {
          const el = document.documentElement;
          const req = el.requestFullscreen || el.webkitRequestFullscreen;
          if (req) void Promise.resolve(req.call(el)).catch(() => {});
        }
      });

      const onKey = (e) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          cleanup(true);
        }
      };
      window.addEventListener('keydown', onKey);

      muteBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        muteBtn.textContent = video.muted ? 'Muted' : 'Sound On';
      });
      fitBtn.addEventListener('click', () => {
        const isFit = wrap.classList.toggle('is-fit');
        fitBtn.textContent = isFit ? 'Fill Screen' : 'Fit Full';
      });
      skipBtn.addEventListener('click', () => cleanup(true));

      video.addEventListener('ended', () => cleanup(true), { once: true });
      video.addEventListener('error', () => cleanup(false), { once: true });

      // Never trap a user forever if video stalls on a slow connection
      const safetyTimer = window.setTimeout(() => cleanup(false), 18000);

      // Try unmuted first (direct user click gesture); fall back to muted autoplay cleanly
      const startPlay = async () => {
        try {
          video.muted = false;
          await video.play();
          muteBtn.textContent = 'Sound On';
        } catch {
          try {
            video.muted = true;
            muteBtn.textContent = 'Muted';
            await video.play();
          } catch {
            cleanup(false);
            return;
          }
        }
        mirrorRaf = window.requestAnimationFrame(mirrorFrame);
      };
      void startPlay();
    });

  const enterDreamWorld = async () => {
    if (launching || activeWorld) return;
    launching = true;
    savedScrollY = window.scrollY;
    hovering = false;
    hero.classList.remove('iris-portal-hover');

    // Enter genuine browser fullscreen synchronously inside click gesture (keeps video + dream world immersive)
    if (!prefersReducedMotion && !document.fullscreenElement) {
      const el = document.documentElement;
      const reqFs = el.requestFullscreen || el.webkitRequestFullscreen;
      if (reqFs) {
        try {
          void Promise.resolve(reqFs.call(el)).catch(() => {});
        } catch {}
      }
    }

    const r = irisPivot.getBoundingClientRect();
    const ox = r.left + r.width * 0.5;
    const oy = r.top + r.height * 0.5;

    // 1. Lazy-load 3D module immediately in parallel with the warp video
    const modPromise = preloadModule();
    let flash = null;

    if (!prefersReducedMotion) {
      // Single crisp blink + zoom pull into the pupil
      if (eyelid) {
        eyelid.classList.add('is-portal-blink');
        await new Promise((res) => window.setTimeout(res, 220));
        eyelid.classList.remove('is-portal-blink');
      }
      document.documentElement.style.setProperty('--iris-ox', `${ox}px`);
      document.documentElement.style.setProperty('--iris-oy', `${oy}px`);
      document.body.classList.add('iris-portal-zooming');

      flash = createFlashOverlay();
      const videoPlayed = await playWarpVideo(flash);
      if (!videoPlayed) {
        await playWarpTunnel(ox, oy, false);
        flash.classList.add('is-peak');
      }
    }

    const mod = await modPromise;
    if (!mod || !mod.isWebGLAvailable()) {
      flash?.remove();
      document.body.classList.remove('iris-portal-zooming');
      launching = false;
      showWebGLFallback();
      return;
    }

    // Mount the Dream World directly underneath the peak radiant flash
    document.body.style.overflow = 'hidden';
    activeWorld = mod.launchDreamWorld({
      config: window.PIXELHAUS_CONFIG,
      reducedMotion: prefersReducedMotion,
      assetBase: './',
      originScreenPos: { x: ox, y: oy },
      onWakeUp: async () => {
        activeWorld = null;
        document.body.classList.remove('iris-portal-zooming');
        document.body.style.overflow = '';
        await playWarpTunnel(ox, oy, true);
        if (document.fullscreenElement) {
          try {
            await (document.exitFullscreen || document.webkitExitFullscreen)?.call(document);
          } catch {}
        }
        window.scrollTo({ top: savedScrollY, behavior: 'auto' });
        launching = false;
      },
    });

    // Flash out smoothly revealing the living 3D Dream World (zero black dip!)
    if (flash) {
      const btiCurtain = document.querySelector('.bti-curtain');
      if (btiCurtain) btiCurtain.classList.add('is-clear');
      await new Promise((res) => window.setTimeout(res, 320));
      flash.classList.add('is-dissolve');
      window.setTimeout(() => flash?.remove(), 1350);
    }
  };

  trigger.addEventListener('click', (e) => {
    e.preventDefault();
    void enterDreamWorld();
  });

  // Expose helper for QA automation without altering portfolio UI
  window.__BEYOND_THE_IRIS_TRIGGER__ = enterDreamWorld;
})();
