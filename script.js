(() => {
  const projectsSection = document.getElementById("websites-built");
  let autoScrollScheduled = false;

  const scheduleAutoScrollToProjects = () => {
    if (autoScrollScheduled || !projectsSection || window.location.hash) return;
    autoScrollScheduled = true;

    let cancelled = false;
    let animationFrameId = null;

    const cancelAutoScroll = () => {
      cancelled = true;
      window.clearTimeout(timerId);
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      cleanupListeners();
    };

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

    const cleanupListeners = () => {
      window.removeEventListener("wheel", cancelAutoScroll);
      window.removeEventListener("touchmove", cancelAutoScroll);
      window.removeEventListener("pointerdown", cancelAutoScroll);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onManualScroll);
    };

    window.addEventListener("wheel", cancelAutoScroll, { passive: true });
    window.addEventListener("touchmove", cancelAutoScroll, { passive: true });
    window.addEventListener("pointerdown", cancelAutoScroll, { passive: true });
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

      // Remove scrollY listener once our programmatic scroll starts,
      // while keeping wheel/touchmove/pointerdown/keydown so user can interrupt anytime.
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

  const revealPage = () => {
    requestAnimationFrame(() => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
      scheduleAutoScrollToProjects();
    });
  };

  const catImage = document.querySelector(".cat-frame__image");

  if (!catImage || catImage.complete) {
    revealPage();
  } else {
    let revealed = false;
    const finish = () => {
      if (revealed) return;
      revealed = true;
      revealPage();
    };

    catImage.addEventListener("load", finish, { once: true });
    catImage.addEventListener("error", finish, { once: true });
    window.setTimeout(finish, 900);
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
