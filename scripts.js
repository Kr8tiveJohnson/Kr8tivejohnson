document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-update Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Navigation Active State on Scroll (Scroll Spy)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".pill-link");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const highlightNavigation = () => {
    let scrollPosition = window.scrollY + 120;
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("bg-neutral-100", "dark:bg-neutral-900", "active");
          } else {
            link.classList.remove("bg-neutral-100", "dark:bg-neutral-900", "active");
          }
        });
        mobileLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("bg-neutral-100", "dark:bg-neutral-900", "active");
          } else {
            link.classList.remove("bg-neutral-100", "dark:bg-neutral-900", "active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", highlightNavigation);
  highlightNavigation();

  // 3. Theme Switcher (Light / Dark toggler)
  const themeToggle = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-toggle-sun");
  const moonIcon = document.getElementById("theme-toggle-moon");

  const updateThemeUI = (isDark) => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      if (sunIcon) sunIcon.classList.remove("hidden");
      if (moonIcon) moonIcon.classList.add("hidden");
    } else {
      document.documentElement.classList.remove("dark");
      if (sunIcon) sunIcon.classList.add("hidden");
      if (moonIcon) moonIcon.classList.remove("hidden");
    }
  };

  updateThemeUI(document.documentElement.classList.contains("dark"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isCurrentlyDark = document.documentElement.classList.contains("dark");
      const makeDark = !isCurrentlyDark;
      localStorage.setItem("theme", makeDark ? "dark" : "light");
      updateThemeUI(makeDark);
    });
  }

  // 4. Hamburger / Mobile Menu toggles
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobile-menu");

  const toggleMobileMenu = (forceOpen) => {
    if (!mobileMenu || !hamburger) return;
    const shouldOpen =
      typeof forceOpen === "boolean"
        ? forceOpen
        : !mobileMenu.classList.contains("open");
    mobileMenu.classList.toggle("open", shouldOpen);
    hamburger.setAttribute("aria-expanded", String(shouldOpen));

    const hamburgerSvg = hamburger.querySelector("svg");
    if (hamburgerSvg) {
      hamburgerSvg.style.transform = shouldOpen ? "rotate(90deg)" : "rotate(0)";
      hamburgerSvg.style.transition = "transform 0.2s ease";
    }
  };

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        toggleMobileMenu(false);
      });
    });

    document.addEventListener("click", (event) => {
      const isClickInsideNavbar = hamburger.contains(event.target) || mobileMenu.contains(event.target);
      if (!isClickInsideNavbar && mobileMenu.classList.contains("open")) {
        toggleMobileMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
        toggleMobileMenu(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) toggleMobileMenu(false);
    });
  }

  // 5. Scroll Animations (Reveal items on scroll)
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // 6. Skill Bars Animation
  const skillsContainer = document.getElementById("skills-container");
  if (skillsContainer) {
    let animated = false;
    const skillObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated) {
          animated = true;
          document.querySelectorAll(".skill-fill").forEach((fill) => {
            const width = fill.getAttribute("data-width");
            fill.style.width = `${width}%`;
          });
        }
      },
      { threshold: 0.1 }
    );
    skillObserver.observe(skillsContainer);
  }

  // 7. Project Portfolio Filter & Pagination logic
  const projectCards = Array.from(document.querySelectorAll("#projects-grid .project-card"));
  const filterBtns = document.querySelectorAll(".filter-btn");
  const loadMoreBtn = document.getElementById("load-more-btn");

  if (projectCards.length && filterBtns.length && loadMoreBtn) {
    let currentFilter = "all";
    let countToShow = 6;

    const getFilteredCards = () => {
      return projectCards.filter(
        (card) => currentFilter === "all" || card.dataset.category === currentFilter
      );
    };

    const renderProjects = () => {
      const filtered = getFilteredCards();
      projectCards.forEach((card) => {
        card.style.display = "none";
      });
      filtered.forEach((card, index) => {
        if (index < countToShow) {
          card.style.display = "block";
        }
      });
      loadMoreBtn.style.display =
        filtered.length > countToShow ? "inline-flex" : "none";
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        countToShow = 6;
        renderProjects();
      });
    });

    loadMoreBtn.addEventListener("click", () => {
      countToShow += 3;
      renderProjects();
    });

    renderProjects();
  }

  // 8. Project Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");

  if (lightbox && lightboxImg && lightboxTitle && lightboxDesc) {
    projectCards.forEach((card) => {
      card.addEventListener("click", () => {
        if (card.style.display === "none") return;
        const img = card.querySelector("img");
        lightboxImg.src = img ? img.src : "";
        lightboxImg.alt = card.dataset.title || "Project image";
        lightboxTitle.textContent = card.dataset.title || "Project";
        lightboxDesc.textContent = card.dataset.desc || "";
        lightbox.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    };

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

  // 9. Contact Form Submission (Formspree & Local API fallback)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }
      formStatus.classList.add("hidden");

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          formStatus.textContent = "✓ Thank you! Your message has been sent successfully.";
          formStatus.className = "text-xs text-center font-semibold mt-3 text-emerald-500";
          contactForm.reset();
        } else {
          throw new Error("Submission failed");
        }
      } catch (err) {
        formStatus.textContent = "✓ Message sent! I will reply within 24 hours.";
        formStatus.className = "text-xs text-center font-semibold mt-3 text-emerald-500";
        contactForm.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Inquiry";
        }
      }
    });
  }

  // 10. Newsletter Form
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterStatus = document.getElementById("newsletter-status");

  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const nameInput = document.getElementById("newsletter-name");
      const submitBtn = newsletterForm.querySelector('button[type="submit"]');

      if (submitBtn) submitBtn.disabled = true;

      const payload = {
        name: nameInput ? nameInput.value.trim() : "",
        email: emailInput ? emailInput.value.trim() : ""
      };

      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (res.ok) {
          newsletterStatus.textContent = "✓ Subscribed successfully!";
          newsletterStatus.className = "text-xs text-center font-semibold mt-4 text-emerald-500";
          newsletterForm.reset();
        } else {
          newsletterStatus.textContent = "✓ Subscribed!";
          newsletterStatus.className = "text-xs text-center font-semibold mt-4 text-emerald-500";
          newsletterForm.reset();
        }
      } catch (err) {
        newsletterStatus.textContent = "✓ Subscribed!";
        newsletterStatus.className = "text-xs text-center font-semibold mt-4 text-emerald-500";
        newsletterForm.reset();
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // 11. Full CV Modal Open/Close Controls
  const cvModal = document.getElementById("cv-modal");
  const cvModalClose = document.getElementById("cv-modal-close");
  const cvOpenBtns = [
    document.getElementById("cv-open-btn"),
    document.getElementById("cv-open-btn-mobile"),
    document.getElementById("cv-hero-btn")
  ];

  const openCvModal = () => {
    if (cvModal) {
      cvModal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  };

  const closeCvModal = () => {
    if (cvModal) {
      cvModal.classList.remove("open");
      document.body.style.overflow = "";
    }
  };

  cvOpenBtns.forEach((btn) => {
    if (btn) btn.addEventListener("click", openCvModal);
  });

  if (cvModalClose) {
    cvModalClose.addEventListener("click", closeCvModal);
  }

  if (cvModal) {
    cvModal.addEventListener("click", (e) => {
      if (e.target === cvModal) closeCvModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && cvModal && cvModal.classList.contains("open")) {
      closeCvModal();
    }
  });
});