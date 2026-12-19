(() => {
  const heroSection = document.getElementById("hero");
  const projectsSection = document.getElementById("websites-built");
  let autoScrollScheduled = false;
  let cancelAutoScrollGlobal = null;

  const scheduleAutoScrollToProjects = () => {
    if (autoScrollScheduled || !projectsSection || window.location.hash) return;
    autoScrollScheduled = true;

    let cancelled = false;
    let animationFrameId = null;
    let pointerTravel = 0;
    let lastMouseX = null;
    let lastMouseY = null;

    const cancelAutoScroll = () => {
      if (cancelled) return;
      cancelled = true;
      window.clearTimeout(timerId);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      cleanupListeners();
    };

    cancelAutoScrollGlobal = cancelAutoScroll;

    const onKeyDown = (event) => {
      if (
        event.key === "ArrowDown" ||
        event.key === "ArrowUp" ||
        event.key === "PageDown" ||
        event.key === "PageUp" ||
        event.key === "Home" ||
        event.key === "End" ||
        event.key === " "
      ) {
        cancelAutoScroll();
      }
    };

    const onManualScroll = () => {
      if (window.scrollY > 40) {
        cancelAutoScroll();
      }
    };

    // If visitor actively moves cursor to rotate the 3D eye & icons, pause auto-scroll
    const onActiveCursorPlay = (event) => {
      if (lastMouseX !== null && lastMouseY !== null) {
        pointerTravel += Math.hypot(
          event.clientX - lastMouseX,
          event.clientY - lastMouseY
        );
        if (pointerTravel > 120) {
          cancelAutoScroll();
        }
      }
      lastMouseX = event.clientX;
      lastMouseY = event.clientY;
    };

    const cleanupListeners = () => {
      window.removeEventListener("wheel", cancelAutoScroll);
      window.removeEventListener("touchmove", cancelAutoScroll);
      window.removeEventListener("pointerdown", cancelAutoScroll);
      window.removeEventListener("mousemove", onActiveCursorPlay);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onManualScroll);
    };

    window.addEventListener("wheel", cancelAutoScroll, { passive: true });
    window.addEventListener("touchmove", cancelAutoScroll, { passive: true });
    window.addEventListener("pointerdown", cancelAutoScroll, { passive: true });
    window.addEventListener("mousemove", onActiveCursorPlay, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onManualScroll, { passive: true });

    const smoothScrollTo = (targetY, durationMs) => {
      const startY = window.scrollY;
      const distance = targetY - startY;
      if (Math.abs(distance) < 2) {
        cleanupListeners();
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        window.scrollTo(0, targetY);
        cleanupListeners();
        return;
      }

      const startTime = performance.now();
      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      window.removeEventListener("scroll", onManualScroll);

      const step = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          animationFrameId = null;
          cleanupListeners();
        }
      };

      animationFrameId = requestAnimationFrame(step);
    };

    const timerId = window.setTimeout(() => {
      if (cancelled || window.scrollY > 40) {
        cancelAutoScroll();
        return;
      }

      const targetY =
        projectsSection.getBoundingClientRect().top + window.scrollY;
      smoothScrollTo(targetY, 1000);
    }, 2000);
  };

  // =========================================================================
  // 3D Interactive Eye Rotation & Multi-Depth Parallax Background Icons
  // =========================================================================
  const initInteractive3DHero = () => {
    if (!heroSection) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wallLayer = heroSection.querySelector("[data-parallax-wall]");
    const portraitRig = document.getElementById("ph-portrait-rig");
    const irisPivot = document.getElementById("ph-iris-pivot");
    const irisBall = document.getElementById("ph-iris-ball");
    const eyeReflections = document.getElementById("ph-eye-reflections");
    const eyeGlint = document.getElementById("ph-eye-glint");
    const eyeBrackets = document.getElementById("ph-eye-brackets");
    const brandStack = document.getElementById("ph-brand-stack");
    const floatNodes = Array.from(
      heroSection.querySelectorAll(".ph-float-icon, .ph-street-deco")
    ).map((el, idx) => ({
      el,
      depth: parseFloat(el.dataset.depth || "1"),
      baseRot: parseFloat(el.dataset.baseRot || "0"),
      phase: idx * 0.92,
    }));

    // Normalized scene pointer (-1..1) and spherical eye gaze (-1..1)
    let targetNx = 0;
    let targetNy = 0;
    let targetGazeX = -0.08;
    let targetGazeY = 0;
    let curNx = 0;
    let curNy = 0;
    let curGazeX = -0.08;
    let curGazeY = 0;
    let hasPointer = false;
    let lastPointerAt = 0;

    const updateTargetFromPoint = (clientX, clientY) => {
      hasPointer = true;
      lastPointerAt = performance.now();

      const vw = Math.max(window.innerWidth, 1);
      const vh = Math.max(window.innerHeight, 1);

      targetNx = Math.max(-1, Math.min(1, (clientX / vw - 0.5) * 2));
      targetNy = Math.max(-1, Math.min(1, (clientY / vh - 0.5) * 2));

      if (irisPivot) {
        const rect = irisPivot.getBoundingClientRect();
        const eyeCx = rect.left + rect.width * 0.5;
        const eyeCy = rect.top + rect.height * 0.5;
        const dx = clientX - eyeCx;
        const dy = clientY - eyeCy;

        // Smooth spherical gaze mapping with generous natural reach toward left wordmark
        const normX = Math.tanh(dx / (vw * 0.36));
        const normY = Math.tanh(dy / (vh * 0.34));
        const mag = Math.hypot(normX, normY);
        const clamp = mag > 1 ? 1 / mag : 1;
        targetGazeX = normX * clamp;
        targetGazeY = normY * clamp;
      } else {
        targetGazeX = targetNx;
        targetGazeY = targetNy;
      }
    };

    window.addEventListener(
      "pointermove",
      (event) => {
        updateTargetFromPoint(event.clientX, event.clientY);
      },
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      (event) => {
        if (event.touches && event.touches.length > 0) {
          const t = event.touches[0];
          updateTargetFromPoint(t.clientX, t.clientY);
        }
      },
      { passive: true }
    );

    const animate = (now) => {
      // Gentle living idle gaze & drift before pointer enters or after 4s idle
      const idle = !hasPointer || now - lastPointerAt > 4200;
      const t = now * 0.001;

      if (idle) {
        targetGazeX = Math.sin(t * 0.85) * 0.52 - 0.14;
        targetGazeY = Math.cos(t * 0.62) * 0.28;
        targetNx = Math.sin(t * 0.55) * 0.35;
        targetNy = Math.cos(t * 0.45) * 0.22;
      }

      // Smooth spring-like interpolation (fast enough to feel locked to cursor)
      curNx += (targetNx - curNx) * 0.095;
      curNy += (targetNy - curNy) * 0.095;
      curGazeX += (targetGazeX - curGazeX) * 0.14;
      curGazeY += (targetGazeY - curGazeY) * 0.14;

      // 1. Rotate the 3D eyeball inside its anatomical eyelid socket
      if (irisPivot && irisBall) {
        // Slightly more negative-X reach so he can gaze deeply across the left typography
        const shiftX = curGazeX < 0 ? curGazeX * 34 : curGazeX * 22;
        const shiftY = curGazeY * 22;
        const rotY = curGazeX * 26;
        const rotX = -curGazeY * 22;

        irisPivot.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(
          2
        )}%), calc(-50% + ${shiftY.toFixed(2)}%), 0)`;
        irisBall.style.transform = `rotateY(${rotY.toFixed(
          2
        )}deg) rotateX(${rotX.toFixed(2)}deg) scale(1.03)`;
      }

      // 2. Counter-shift corneal icon reflections & dynamic catchlight inside the eye
      if (eyeReflections) {
        eyeReflections.style.transform = `translate3d(${(-curGazeX * 12).toFixed(
          2
        )}%, ${(-curGazeY * 10).toFixed(2)}%, 0)`;
      }
      if (eyeGlint) {
        eyeGlint.style.transform = `translate3d(${(curGazeX * 8).toFixed(
          2
        )}%, ${(curGazeY * 7).toFixed(2)}%, 0)`;
      }

      // 3. Subtle 3D head tilt on the portrait rig & viewfinder focus brackets
      if (portraitRig) {
        portraitRig.style.transform = `translate3d(${(curNx * 14).toFixed(
          2
        )}px, ${(curNy * 9).toFixed(2)}px, 0) rotateY(${(curNx * 3.8).toFixed(
          2
        )}deg) rotateX(${(-curNy * 2.4).toFixed(2)}deg)`;
      }

      if (eyeBrackets) {
        eyeBrackets.style.transform = `translate3d(${(curNx * 14).toFixed(
          2
        )}px, ${(curNy * 10).toFixed(2)}px, 28px)`;
      }

      // 4. Deep brick wall inverse parallax
      if (wallLayer) {
        wallLayer.style.transform = `translate3d(${(-curNx * 18).toFixed(
          2
        )}px, ${(-curNy * 12).toFixed(2)}px, 0) scale(1.06)`;
      }

      // 5. Left graffiti brand stack gentle forward 3D float
      if (brandStack) {
        brandStack.style.transform = `translate3d(${(curNx * 10).toFixed(
          2
        )}px, ${(curNy * 7).toFixed(2)}px, 0) rotateY(${(curNx * 3.2).toFixed(
          2
        )}deg) rotateX(${(-curNy * 2.2).toFixed(2)}deg)`;
      }

      // 6. Multi-depth floating 3D background icons (Kick, Ps, Ae, React, Figma, Discord, YouTube, Code, GitHub)
      for (let i = 0; i < floatNodes.length; i++) {
        const item = floatNodes[i];
        const bobY = Math.sin(t * 1.45 + item.phase) * 7;
        const bobX = Math.cos(t * 1.05 + item.phase) * 4;
        const moveX = -curNx * 34 * item.depth + bobX;
        const moveY = -curNy * 24 * item.depth + bobY;
        const tiltY = curNx * 18 * item.depth;
        const tiltX = -curNy * 15 * item.depth;
        const twist = item.baseRot + curNx * 6 * item.depth;

        item.el.style.transform = `translate3d(${moveX.toFixed(
          2
        )}px, ${moveY.toFixed(2)}px, 0) rotateY(${tiltY.toFixed(
          2
        )}deg) rotateX(${tiltX.toFixed(2)}deg) rotateZ(${twist.toFixed(2)}deg)`;
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  };

  // Reveal hero cleanly once portrait & wall are ready
  const revealPage = () => {
    requestAnimationFrame(() => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
      initInteractive3DHero();
      scheduleAutoScrollToProjects();
    });
  };

  const heroImage = document.querySelector(".ph-boy-img");
  if (!heroImage || heroImage.complete) {
    revealPage();
  } else {
    let revealed = false;
    const finish = () => {
      if (revealed) return;
      revealed = true;
      revealPage();
    };

    heroImage.addEventListener("load", finish, { once: true });
    heroImage.addEventListener("error", finish, { once: true });
    window.setTimeout(finish, 900);
  }

  // Smooth jump from hero CTA cancels any pending auto-scroll
  const heroCta = document.querySelector(".ph-cta-btn");
  if (heroCta && projectsSection) {
    heroCta.addEventListener("click", (event) => {
      event.preventDefault();
      if (cancelAutoScrollGlobal) cancelAutoScrollGlobal();
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // Contact Dakshit wire & hypertext interaction
  const contactSection = document.querySelector(".contact-section");
  const hypertextBtn = document.querySelector(".contact-hypertext");
  const wireHit = document.querySelector(".wire-hit");
  const linksPanel = document.getElementById("contact-links-panel");

  if (!contactSection || !linksPanel) return;

  let isOpen = false;

  const setContactOpen = (nextState) => {
    isOpen = nextState;
    contactSection.classList.toggle("is-open", isOpen);

    if (hypertextBtn) {
      hypertextBtn.setAttribute("aria-expanded", String(isOpen));
    }
    if (wireHit) {
      wireHit.setAttribute("aria-expanded", String(isOpen));
    }

    if (isOpen) {
      linksPanel.hidden = false;
      requestAnimationFrame(() => {
        linksPanel.classList.add("is-visible");
        linksPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } else {
      linksPanel.classList.remove("is-visible");
      window.setTimeout(() => {
        if (!isOpen) {
          linksPanel.hidden = true;
        }
      }, 300);
    }
  };

  const toggleContact = () => setContactOpen(!isOpen);

  if (hypertextBtn) {
    hypertextBtn.addEventListener("click", toggleContact);
  }

  if (wireHit) {
    wireHit.addEventListener("click", toggleContact);
    wireHit.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleContact();
      }
    });
  }
})();
