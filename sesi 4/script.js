document.addEventListener("DOMContentLoaded", () => {
  const hasGSAP = typeof window.gsap !== "undefined";
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Animasi GSAP dijalankan setelah Tailwind & gambar selesai dimuat agar tidak stuck opacity 0
  window.addEventListener("load", () => {
    if (!hasGSAP || reducedMotion) return;

    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      gsap.to("#scrollBar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.2 }
      });

      gsap.from(".reveal-item", {
        y: 24,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#about", start: "top 88%", once: true }
      });

      gsap.from(".work-card", {
        y: 28,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: "#workGrid", start: "top 88%", once: true }
      });

      ScrollTrigger.refresh();
    }

    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .from(".hero-line", { y: 40, opacity: 0, duration: 0.6, stagger: 0.1, clearProps: "transform,opacity" })
      .from(".hero-fade", { y: 18, opacity: 0, duration: 0.45, stagger: 0.07, clearProps: "transform,opacity" }, "-=0.3")
      .from(".hero-poster-card", { y: 24, opacity: 0, duration: 0.6, clearProps: "transform,opacity" }, "-=0.4");
  });

  // Toggle menu mobile
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.toggle("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
    });
    mobileMenu.querySelectorAll(".mobile-nav-link").forEach((item) => {
      item.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  // Carousel proyek otomatis + kontrol prev/next & dot
  const slides = document.querySelectorAll(".carousel-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  const counterEl = document.getElementById("carouselCounter");
  const carouselBox = document.getElementById("featuredCarousel");
  let activeIndex = 0;
  let autoSlideTimer;

  function showSlide(index) {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isCurrent = i === activeIndex;
      slide.classList.toggle("hidden", !isCurrent);
      slide.classList.toggle("grid", isCurrent);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("bg-accent", i === activeIndex);
      dot.classList.toggle("w-12", i === activeIndex);
      dot.classList.toggle("bg-[#343434]", i !== activeIndex);
      dot.classList.toggle("w-7", i !== activeIndex);
    });
    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / 0${slides.length}`;
    }
  }

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => showSlide(activeIndex + 1), 5000);
  }

  if (slides.length > 0) {
    document.getElementById("prevSlideBtn")?.addEventListener("click", () => showSlide(activeIndex - 1));
    document.getElementById("nextSlideBtn")?.addEventListener("click", () => showSlide(activeIndex + 1));
    dots.forEach((dot) => {
      dot.addEventListener("click", () => showSlide(Number(dot.dataset.slideTo)));
    });
    carouselBox?.addEventListener("mouseenter", () => clearInterval(autoSlideTimer));
    carouselBox?.addEventListener("mouseleave", startAutoSlide);
    startAutoSlide();
  }

  // Buka & tutup modal Tailwind
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((modal) => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    document.body.classList.remove("overflow-hidden");
  }

  document.querySelectorAll("[data-modal-open]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.dataset.modalOpen;

      // Jika buka modal proyek, isi konten sesuai kartu yang diklik
      if (targetId === "projectModal") {
        document.getElementById("modalTitle").textContent = trigger.dataset.title || "";
        document.getElementById("modalCategory").textContent = trigger.dataset.categoryLabel || trigger.dataset.category || "";
        document.getElementById("modalImage").src = trigger.dataset.image || "";
        document.getElementById("modalDesc").textContent = trigger.dataset.description || "";
        document.getElementById("modalGithub").href = trigger.dataset.github || "#";

        const stackWrap = document.getElementById("modalStack");
        stackWrap.innerHTML = "";
        (trigger.dataset.stack || "").split(",").forEach((tech) => {
          if (!tech.trim()) return;
          const span = document.createElement("span");
          span.className = "font-mono text-[11px] uppercase border border-line bg-[#1b1b1b] px-2.5 py-1";
          span.textContent = tech.trim();
          stackWrap.appendChild(span);
        });
      }

      openModal(targetId);
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Filter kategori proyek
  const filterBtns = document.querySelectorAll("#workFilters .filter-pill");
  const workCards = document.querySelectorAll("#workGrid .work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("bg-accent", isActive);
        b.classList.toggle("border-accent", isActive);
        b.classList.toggle("text-bg", isActive);
        b.classList.toggle("font-bold", isActive);
        b.classList.toggle("border-line", !isActive);
        b.classList.toggle("text-muted", !isActive);
      });

      workCards.forEach((card) => {
        const show = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("hidden", !show);
        card.classList.toggle("flex", show);
      });
    });
  });

  // Form kontak tanpa reload halaman
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");
  if (contactForm && contactAlert) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactAlert.classList.remove("hidden");
      contactForm.reset();
    });
  }

  // Tutup modal CV setelah klik tombol download
  document.getElementById("confirmCvBtn")?.addEventListener("click", () => {
    setTimeout(closeAllModals, 250);
  });
});
