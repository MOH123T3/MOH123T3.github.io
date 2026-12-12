(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const STROKE = `width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"`;
  const ICON_ARROW = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
  const ICON_EXTERNAL = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`;
  const ICON_CHECK = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

  const ICONS = {
    smartphone: `<svg ${STROKE}><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M12 18h.01"/></svg>`,
    layers: `<svg ${STROKE}><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`,
    shield: `<svg ${STROKE}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`,
    database: `<svg ${STROKE}><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>`,
    sliders: `<svg ${STROKE}><line x1="4" x2="4" y1="21" y2="14"/><line x1="4" x2="4" y1="10" y2="3"/><line x1="12" x2="12" y1="21" y2="12"/><line x1="12" x2="12" y1="8" y2="3"/><line x1="20" x2="20" y1="21" y2="16"/><line x1="20" x2="20" y1="12" y2="3"/><line x1="2" x2="6" y1="14" y2="14"/><line x1="10" x2="14" y1="8" y2="8"/><line x1="18" x2="22" y1="16" y2="16"/></svg>`,
    check: `<svg ${STROKE}><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    cloud: `<svg ${STROKE}><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    refresh: `<svg ${STROKE}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>`
  };

  /* 1. Render Capabilities */
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = data.services
      .map(
        (svc) => `
      <article class="service-card reveal">
        <div>
          <div class="service-card__icon" aria-hidden="true">${ICONS[svc.icon] || ICONS.smartphone}</div>
          <h3>${svc.title}</h3>
          <p>${svc.summary}</p>
        </div>
        <button class="btn-text" data-modal-type="service" data-id="${svc.id}">
          Details ${ICON_ARROW}
        </button>
      </article>`
      )
      .join("");
  }

  /* 2. Render Filterable Repositories */
  const projectsGrid = document.getElementById("projectsGrid");
  const filterContainer = document.getElementById("projectFilters");

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    const filtered =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = filtered
      .map(
        (proj) => `
      <article class="project-card">
        <div class="project-card__header">
          <span class="project-card__meta">${proj.year}</span>
          <div class="project-card__metric">${proj.metric}</div>
        </div>
        <div class="project-card__body">
          <h3>${proj.title}</h3>
          <p>${proj.summary}</p>
          <div class="tech-chips">
            ${proj.stack.slice(0, 3).map((t) => `<span class="mono-tag">${t}</span>`).join("")}
          </div>
          <div class="project-card__actions">
            <button class="btn-text" data-modal-type="project" data-id="${proj.id}">
              Inspect ${ICON_ARROW}
            </button>
            ${
              proj.repoUrl
                ? `<a href="${proj.repoUrl}" target="_blank" rel="noreferrer" class="repo-link">GitHub ${ICON_EXTERNAL}</a>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  renderProjects("all");

  if (filterContainer) {
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      filterContainer.querySelectorAll(".filter-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderProjects(btn.dataset.filter);
    });
  }

  /* 3. Render 5-Year Timeline */
  const timelineGrid = document.getElementById("timelineGrid");
  if (timelineGrid) {
    timelineGrid.innerHTML = data.timeline
      .map(
        (item) => `
      <article class="timeline-card reveal">
        <span class="timeline-card__period">${item.period}</span>
        <h3>${item.role}</h3>
        <span class="timeline-card__context">${item.context}</span>
        <p>${item.summary}</p>
      </article>`
      )
      .join("");
  }

  /* 4. Render FAQ Accordion (Grid row transition — zero layout max-height animation) */
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = data.faqs
      .map(
        (faq, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${faq.q}</span>
          <svg class="faq-trigger__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <div class="faq-answer">
          <div class="faq-answer__inner">
            <div class="faq-answer__text">${faq.a}</div>
          </div>
        </div>
      </div>`
      )
      .join("");

    faqList.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.parentElement;
      const isOpen = item.classList.contains("is-open");

      faqList.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* 5. Render Engineering Notes */
  const blogGrid = document.getElementById("blogGrid");
  if (blogGrid) {
    blogGrid.innerHTML = data.blogs
      .map(
        (post) => `
      <article class="blog-card reveal">
        <div>
          <div class="blog-card__meta">
            <span>${post.tag}</span>
            <span>·</span>
            <span>${post.date}</span>
          </div>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
        </div>
        <button class="btn-text" data-modal-type="blog" data-id="${post.id}">
          Read note ${ICON_ARROW}
        </button>
      </article>`
      )
      .join("");
  }

  /* 6. Shared Detail Modal */
  const modalBackdrop = document.getElementById("detailModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModal");

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeModalBtn?.focus();
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-modal-type]");
    if (!trigger) return;
    const type = trigger.dataset.modalType;
    const id = trigger.dataset.id;

    if (type === "service") {
      const svc = data.services.find((s) => s.id === id);
      if (!svc) return;
      openModal(`
        <span class="section-label">Engineering capability</span>
        <h2 style="margin-bottom:12px;">${svc.title}</h2>
        <p style="color:var(--color-text-secondary); margin-bottom:16px;">${svc.summary}</p>
        <div class="tech-chips">
          ${svc.stack.map((s) => `<span class="mono-tag">${s}</span>`).join("")}
        </div>
        <h3 style="margin-bottom:12px;">Scope included</h3>
        <ul class="modal-list">
          ${svc.details.map((d) => `<li>${ICON_CHECK}<span>${d}</span></li>`).join("")}
        </ul>
        <a href="#contact" class="btn-primary" id="modalContactCta">Discuss requirement</a>
      `);
      document.getElementById("modalContactCta")?.addEventListener("click", closeModal);
    } else if (type === "project") {
      const proj = data.projects.find((p) => p.id === id);
      if (!proj) return;
      openModal(`
        <span class="section-label">${proj.year}</span>
        <h2 style="margin-bottom:8px;">${proj.title}</h2>
        <p style="font-weight:500; color:var(--color-accent); margin-bottom:12px;">${proj.metric}</p>
        <p style="color:var(--color-text-secondary); margin-bottom:16px;">${proj.summary}</p>
        <div class="tech-chips">
          ${proj.stack.map((s) => `<span class="mono-tag">${s}</span>`).join("")}
        </div>
        <h3 style="margin-bottom:12px;">Implementation details</h3>
        <ul class="modal-list">
          ${proj.highlights.map((h) => `<li>${ICON_CHECK}<span>${h}</span></li>`).join("")}
        </ul>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="#contact" class="btn-primary" id="modalContactCta">Discuss similar project</a>
          ${proj.repoUrl ? `<a href="${proj.repoUrl}" target="_blank" rel="noreferrer" class="btn-secondary">Open on GitHub ${ICON_EXTERNAL}</a>` : ""}
        </div>
      `);
      document.getElementById("modalContactCta")?.addEventListener("click", closeModal);
    } else if (type === "blog") {
      const post = data.blogs.find((b) => b.id === id);
      if (!post) return;
      openModal(`
        <span class="section-label">${post.tag} · ${post.date}</span>
        <h2 style="margin-bottom:16px;">${post.title}</h2>
        <div style="display:grid; gap:12px; color:var(--color-text-secondary);">
          ${post.body.map((para) => `<p>${para}</p>`).join("")}
        </div>
      `);
    }
  });

  closeModalBtn?.addEventListener("click", closeModal);
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* 7. Mobile Navigation Drawer (Accessible focus return) */
  const mobileDrawer = document.getElementById("mobileDrawer");
  const openMenuBtn = document.getElementById("openMobileMenu");
  const closeMenuBtn = document.getElementById("closeMobileMenu");

  function setDrawer(open) {
    if (!mobileDrawer) return;
    if (!open && mobileDrawer.contains(document.activeElement)) {
      openMenuBtn?.focus();
    }
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeMenuBtn?.focus();
  }

  openMenuBtn?.addEventListener("click", () => setDrawer(true));
  closeMenuBtn?.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  /* 8. Contact Form Submission (FormSubmit AJAX — recipient hidden from UI) */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const type = String(formData.get("type") || "Inquiry").trim();
    const timeline = String(formData.get("timeline") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }
    if (formFeedback) {
      formFeedback.classList.remove("is-visible", "form-feedback--error");
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/d76be7b0f7ff480007fa22eb0a67f247", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          engagement: type,
          timeline,
          message,
          _subject: `Portfolio Inquiry: ${type} (${name})`,
          _template: "table",
          _honey: ""
        })
      });

      const result = await response.json();
      if (!response.ok || result.success === false || result.success === "false") {
        throw new Error(result.message || "Submission could not be delivered");
      }

      if (formFeedback) {
        formFeedback.textContent = `Thanks, ${name}. Your inquiry has been sent and Mohit Panchal will respond shortly.`;
        formFeedback.classList.add("is-visible");
      }
      contactForm.reset();
    } catch (_err) {
      if (formFeedback) {
        formFeedback.textContent =
          "Could not send right now. Please try again in a moment or reach out on LinkedIn.";
        formFeedback.classList.add("is-visible", "form-feedback--error");
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send inquiry";
      }
    }
  });

  /* 9. Single Entrance Reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* 10. Point-Only Custom Cursor (Transform-only scale, zero glow) */
  const cursorDot = document.getElementById("cursorDot");
  const supportsFinePointer =
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (cursorDot && supportsFinePointer) {
    document.body.classList.add("has-custom-cursor");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let dotX = mouseX;
    let dotY = mouseY;
    let currentScale = 1;
    let isHovering = false;
    let isClicking = false;
    let rafId = null;

    function animateCursorPoint() {
      dotX += (mouseX - dotX) * 0.28;
      dotY += (mouseY - dotY) * 0.28;
      const targetScale = isClicking ? 0.75 : isHovering ? 1.5 : 1;
      currentScale += (targetScale - currentScale) * 0.25;
      cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) scale(${currentScale.toFixed(3)})`;
      rafId = requestAnimationFrame(animateCursorPoint);
    }

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.classList.add("is-active");
      if (!rafId) animateCursorPoint();
    });

    document.addEventListener("mouseleave", () => {
      cursorDot.classList.remove("is-active");
    });

    document.addEventListener("mousedown", () => {
      isClicking = true;
    });

    document.addEventListener("mouseup", () => {
      isClicking = false;
    });

    const interactiveSelector = "a, button, input, select, textarea, .service-card, .project-card, .filter-pill, .faq-trigger";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        isHovering = true;
        cursorDot.classList.add("is-hovering");
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        isHovering = false;
        cursorDot.classList.remove("is-hovering");
      }
    });
  }

  /* ------------------------------------------------------------------
     11. Developer Code Portal PC Screen Animation
  ------------------------------------------------------------------ */
  const portalEl = document.getElementById("pcCodePortal");
  const portalCodeDisplay = document.getElementById("portalCodeDisplay");
  const portalBranch = document.getElementById("portalActiveBranch");

  const PORTAL_FILES = {
    main: {
      branch: "main · flutter 3.24",
      lines: [
        `<span class="portal-cm">// Mohit Panchal · Clean Architecture</span>`,
        `<span class="portal-kw">void</span> <span class="portal-fn">main</span>() <span class="portal-kw">async</span> {`,
        `  <span class="portal-kw">await</span> <span class="portal-fn">SecurityGuard</span>.verify();`,
        `  <span class="portal-kw">final</span> db = <span class="portal-kw">await</span> <span class="portal-fn">LocalSql</span>.open();`,
        `  <span class="portal-fn">runApp</span>(<span class="portal-fn">PortfolioApp</span>(db: db));`,
        `}`
      ]
    },
    bloc: {
      branch: "feat/bloc · dart 3",
      lines: [
        `<span class="portal-kw">class</span> <span class="portal-fn">AuthBloc</span> <span class="portal-kw">extends</span> Bloc&lt;Ev, St&gt; {`,
        `  <span class="portal-fn">AuthBloc</span>(<span class="portal-kw">this</span>._repo) : <span class="portal-kw">super</span>(Idle()) {`,
        `    <span class="portal-fn">on</span>&lt;SignIn&gt;((e, emit) <span class="portal-kw">async</span> {`,
        `      <span class="portal-kw">final</span> ok = <span class="portal-kw">await</span> _repo.<span class="portal-fn">login</span>(e);`,
        `      <span class="portal-fn">emit</span>(ok ? Ready() : Failed());`,
        `    });`
      ]
    },
    security: {
      branch: "sec/device-lock · verified",
      lines: [
        `<span class="portal-cm">// Device-Lock & Root/Jailbreak</span>`,
        `<span class="portal-kw">Future</span>&lt;bool&gt; <span class="portal-fn">canUnlock</span>() <span class="portal-kw">async</span> {`,
        `  <span class="portal-kw">final</span> rooted = <span class="portal-kw">await</span> <span class="portal-fn">RootCheck</span>.isUnsafe;`,
        `  <span class="portal-kw">if</span> (rooted) <span class="portal-kw">return false</span>;`,
        `  <span class="portal-kw">return</span> <span class="portal-fn">DeviceLock</span>.<span class="portal-fn">authenticate</span>();`,
        `}`
      ]
    }
  };

  if (portalEl && portalCodeDisplay) {
    const fileKeys = Object.keys(PORTAL_FILES);
    let activeIndex = 0;
    let cycleTimer = null;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function renderPortalFile(key) {
      const file = PORTAL_FILES[key];
      if (!file) return;

      portalEl.querySelectorAll(".portal-tab").forEach((tab) => {
        const match = tab.dataset.file === key;
        tab.classList.toggle("is-active", match);
        tab.setAttribute("aria-selected", match ? "true" : "false");
      });

      if (portalBranch) {
        portalBranch.textContent = file.branch;
      }

      portalCodeDisplay.innerHTML = file.lines
        .map((line, i) => {
          const isLast = i === file.lines.length - 1;
          const caret = isLast ? `<span class="portal-caret" aria-hidden="true"></span>` : "";
          const delay = reduceMotion ? 0 : i * 65;
          return `<span class="portal-line" style="animation-delay:${delay}ms">${line}${caret}</span>`;
        })
        .join("");
    }

    function startPortalCycle() {
      if (reduceMotion) return;
      clearInterval(cycleTimer);
      cycleTimer = setInterval(() => {
        activeIndex = (activeIndex + 1) % fileKeys.length;
        renderPortalFile(fileKeys[activeIndex]);
      }, 4500);
    }

    portalEl.addEventListener("click", (e) => {
      const tab = e.target.closest(".portal-tab");
      if (!tab) return;
      const key = tab.dataset.file;
      const idx = fileKeys.indexOf(key);
      if (idx !== -1) {
        activeIndex = idx;
        renderPortalFile(key);
        startPortalCycle();
      }
    });

    renderPortalFile(fileKeys[0]);
    startPortalCycle();
  }
})();
