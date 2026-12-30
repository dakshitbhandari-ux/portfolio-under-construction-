(() => {
  const CFG = window.PIXELHAUS_CONFIG;
  if (!CFG) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-anim');
  }

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  // Safely render inline `code` spans inside case study prose (zero raw backticks).
  const formatRichText = (str) =>
    escapeHtml(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

  // -------------------------------------------------------------------------
  // Toast & Clipboard Utility
  // -------------------------------------------------------------------------
  const toastEl = document.getElementById('toast');
  const liveEl = document.getElementById('clipboard-live');
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (liveEl) liveEl.textContent = message;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  };

  const copyText = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  };

  // -------------------------------------------------------------------------
  // Dynamic Config Hydration (Availability, Year, Projects, Services, etc.)
  // -------------------------------------------------------------------------
  const yearEl = document.getElementById('copyright-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const availEl = document.getElementById('hero-availability');
  const availText = document.getElementById('hero-availability-text');
  if (CFG.availability && CFG.availability.show && availEl && availText) {
    availText.textContent = CFG.availability.status;
    availEl.hidden = false;
  }

  // Inline SVG icon map for services & verified tech stack
  const SERVICE_ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    broadcast: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="2.2" fill="currentColor"/><path d="M8.4 15.6a5 5 0 0 1 0-7.2M15.6 8.4a5 5 0 0 1 0 7.2M5.5 18.5a9 9 0 0 1 0-13M18.5 5.5a9 9 0 0 1 0 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none"><path d="M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v5M8.5 19h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none"><path d="M14.7 6.3a4.5 4.5 0 0 0-5.8 5.8L4 17l3 3 4.9-4.9a4.5 4.5 0 0 0 5.8-5.8l-2.6 2.6-2.8-2.8 2.4-2.8z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };

  const TECH_ICONS = {
    html5: '<svg viewBox="0 0 32 32" fill="none"><path d="M5 4h22l-2 22-9 3-9-3L5 4z" fill="#E34F26" fill-opacity="0.18" stroke="#E34F26" stroke-width="1.8"/><path d="M10 10h12l-.5 4H14l.3 3h6.9l-.8 7-4.4 1.3-4.4-1.3-.3-3h3l.2 1.2 1.5.4 1.5-.4.2-2.2H11l-.8-10z" fill="#FF724D"/></svg>',
    css3: '<svg viewBox="0 0 32 32" fill="none"><path d="M5 4h22l-2 22-9 3-9-3L5 4z" fill="#264DE4" fill-opacity="0.18" stroke="#3B82F6" stroke-width="1.8"/><path d="M10 10h12l-.8 4H15l.2 2.5h5.6l-.8 7.5-4 1.3-4-1.3-.3-2.8h2.9l.2 1.1 1.2.4 1.2-.4.3-2.5h-6l-.3-3h6.6l.2-1.5H10.5L10 10z" fill="#60A5FA"/></svg>',
    javascript: '<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="24" height="24" rx="5" fill="#F7DF1E" fill-opacity="0.16" stroke="#F7DF1E" stroke-width="1.8"/><text x="16" y="21.5" text-anchor="middle" fill="#F7DF1E" font-family="Inter, sans-serif" font-weight="800" font-size="13">JS</text></svg>',
    react: '<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="2.2" fill="#61DAFB"/><ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" stroke-width="1.6"/><ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" stroke-width="1.6" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" stroke-width="1.6" transform="rotate(120 16 16)"/></svg>',
    typescript: '<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="4" width="24" height="24" rx="5" fill="#3178C6" fill-opacity="0.18" stroke="#3B82F6" stroke-width="1.8"/><text x="16" y="21.5" text-anchor="middle" fill="#70B0FF" font-family="Inter, sans-serif" font-weight="800" font-size="13">TS</text></svg>',
    tailwind: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 9c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1 .3 1.8 1 2.6 1.8 1.3 1.3 2.8 2.8 6.1 2.8 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1-.3-1.8-1-2.6-1.8C20.8 10.5 19.3 9 16 9zM9.1 17.3c-3.7 0-6 1.8-6.9 5.5 1.4-1.8 3-2.5 4.8-2 1 .3 1.8 1 2.6 1.8 1.3 1.3 2.8 2.8 6.1 2.8 3.7 0 6-1.8 6.9-5.5-1.4 1.8-3 2.5-4.8 2-1-.3-1.8-1-2.6-1.8-1.3-1.3-2.8-2.8-6.1-2.8z" fill="#38BDF8"/></svg>',
    vite: '<svg viewBox="0 0 32 32" fill="none"><path d="M27 7L16.5 26a.8.8 0 0 1-1.4 0L5 7a.8.8 0 0 1 .8-1.2l10.2 1.8 10.2-1.8A.8.8 0 0 1 27 7z" fill="#A855F7" fill-opacity="0.2" stroke="#63FF28" stroke-width="1.6"/><path d="M19.5 4.5l-6.2 1.3-.9 8.7 3.1-.7-.9 5.7 5.2-9-3.2.8 2.9-6.8z" fill="#FACC15"/></svg>',
    github: '<svg viewBox="0 0 32 32" fill="none"><path d="M16 4a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 16 4z" fill="#F5F7F5"/></svg>',
  };

  // Render Selected Work cards
  const workGrid = document.getElementById('work-grid');
  if (workGrid) {
    workGrid.innerHTML = CFG.projects
      .map((p) => {
        const cls = `work-card reveal${p.featured ? ' work-card--featured' : ''} work-card--${p.id}`;
        const tagsHtml = p.tags.map((t) => `<li>${escapeHtml(t)}</li>`).join('');
        return `
          <article class="${cls}" style="--proj-accent:${p.accent};--proj-text:${p.accentText || p.accent};--proj-soft:${p.accentSoft}">
            <a
              href="${escapeHtml(p.liveUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="work-card__media-link"
              aria-label="Open ${escapeHtml(p.title)} live demo in a new tab"
            >
              <picture>
                <source
                  type="image/webp"
                  srcset="${escapeHtml(p.desktopWebpSmall)} 800w, ${escapeHtml(p.desktopWebp)} 1440w"
                  sizes="${p.featured ? '(max-width: 859px) 100vw, 56vw' : '(max-width: 859px) 100vw, 48vw'}"
                >
                <img
                  src="${escapeHtml(p.desktopFallback)}"
                  alt="${escapeHtml(p.desktopAlt)}"
                  width="1440"
                  height="900"
                  loading="lazy"
                  decoding="async"
                  class="work-card__img"
                >
              </picture>
              <span class="concept-badge work-card__badge">${escapeHtml(p.badge)}</span>
              <span class="work-card__hover-cue" aria-hidden="true">Open Demo ↗</span>
            </a>

            <div class="work-card__body">
              <div class="work-card__meta">
                <span class="work-card__num">${escapeHtml(p.index)}</span>
                <span aria-hidden="true">/</span>
                <span>${escapeHtml(p.category)}</span>
              </div>

              <h3 class="work-card__title">${escapeHtml(p.title)}</h3>
              <p class="work-card__desc">${escapeHtml(p.description)}</p>

              <ul class="work-card__tags" aria-label="Technologies used">${tagsHtml}</ul>

              <div class="work-card__actions">
                <a
                  href="${escapeHtml(p.liveUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn--sm work-card__demo-btn"
                >
                  <span>Live Demo</span>
                  <svg class="icon-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </a>
                <button
                  type="button"
                  class="btn btn--sm btn--secondary"
                  data-open-case="${escapeHtml(p.id)}"
                >
                  <span>View Case Study</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Render Services (expandable accessible rows)
  const servicesList = document.getElementById('services-list');
  if (servicesList) {
    servicesList.innerHTML = CFG.services
      .map(
        (s, idx) => `
        <article class="service-row reveal${idx === 0 ? ' is-open' : ''}">
          <button
            type="button"
            class="service-row__trigger"
            aria-expanded="${idx === 0 ? 'true' : 'false'}"
            aria-controls="srv-panel-${s.id}"
          >
            <div class="service-row__left">
              <span class="service-row__num">${escapeHtml(s.num)}</span>
              <span class="service-row__icon" aria-hidden="true">${SERVICE_ICONS[s.icon] || ''}</span>
            </div>
            <div class="service-row__main">
              <h3 class="service-row__title">${escapeHtml(s.title)}</h3>
              <p class="service-row__short">${escapeHtml(s.short)}</p>
            </div>
            <span class="service-row__plus" aria-hidden="true">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none">
                <path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
            </span>
          </button>
          <div class="service-row__panel" id="srv-panel-${s.id}">
            <div class="service-row__panel-inner">
              <div class="service-row__content">
                <p class="service-row__details">${escapeHtml(s.details)}</p>
                <a href="#contact" class="service-row__cta" data-enquiry-prefill="${escapeHtml(s.enquiryTopic)}">
                  <span>Enquire Now</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    servicesList.querySelectorAll('.service-row__trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.service-row');
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
        row?.classList.toggle('is-open', !expanded);
      });
    });
  }

  // Render Process steps
  const processStepsEl = document.getElementById('process-steps');
  if (processStepsEl) {
    processStepsEl.innerHTML = CFG.process
      .map(
        (step, i) => `
        <li class="process-step reveal${i === 0 ? ' is-lit' : ''}">
          <span class="process-step__dot" aria-hidden="true">${escapeHtml(step.num)}</span>
          <div class="process-step__card">
            <h3 class="process-step__title">${escapeHtml(step.title)}</h3>
            <p class="process-step__desc">${escapeHtml(step.description)}</p>
          </div>
        </li>
      `
      )
      .join('');
  }

  // Render Verified Tech Stack (zero fake ratings)
  const stackGrid = document.getElementById('stack-grid');
  if (stackGrid) {
    stackGrid.innerHTML = CFG.techStack
      .map(
        (t) => `
        <li class="stack-item">
          <span class="stack-item__icon" aria-hidden="true">${TECH_ICONS[t.id] || ''}</span>
          <span class="stack-item__name">${escapeHtml(t.name)}</span>
          <span class="stack-item__role">${escapeHtml(t.role)}</span>
        </li>
      `
      )
      .join('');
  }

  // Render FAQ Accordion
  const faqList = document.getElementById('faq-list');
  if (faqList) {
    faqList.innerHTML = CFG.faqs
      .map(
        (item, idx) => `
        <div class="faq-item reveal${idx === 0 ? ' is-open' : ''}">
          <button
            type="button"
            class="faq-item__trigger"
            aria-expanded="${idx === 0 ? 'true' : 'false'}"
            aria-controls="faq-panel-${idx}"
            id="faq-btn-${idx}"
          >
            <span class="faq-item__q">${escapeHtml(item.q)}</span>
            <svg class="faq-item__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            </svg>
          </button>
          <div class="faq-item__panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}">
            <div class="faq-item__panel-inner">
              <p class="faq-item__a">${escapeHtml(item.a)}</p>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    faqList.querySelectorAll('.faq-item__trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const nextOpen = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(nextOpen));
        item?.classList.toggle('is-open', nextOpen);
      });
    });
  }

  // -------------------------------------------------------------------------
  // Case Study Modal (Accessible focus trap + Escape close + Prev/Next)
  // -------------------------------------------------------------------------
  const modalEl = document.getElementById('case-study-modal');
  const modalDialog = document.getElementById('cs-modal-dialog');
  const modalBody = document.getElementById('cs-modal-body');
  const modalIdx = document.getElementById('cs-index');
  const modalCat = document.getElementById('cs-category');
  let lastTriggerEl = null;

  const getFocusable = (root) =>
    Array.from(
      root.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

  const renderCaseStudy = (projectId) => {
    const idx = CFG.projects.findIndex((p) => p.id === projectId);
    const p = CFG.projects[idx >= 0 ? idx : 0];
    if (!p || !modalBody || !modalIdx || !modalCat) return;

    const prev = CFG.projects[(idx - 1 + CFG.projects.length) % CFG.projects.length];
    const next = CFG.projects[(idx + 1) % CFG.projects.length];
    const cs = p.caseStudy;

    modalIdx.textContent = p.index;
    modalCat.textContent = p.category;

    modalBody.innerHTML = `
      <header class="cs-header">
        <h2 id="cs-modal-title">${escapeHtml(p.title)} &mdash; ${escapeHtml(p.subtitle)}</h2>
        <p>${escapeHtml(cs.overview)}</p>
      </header>

      <div class="cs-disclosure">
        <strong>Concept Project Disclosure:</strong> ${escapeHtml(cs.disclosure)}
      </div>

      <div class="cs-shots">
        <figure class="cs-shot">
          <picture>
            <source type="image/webp" srcset="${escapeHtml(p.desktopWebp)}">
            <img src="${escapeHtml(p.desktopFallback)}" alt="${escapeHtml(p.desktopAlt)}" width="1440" height="900">
          </picture>
          <figcaption>Desktop Interface Preview (1440&times;900 capture)</figcaption>
        </figure>
        <figure class="cs-shot cs-shot--mobile">
          <img src="${escapeHtml(p.mobileWebp)}" alt="${escapeHtml(p.mobileAlt)}" width="420" height="909">
          <figcaption>Mobile Preview (390&times;844)</figcaption>
        </figure>
      </div>

      <div class="cs-meta-grid">
        <div class="cs-block">
          <h3>My Role</h3>
          <p>${escapeHtml(cs.role)}</p>
        </div>
        <div class="cs-block">
          <h3>Target Audience</h3>
          <p>${escapeHtml(cs.audience)}</p>
        </div>
      </div>

      <div class="cs-meta-grid">
        <div class="cs-block">
          <h3>Design Objectives</h3>
          <ul>${cs.objectives.map((o) => `<li>${formatRichText(o)}</li>`).join('')}</ul>
        </div>
        <div class="cs-block">
          <h3>Key Features</h3>
          <ul>${cs.features.map((f) => `<li>${formatRichText(f)}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="cs-meta-grid">
        <div class="cs-block">
          <h3>Design Decisions</h3>
          <ul>${cs.designDecisions.map((d) => `<li>${formatRichText(d)}</li>`).join('')}</ul>
        </div>
        <div class="cs-block">
          <h3>Technology Stack</h3>
          <ul class="work-card__tags" style="padding-left:0;list-style:none;">
            ${cs.stack.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="cs-block">
        <h3>Verified Technical Challenges &amp; Solutions</h3>
        <div class="cs-challenges">
          ${cs.challenges
            .map(
              (c) => `
            <div class="cs-challenge">
              <h4>${formatRichText(c.title)}</h4>
              <p>${formatRichText(c.solution)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="cs-meta-grid">
        <div class="cs-block">
          <h3>Simulated Demo Functionality</h3>
          <ul>${cs.simulationNote.simulated.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </div>
        <div class="cs-block">
          <h3>Production-Ready Foundations</h3>
          <ul>${cs.simulationNote.ready.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="cs-footer-actions">
        <div class="cs-footer-primary">
          <a href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
            <span>Open Live Demo</span>
            <svg class="icon-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </a>
          <button type="button" class="btn btn--secondary" data-similar-project="${escapeHtml(p.title)}">
            <span>Start a Similar Project</span>
          </button>
        </div>

        <div class="cs-footer-pager">
          <button type="button" class="btn btn--ghost btn--sm" data-switch-case="${escapeHtml(prev.id)}">&larr; ${escapeHtml(prev.title)}</button>
          <button type="button" class="btn btn--ghost btn--sm" data-switch-case="${escapeHtml(next.id)}">${escapeHtml(next.title)} &rarr;</button>
        </div>
      </div>
    `;
    modalBody.scrollTop = 0;

    modalBody.querySelectorAll('[data-switch-case]').forEach((btn) => {
      btn.addEventListener('click', () => renderCaseStudy(btn.dataset.switchCase));
    });
    modalBody.querySelectorAll('[data-similar-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.dataset.similarProject;
        closeModal();
        prefillEnquiry(
          title.toLowerCase().includes('kairo')
            ? 'Creator & Streamer Platform'
            : 'Leaderboard Development',
          `Interested in a custom project inspired by ${title}.`
        );
        document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    });
  };

  const openModal = (projectId, triggerEl) => {
    if (!modalEl || !modalDialog) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderCaseStudy(projectId);
    modalEl.hidden = false;
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => modalDialog.focus());
  };

  const closeModal = () => {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  };

  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-case]');
    if (openBtn) {
      openModal(openBtn.dataset.openCase, openBtn);
      return;
    }
    if (e.target.closest('[data-close-modal]')) {
      closeModal();
    }
  });

  // -------------------------------------------------------------------------
  // Sticky Nav, Scroll Progress, Process Line, Active Section Observer
  // -------------------------------------------------------------------------
  const siteNav = document.getElementById('site-nav');
  const progressBar = document.getElementById('scroll-progress');
  const processTimeline = document.getElementById('process-timeline');
  const processFill = document.getElementById('process-fill');
  const processSteps = Array.from(document.querySelectorAll('.process-step'));

  let scrollTicking = false;
  const updateScrollUI = () => {
    scrollTicking = false;
    const y = window.scrollY;
    if (siteNav) {
      siteNav.classList.toggle('is-scrolled', y > 28);
    }

    if (progressBar) {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (processTimeline && processFill && !prefersReducedMotion) {
      const rect = processTimeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / Math.max(rect.height + start - end, 1);
      const p = Math.min(1, Math.max(0.12, raw));
      const horizontal = window.innerWidth >= 960;
      processFill.style.transform = horizontal ? `scaleX(${p.toFixed(3)})` : `scaleY(${p.toFixed(3)})`;
      processSteps.forEach((step, idx) => {
        const threshold = (idx + 0.15) / processSteps.length;
        step.classList.toggle('is-lit', p >= threshold || idx === 0);
      });
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );
  updateScrollUI();

  // Active nav indicator
  const navLinks = Array.from(document.querySelectorAll('[data-nav]'));
  const observedSections = ['hero', 'work', 'about', 'services', 'faq', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const targetKey = id === 'faq' ? 'services' : id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.nav === targetKey || link.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  // Reveal-on-scroll observer
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.06 }
    );
    revealEls.forEach((el) => revObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // -------------------------------------------------------------------------
  // Accessible Mobile Navigation Drawer
  // -------------------------------------------------------------------------
  const burgerBtn = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenuBtns = document.querySelectorAll('[data-close-menu]');

  const setMenuOpen = (open) => {
    if (!mobileMenu || !burgerBtn) return;
    mobileMenu.hidden = !open;
    mobileMenu.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
    burgerBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.classList.toggle('menu-open', open);
    if (open) {
      mobileMenu.querySelector('.mobile-menu__close')?.focus();
    } else {
      burgerBtn.focus();
    }
  };

  burgerBtn?.addEventListener('click', () => {
    const isOpen = burgerBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isOpen);
  });

  closeMenuBtns.forEach((el) => {
    el.addEventListener('click', () => setMenuOpen(false));
  });

  mobileMenu?.querySelectorAll('.mobile-menu__link').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Global keyboard handler (Escape closes modal / drawer, Tab focus trap inside modal)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalEl && !modalEl.hidden) closeModal();
      else if (mobileMenu && !mobileMenu.hidden) setMenuOpen(false);
    }
    if (e.key === 'Tab' && modalEl && !modalEl.hidden && modalDialog) {
      const focusables = getFocusable(modalDialog);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // -------------------------------------------------------------------------
  // Hero Eye Tracking & Restrained Parallax (NO auto-scroll!)
  // Desktop fine pointers only — avoids distortion & battery hit on mobile.
  // -------------------------------------------------------------------------
  const heroSection = document.getElementById('hero');
  if (heroSection && !prefersReducedMotion && isFinePointer) {
    const wallLayer = heroSection.querySelector('[data-parallax-wall]');
    const portraitRig = document.getElementById('ph-portrait-rig');
    const irisPivot = document.getElementById('ph-iris-pivot');
    const irisBall = document.getElementById('ph-iris-ball');
    const eyeReflections = document.getElementById('ph-eye-reflections');
    const eyeGlint = document.getElementById('ph-eye-glint');
    const eyeBrackets = document.getElementById('ph-eye-brackets');
    const floatNodes = Array.from(heroSection.querySelectorAll('.ph-float-icon, .ph-street-deco')).map(
      (el, i) => ({
        el,
        depth: parseFloat(el.dataset.depth || '1'),
        baseRot: parseFloat(el.dataset.baseRot || '0'),
        phase: i * 1.1,
      })
    );

    let targetNx = 0;
    let targetNy = 0;
    let targetGx = -0.06;
    let targetGy = 0;
    let curNx = 0;
    let curNy = 0;
    let curGx = -0.06;
    let curGy = 0;
    let lastMoveAt = 0;
    let heroVisible = true;
    let saccX = 0;
    let saccY = 0;
    let nextSaccadeAt = 0;
    let proxSmooth = 0;
    let proxTarget = 0;

    if ('IntersectionObserver' in window) {
      const hObs = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0 }
      );
      hObs.observe(heroSection);
    }

    window.addEventListener(
      'pointermove',
      (e) => {
        if (!heroVisible) return;
        lastMoveAt = performance.now();
        const vw = Math.max(window.innerWidth, 1);
        const vh = Math.max(window.innerHeight, 1);
        targetNx = Math.max(-1, Math.min(1, (e.clientX / vw - 0.5) * 2));
        targetNy = Math.max(-1, Math.min(1, (e.clientY / vh - 0.5) * 2));

        if (irisPivot) {
          const r = irisPivot.getBoundingClientRect();
          const cx = r.left + r.width * 0.5;
          const cy = r.top + r.height * 0.5;
          const gx = Math.tanh((e.clientX - cx) / (vw * 0.36));
          const gy = Math.tanh((e.clientY - cy) / (vh * 0.34));
          const mag = Math.hypot(gx, gy);
          const clamp = mag > 1 ? 1 / mag : 1;
          targetGx = gx * clamp;
          targetGy = gy * clamp;
          const distPx = Math.hypot(e.clientX - cx, e.clientY - cy);
          proxTarget = Math.max(0, Math.min(1, 1 - distPx / Math.max(260, vw * 0.28)));
        }
      },
      { passive: true }
    );

    const tickHero = (now) => {
      if (heroVisible) {
        const t = now * 0.001;
        const idle = !lastMoveAt || now - lastMoveAt > 4500;
        if (idle) {
          targetGx = Math.sin(t * 0.72) * 0.42 - 0.12;
          targetGy = Math.cos(t * 0.5) * 0.18;
          targetNx = Math.sin(t * 0.45) * 0.24;
          targetNy = Math.cos(t * 0.38) * 0.14;
        }

        if (window.__IRIS_EYE_OVERRIDE__) {
          targetGx = window.__IRIS_EYE_OVERRIDE__.gx;
          targetGy = window.__IRIS_EYE_OVERRIDE__.gy;
          saccX = 0; saccY = 0;
          curGx += (targetGx - curGx) * 0.28;
          curGy += (targetGy - curGy) * 0.28;
        } else {
          // Realistic subtle micro-saccades (tiny natural jumps every 0.9–2.6s)
          if (now >= nextSaccadeAt) {
            nextSaccadeAt = now + 900 + Math.random() * 1700;
            saccX = (Math.random() - 0.5) * 0.045;
            saccY = (Math.random() - 0.5) * 0.032;
          }
          curNx += (targetNx - curNx) * 0.085;
          curNy += (targetNy - curNy) * 0.085;
          curGx += (targetGx + saccX - curGx) * 0.11;
          curGy += (targetGy + saccY - curGy) * 0.11;
          proxSmooth += (proxTarget - proxSmooth) * 0.08;
          heroSection.style.setProperty('--iris-prox', proxSmooth.toFixed(3));
        }

        if (irisPivot && irisBall) {
          // Constrained naturally inside eyelids so iris never clips awkwardly
          const sx = Math.max(-24, Math.min(18, curGx < 0 ? curGx * 25 : curGx * 18));
          const sy = Math.max(-14, Math.min(14, curGy * 14));
          irisPivot.style.transform = `translate3d(calc(-50% + ${sx.toFixed(2)}%), calc(-50% + ${sy.toFixed(2)}%), 0)`;
          irisBall.style.transform = `rotateY(${(curGx * 18).toFixed(2)}deg) rotateX(${(-curGy * 15).toFixed(2)}deg) scale(1.02)`;
          const portalBtn = document.getElementById('iris-portal-trigger');
          if (portalBtn) {
            portalBtn.style.transform = `translate3d(${(sx * 0.46).toFixed(2)}%, ${(sy * 0.46).toFixed(2)}%, 0)`;
          }
        }
        if (eyeReflections) {
          eyeReflections.style.transform = `translate3d(${(-curGx * 10).toFixed(2)}%, ${(-curGy * 8).toFixed(2)}%, 0)`;
        }
        if (eyeGlint) {
          eyeGlint.style.transform = `translate3d(${(curGx * 7).toFixed(2)}%, ${(curGy * 6).toFixed(2)}%, 0)`;
        }
        if (portraitRig) {
          portraitRig.style.transform = `translate3d(${(curNx * 10).toFixed(2)}px, ${(curNy * 6).toFixed(2)}px, 0)`;
        }
        if (eyeBrackets) {
          eyeBrackets.style.transform = `translate3d(${(curNx * 10).toFixed(2)}px, ${(curNy * 7).toFixed(2)}px, 0)`;
        }
        if (wallLayer) {
          wallLayer.style.transform = `translate3d(${(-curNx * 14).toFixed(2)}px, ${(-curNy * 9).toFixed(2)}px, 0) scale(1.05)`;
        }
        for (let i = 0; i < floatNodes.length; i++) {
          const n = floatNodes[i];
          const mx = -curNx * 22 * n.depth + Math.cos(t * 0.9 + n.phase) * 3.5;
          const my = -curNy * 16 * n.depth + Math.sin(t * 1.2 + n.phase) * 5.5;
          const rz = n.baseRot + curNx * 4 * n.depth;
          n.el.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0) rotateZ(${rz.toFixed(2)}deg)`;
        }
      }
      requestAnimationFrame(tickHero);
    };
    requestAnimationFrame(tickHero);
  }

  // -------------------------------------------------------------------------
  // Magnetic CTA buttons & gentle project card tilt (desktop fine pointers)
  // -------------------------------------------------------------------------
  if (!prefersReducedMotion && isFinePointer) {
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    document.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1200px) rotateY(${(px * 3).toFixed(2)}deg) rotateX(${(-py * 2.5).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // -------------------------------------------------------------------------
  // Contact Actions: Copy Email, Enquiry Prefill, Email Brief Builder, Wire Egg
  // -------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  copyEmailBtn?.addEventListener('click', async () => {
    const ok = await copyText(CFG.contact.email);
    if (ok) {
      if (copyEmailLabel) copyEmailLabel.textContent = 'Email Copied!';
      showToast(`Copied ${CFG.contact.email} to clipboard.`);
      window.setTimeout(() => {
        if (copyEmailLabel) copyEmailLabel.textContent = 'Copy Email Address';
      }, 2200);
    } else {
      showToast(`Copy blocked — email: ${CFG.contact.email}`);
    }
  });

  const enqType = document.getElementById('enq-type');
  const enqDetails = document.getElementById('enq-details');
  const enqName = document.getElementById('enq-name');
  const enqForm = document.getElementById('enquiry-form');
  const enqStatus = document.getElementById('enquiry-status');
  const errName = document.getElementById('err-name');
  const errDetails = document.getElementById('err-details');
  const copyBriefBtn = document.getElementById('enq-copy-brief');

  const prefillEnquiry = (topic, note) => {
    if (enqType && topic) {
      const opt = Array.from(enqType.options).find((o) => o.value === topic);
      if (opt) enqType.value = topic;
    }
    if (enqDetails && note && !enqDetails.value.trim()) {
      enqDetails.value = note;
    }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-enquiry-prefill]');
    if (el) {
      prefillEnquiry(el.dataset.enquiryPrefill);
    }
  });

  const buildBrief = () => {
    const name = enqName?.value.trim() || '';
    const type = enqType?.value || CFG.contact.defaultSubject;
    const details = enqDetails?.value.trim() || '';
    let valid = true;

    if (errName) errName.textContent = '';
    if (errDetails) errDetails.textContent = '';
    if (enqStatus) {
      enqStatus.hidden = true;
      enqStatus.classList.remove('is-error');
    }

    if (!name) {
      if (errName) errName.textContent = 'Please add your name or brand.';
      valid = false;
    }
    if (details.length < 10) {
      if (errDetails) errDetails.textContent = 'Please share a quick line about your project (10+ characters).';
      valid = false;
    }
    if (!valid) return null;

    const subject = `${type} — ${name} (via dakshit.xyz)`;
    const body = `Hi Dakshit,\n\nName / Brand: ${name}\nProject Type: ${type}\n\nProject Details:\n${details}\n\nSent from dakshit.xyz`;
    return { subject, body };
  };

  enqForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const brief = buildBrief();
    if (!brief) {
      if (enqStatus) {
        enqStatus.hidden = false;
        enqStatus.classList.add('is-error');
        enqStatus.textContent = 'Check the highlighted fields above before opening your email draft.';
      }
      return;
    }

    const mailtoUrl = `mailto:${CFG.contact.email}?subject=${encodeURIComponent(brief.subject)}&body=${encodeURIComponent(brief.body)}`;
    if (enqStatus) {
      enqStatus.hidden = false;
      enqStatus.textContent = `Draft ready for ${CFG.contact.email}. If your email app did not open automatically, click "Copy Brief Text" and email directly.`;
    }
    window.location.href = mailtoUrl;
  });

  copyBriefBtn?.addEventListener('click', async () => {
    const brief = buildBrief();
    if (!brief) return;
    const formatted = `To: ${CFG.contact.email}\nSubject: ${brief.subject}\n\n${brief.body}`;
    const ok = await copyText(formatted);
    if (enqStatus) {
      enqStatus.hidden = false;
      enqStatus.textContent = ok
        ? `Brief copied! Paste it into your email app or DM @pixelhausgoat.`
        : `Clipboard unavailable — please email ${CFG.contact.email} directly.`;
    }
    if (ok) showToast('Project brief copied to clipboard.');
  });

  // Optional Coiled Phone-Wire Easter Egg
  const wireBtn = document.getElementById('wire-easter-btn');
  const wireNote = document.getElementById('wire-easter-note');
  wireBtn?.addEventListener('click', () => {
    const open = wireBtn.getAttribute('aria-expanded') === 'true';
    wireBtn.setAttribute('aria-expanded', String(!open));
    if (wireNote) wireNote.hidden = open;
    if (!open) showToast('Direct line connected — Pixels ready.');
  });

  // Back to top button
  document.getElementById('back-to-top')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
})();
