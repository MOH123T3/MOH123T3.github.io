(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    smartphone: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>`,
    layers: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`,
    sparkles: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 3 1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z"/><path d="M19 16v4M17 18h4"/></svg>`,
    cloud: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    cpu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
    rocket: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/></svg>`,
    gauge: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
    refresh: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>`
  };

  /* ------------------------------------------------------------------
     1. Render Services (8 cards inside #E1E8F2 panel)
  ------------------------------------------------------------------ */
  const servicesGrid = document.getElementById("servicesGrid");
  if (servicesGrid) {
    servicesGrid.innerHTML = data.services
      .map(
        (svc, idx) => `
      <article class="service-card reveal ${idx === 0 ? "is-featured" : ""}">
        <div>
          <div class="service-card__icon" aria-hidden="true">${ICONS[svc.icon] || ICONS.smartphone}</div>
          <h3>${svc.title}</h3>
          <p>${svc.summary}</p>
        </div>
        <button class="btn-link-accent" data-modal-type="service" data-id="${svc.id}">
          Read More <span>→</span>
        </button>
      </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------
     2. Render Filterable Projects
  ------------------------------------------------------------------ */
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
        <div class="project-card__cover" style="background:${proj.gradient};">
          <span class="project-card__year">${proj.year}</span>
          <div class="project-card__metric">${proj.metric}</div>
        </div>
        <div class="project-card__body">
          <h3>${proj.title}</h3>
          <p>${proj.summary}</p>
          <div class="tech-chips">
            ${proj.stack.map((t) => `<span class="tech-chip">${t}</span>`).join("")}
          </div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <button class="btn-link-accent" data-modal-type="project" data-id="${proj.id}">
              View Details <span>→</span>
            </button>
            ${proj.repoUrl ? `<a href="${proj.repoUrl}" target="_blank" rel="noreferrer" style="font-size:0.85rem; font-weight:600; color:var(--color-primary);">GitHub Repo ↗</a>` : ""}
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

  /* ------------------------------------------------------------------
     3. Render 5-Year Timeline
  ------------------------------------------------------------------ */
  const timelineGrid = document.getElementById("timelineGrid");
  if (timelineGrid) {
    timelineGrid.innerHTML = data.timeline
      .map(
        (item) => `
      <article class="timeline-card reveal">
        <span class="timeline-card__period">${item.period}</span>
        <h3>${item.role}</h3>
        <span class="timeline-card__company">${item.company}</span>
        <p>${item.summary}</p>
      </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------
     4. Render FAQs + Accordion Interaction
  ------------------------------------------------------------------ */
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = data.faqs
      .map(
        (faq, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button class="faq-trigger" aria-expanded="${idx === 0 ? "true" : "false"}">
          <span>${faq.q}</span>
          <span class="faq-trigger__icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" style="${idx === 0 ? "max-height:260px;" : ""}">
          <div class="faq-answer__inner">${faq.a}</div>
        </div>
      </div>`
      )
      .join("");

    faqList.addEventListener("click", (e) => {
      const trigger = e.target.closest(".faq-trigger");
      if (!trigger) return;
      const item = trigger.parentElement;
      const answer = item.querySelector(".faq-answer");
      const isOpen = item.classList.contains("is-open");

      faqList.querySelectorAll(".faq-item").forEach((el) => {
        el.classList.remove("is-open");
        el.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
        el.querySelector(".faq-answer").style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  }

  /* ------------------------------------------------------------------
     5. Render Testimonials + Rotation Controls
  ------------------------------------------------------------------ */
  const testimonialsTrack = document.getElementById("testimonialsTrack");
  let testimonialOffset = 0;

  function renderTestimonials() {
    if (!testimonialsTrack) return;
    const len = data.testimonials.length;
    const ordered = Array.from({ length: len }, (_, i) => data.testimonials[(i + testimonialOffset) % len]);
    testimonialsTrack.innerHTML = ordered
      .map(
        (t) => `
      <article class="testimonial-card">
        <div>
          <div class="rating-stars" aria-label="5 stars" style="margin-bottom:12px;">★★★★★</div>
          <p class="testimonial-card__quote">“${t.quote}”</p>
        </div>
        <div class="testimonial-card__author">
          <strong>${t.author}</strong>
          <span>${t.role}</span>
        </div>
      </article>`
      )
      .join("");
  }

  renderTestimonials();

  document.getElementById("prevTestimonial")?.addEventListener("click", () => {
    testimonialOffset = (testimonialOffset - 1 + data.testimonials.length) % data.testimonials.length;
    renderTestimonials();
  });

  document.getElementById("nextTestimonial")?.addEventListener("click", () => {
    testimonialOffset = (testimonialOffset + 1) % data.testimonials.length;
    renderTestimonials();
  });

  /* ------------------------------------------------------------------
     6. Render Blog Articles
  ------------------------------------------------------------------ */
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
            <span>${post.readTime}</span>
            <span>·</span>
            <span>${post.date}</span>
          </div>
          <h3 style="margin-top:10px; margin-bottom:12px;">${post.title}</h3>
          <p style="color:var(--color-text-muted);">${post.excerpt}</p>
        </div>
        <button class="btn-link-accent" data-modal-type="blog" data-id="${post.id}">
          Read Article <span>→</span>
        </button>
      </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------
     7. Shared Modal Handler (Service / Project / Blog)
  ------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("detailModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModal");

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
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
        <span class="eyebrow">ENGINEERING CAPABILITY</span>
        <h2 style="margin-bottom:12px;">${svc.title}</h2>
        <p style="margin-bottom:20px;">${svc.summary}</p>
        <div class="tech-chips" style="margin-bottom:22px;">
          ${svc.stack.map((s) => `<span class="tech-chip">${s}</span>`).join("")}
        </div>
        <h3 style="margin-bottom:10px;">What This Includes</h3>
        <ul style="display:grid; gap:10px; margin-bottom:24px;">
          ${svc.details.map((d) => `<li style="display:flex; gap:10px;"><span class="check-badge">✓</span><span>${d}</span></li>`).join("")}
        </ul>
        <a href="#contact" class="btn-pill" id="modalContactCta">Discuss This Requirement →</a>
      `);
      document.getElementById("modalContactCta")?.addEventListener("click", closeModal);
    } else if (type === "project") {
      const proj = data.projects.find((p) => p.id === id);
      if (!proj) return;
      openModal(`
        <span class="eyebrow">CASE STUDY · ${proj.year}</span>
        <h2 style="margin-bottom:8px;">${proj.title}</h2>
        <p style="font-weight:700; color:var(--color-accent); margin-bottom:14px;">${proj.metric}</p>
        <p style="margin-bottom:20px;">${proj.summary}</p>
        <div class="tech-chips" style="margin-bottom:22px;">
          ${proj.stack.map((s) => `<span class="tech-chip">${s}</span>`).join("")}
        </div>
        <h3 style="margin-bottom:10px;">Key Engineering Highlights</h3>
        <ul style="display:grid; gap:10px; margin-bottom:24px;">
          ${proj.highlights.map((h) => `<li style="display:flex; gap:10px;"><span class="check-badge">✓</span><span>${h}</span></li>`).join("")}
        </ul>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="#contact" class="btn-pill" id="modalContactCta">Build Something Similar →</a>
          ${proj.repoUrl ? `<a href="${proj.repoUrl}" target="_blank" rel="noreferrer" class="btn-pill btn-pill--outline">Open on GitHub ↗</a>` : ""}
        </div>
      `);
      document.getElementById("modalContactCta")?.addEventListener("click", closeModal);
    } else if (type === "blog") {
      const post = data.blogs.find((b) => b.id === id);
      if (!post) return;
      openModal(`
        <span class="eyebrow">${post.tag} · ${post.readTime} · ${post.date}</span>
        <h2 style="margin-bottom:18px;">${post.title}</h2>
        <div style="display:grid; gap:14px;">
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

  /* ------------------------------------------------------------------
     8. Mobile Navigation Drawer
  ------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById("mobileDrawer");
  const openMenuBtn = document.getElementById("openMobileMenu");
  const closeMenuBtn = document.getElementById("closeMobileMenu");

  function setDrawer(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  openMenuBtn?.addEventListener("click", () => setDrawer(true));
  closeMenuBtn?.addEventListener("click", () => setDrawer(false));
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  /* ------------------------------------------------------------------
     9. Contact Form Submission Feedback
  ------------------------------------------------------------------ */
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get("name") || "there";
    const type = formData.get("type") || "your project";
    if (formFeedback) {
      formFeedback.textContent = `Thanks, ${name}! Your inquiry for Mohit Panchal regarding "${type}" has been noted. You can also connect directly on LinkedIn or GitHub (@MOH123T3).`;
      formFeedback.classList.add("is-visible");
    }
    contactForm.reset();
  });

  /* ------------------------------------------------------------------
     10. Scroll Reveal & Nav Active State
  ------------------------------------------------------------------ */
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
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Animated Stat Counters */
  const counterEls = document.querySelectorAll("[data-count]");
  if (counterEls.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || "";
          const duration = 900;
          const start = performance.now();
          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            const current = Math.round(progress * target);
            el.textContent = current + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    counterEls.forEach((el) => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     11. Custom Cursor Pointer Animation (Desktop Fine Pointer)
  ------------------------------------------------------------------ */
  const cursorDot = document.getElementById("cursorDot");
  const cursorRing = document.getElementById("cursorRing");
  const supportsFinePointer =
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (cursorDot && cursorRing && supportsFinePointer) {
    document.body.classList.add("has-custom-cursor");
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = null;

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      rafId = requestAnimationFrame(animateCursor);
    }

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.classList.add("is-active");
      cursorRing.classList.add("is-active");
      if (!rafId) animateCursor();
    });

    document.addEventListener("mouseleave", () => {
      cursorDot.classList.remove("is-active");
      cursorRing.classList.remove("is-active");
    });

    document.addEventListener("mousedown", () => {
      cursorRing.classList.add("is-clicking");
    });

    document.addEventListener("mouseup", () => {
      cursorRing.classList.remove("is-clicking");
    });

    const interactiveSelector = "a, button, input, select, textarea, .service-card, .project-card, .filter-pill, .faq-trigger";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.add("is-hovering");
        cursorRing.classList.add("is-hovering");
      }
    });

    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        cursorDot.classList.remove("is-hovering");
        cursorRing.classList.remove("is-hovering");
      }
    });
  }
})();
