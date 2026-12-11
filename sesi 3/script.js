document.addEventListener("DOMContentLoaded", function () {
  // 1. Dynamic Project Detail Modal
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

  // 2. Project Category Filter Buttons
  const filterButtons = document.querySelectorAll("#projectFilters .filter-btn");
  const projectCols = document.querySelectorAll("#projectGrid .project-col");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      const selected = this.getAttribute("data-filter");

      filterButtons.forEach((b) => b.classList.remove("active"));
      this.classList.add("active");

      projectCols.forEach((col) => {
        const category = col.getAttribute("data-category");
        if (selected === "all" || category === selected) {
          col.classList.remove("d-none");
        } else {
          col.classList.add("d-none");
        }
      });
    });
  });

  // 3. Contact / Hire Me Modal Form Feedback
  const contactForm = document.getElementById("contactForm");
  const contactSuccessAlert = document.getElementById("contactSuccessAlert");

  if (contactForm && contactSuccessAlert) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      contactSuccessAlert.classList.remove("d-none");
      contactForm.reset();
    });

    const hireModal = document.getElementById("hireModal");
    if (hireModal) {
      hireModal.addEventListener("hidden.bs.modal", function () {
        contactSuccessAlert.classList.add("d-none");
      });
    }
  }

  // 4. Close CV Confirmation Modal after clicking "Yes, Download"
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

  // 5. Auto-close mobile navbar when clicking a nav link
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
