document.addEventListener("DOMContentLoaded", function () {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";

  // =========================================================
  // 1. GSAP + SCROLLTRIGGER ANIMATIONS
  // =========================================================
  if (hasGSAP && !prefersReducedMotion) {
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      // Top Scroll Progress Bar
      gsap.to("#scrollProgress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2
        }
      });
    }

    // Hero Entrance Timeline
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTl
      .from(".custom-navbar", {
        y: -24,
        opacity: 0,
        duration: 0.55
      })
      .from(
        ".hero-anim",
        {
          y: 26,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1
        },
        "-=0.25"
      )
      .from(
        ".hero-title .title-line",
        {
          y: 42,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power4.out"
        },
        "-=0.55"
      )
      .from(
        ".avatar-ring",
        {
          scale: 0.84,
          opacity: 0,
          duration: 0.75,
          ease: "back.out(1.4)"
        },
        "-=0.65"
      )
      .from(
        ".hero-section .social-links a",
        {
          y: 16,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08
        },
        "-=0.35"
      );

    // Continuous Floating Animation on Avatar & Background Orbs
    gsap.to(".avatar-ring", {
      y: -10,
      duration: 2.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.8
    });

    gsap.to(".hero-orb-1", {
      x: 18,
      y: 20,
      duration: 5.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to(".hero-orb-2", {
      x: -16,
      y: -18,
      duration: 6.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    // ScrollTrigger Section Reveals
    if (typeof window.ScrollTrigger !== "undefined") {
      // About Me Heading
      gsap.from("#about .section-heading, #about .section-subtext", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#about",
          start: "top 85%",
          once: true
        }
      });

      // 6 Biodata Cards Stagger
      gsap.from("#about .biodata-item", {
        y: 36,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#about .row",
          start: "top 85%",
          once: true
        }
      });

      // Projects Heading & Filter Buttons
      gsap.from("#projects .section-heading, #projects .section-subtext, #projectFilters", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#projects",
          start: "top 85%",
          once: true
        }
      });

      // Project Cards Stagger
      gsap.from("#projectGrid .project-card", {
        y: 44,
        scale: 0.96,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#projectGrid",
          start: "top 85%",
          once: true
        }
      });

      // Footer Reveal
      gsap.from(".site-footer .container", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".site-footer",
          start: "top 92%",
          once: true
        }
      });
    }

    // Smooth GSAP Pop Animation for All Bootstrap Modals
    document.querySelectorAll(".modal").forEach((modalEl) => {
      modalEl.addEventListener("show.bs.modal", function () {
        const content = modalEl.querySelector(".modal-content");
        if (content) {
          gsap.fromTo(
            content,
            { scale: 0.92, y: 20, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }
          );
        }
      });
    });
  }

  // =========================================================
  // 2. DYNAMIC PROJECT DETAIL MODAL
  // =========================================================
  const projectModal = document.getElementById("projectModal");
  if (projectModal) {
    projectModal.addEventListener("show.bs.modal", function (event) {
      const triggerCard = event.relatedTarget;
      if (!triggerCard) return;

      const title = triggerCard.getAttribute("data-title") || "Detail Proyek";
      const category = triggerCard.getAttribute("data-category") || "Project";
      const image = triggerCard.getAttribute("data-image") || "";
      const description = triggerCard.getAttribute("data-description") || "";
      const stackRaw = triggerCard.getAttribute("data-stack") || "";
      const githubUrl = triggerCard.getAttribute("data-github") || "#";

      document.getElementById("projectModalLabel").textContent = title;
      document.getElementById("modalProjectCategory").textContent = category;
      document.getElementById("modalProjectImage").src = image;
      document.getElementById("modalProjectImage").alt = title;
      document.getElementById("modalProjectDesc").textContent = description;
      document.getElementById("modalProjectGithub").href = githubUrl;

      const stackContainer = document.getElementById("modalProjectStack");
      stackContainer.innerHTML = "";
      stackRaw
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean)
        .forEach((tech) => {
          const badge = document.createElement("span");
          badge.className = "tech-badge";
          badge.textContent = tech;
          stackContainer.appendChild(badge);
        });
    });
  }

  // =========================================================
  // 3. PROJECT CATEGORY FILTER BUTTONS (WITH GSAP TRANSITION)
  // =========================================================
  const filterButtons = document.querySelectorAll("#projectFilters .filter-btn");
  const projectCols = document.querySelectorAll("#projectGrid .project-col");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const selected = this.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      const visibleCards = [];
      projectCols.forEach((col) => {
        const category = col.getAttribute("data-category");
        if (selected === "all" || category === selected) {
          col.classList.remove("d-none");
          const card = col.querySelector(".project-card");
          if (card) visibleCards.push(card);
        } else {
          col.classList.add("d-none");
        }
      });

      if (hasGSAP && !prefersReducedMotion && visibleCards.length > 0) {
        gsap.fromTo(
          visibleCards,
          { opacity: 0, y: 20, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform"
          }
        );
      }
    });
  });

  // =========================================================
  // 4. CONTACT / HIRE ME MODAL FORM FEEDBACK
  // =========================================================
  const contactForm = document.getElementById("contactForm");
  const contactSuccessAlert = document.getElementById("contactSuccessAlert");

  if (contactForm && contactSuccessAlert) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      contactSuccessAlert.classList.remove("d-none");
      if (hasGSAP && !prefersReducedMotion) {
        gsap.fromTo(
          contactSuccessAlert,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
        );
      }
      contactForm.reset();
    });

    const hireModal = document.getElementById("hireModal");
    if (hireModal) {
      hireModal.addEventListener("hidden.bs.modal", function () {
        contactSuccessAlert.classList.add("d-none");
      });
    }
  }

  // =========================================================
  // 5. CLOSE CV CONFIRMATION MODAL AFTER CLICKING "YES, DOWNLOAD"
  // =========================================================
  const confirmDownloadCvBtn = document.getElementById("confirmDownloadCvBtn");
  const cvModalEl = document.getElementById("cvModal");
  if (confirmDownloadCvBtn && cvModalEl) {
    confirmDownloadCvBtn.addEventListener("click", function () {
      setTimeout(() => {
        const bsModal = bootstrap.Modal.getInstance(cvModalEl);
        if (bsModal) {
          bsModal.hide();
        }
      }, 250);
    });
  }

  // =========================================================
  // 6. AUTO-CLOSE MOBILE NAVBAR WHEN CLICKING A NAV LINK
  // =========================================================
  const navbarCollapse = document.getElementById("mainNavbar");
  if (navbarCollapse) {
    navbarCollapse.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
          bsCollapse.hide();
        }
      });
    });
  }
});
