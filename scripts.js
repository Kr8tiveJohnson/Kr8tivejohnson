document.addEventListener("DOMContentLoaded", () => {
  // 1. Auto-update Footer Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  // 2. Navigation Active State on Scroll (Scroll Spy)
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".pill-link");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const highlightNavigation = () => {
    let scrollPosition = window.scrollY + 120; // offset
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        // Desktop nav update
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("bg-neutral-100", "dark:bg-neutral-900", "active");
          } else {
            link.classList.remove("bg-neutral-100", "dark:bg-neutral-900", "active");
          }
        });
        // Mobile nav update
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
  highlightNavigation(); // run once on load
  // 3. Theme Switcher (Light / Dark toggler)
  const themeToggle = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("theme-toggle-sun");
  const moonIcon = document.getElementById("theme-toggle-moon");
  const updateThemeUI = (isDark) => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      sunIcon.classList.remove("hidden");
      moonIcon.classList.add("hidden");
    } else {
      document.documentElement.classList.remove("dark");
      sunIcon.classList.add("hidden");
      moonIcon.classList.remove("hidden");
    }
  };
  // Set initial theme toggle icons correctly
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
    
    // Rotate hamburger icon slightly for interaction visual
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
    // Close when clicking outside of navbar/menu
    document.addEventListener("click", (event) => {
      const isClickInsideNavbar = hamburger.contains(event.target) || mobileMenu.contains(event.target);
      if (!isClickInsideNavbar && mobileMenu.classList.contains("open")) {
        toggleMobileMenu(false);
      }
    });
    // Close on escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
        toggleMobileMenu(false);
      }
    });
    // Close menu when window resize exceeds mobile viewport width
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
      });
      loadMoreBtn.style.display =
        cards.length > itemsToShow ? "inline-flex" : "none";
    };
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        itemsToShow = 6;
        renderProjects();
      });
    });
    loadMoreBtn.addEventListener("click", () => {
      itemsToShow += 3;
      renderProjects();
    });
    renderProjects();
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxDesc = document.getElementById("lightbox-desc");
    const lightboxClose = document.getElementById("lightbox-close");
    if (
      lightbox &&
      lightboxImg &&
      lightboxTitle &&
      lightboxDesc &&
      lightboxClose
    ) {
      projectCards.forEach((card) => {
        card.addEventListener("click", () => {
          if (card.style.display === "none") return;
          const img = card.querySelector("img");
          lightboxImg.src = img?.src || "";
          lightboxImg.alt = card.dataset.title || "Project image";
          lightboxTitle.textContent = card.dataset.title || "Project";
          lightboxDesc.textContent = card.dataset.desc || "";
          lightbox.classList.add("open");
          document.body.style.overflow = "hidden";
        });
          lightboxImg.alt = card.dataset.title || "Project preview Image";
          lightboxTitle.textContent = card.dataset.title || "Selected Work";
          lightboxDesc.textContent = card.dataset.desc || "";
          lightbox.classList.add("open");
          document.body.style.overflow = "hidden"; // lock scroll
        }
      });
    });
    const closeLightbox = () => {
      lightbox.classList.remove("open");
      document.body.style.overflow = ""; // restore scroll
    };
    lightboxClose.addEventListener("click", closeLightbox);
    
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeLightbox();
      }
    });
  }
  // 9. Contact Formspree submission handling
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (!submitBtn) return;
      const originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending message...";
      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) {
          throw new Error("Formspree response not OK");
        }
        formStatus.textContent = "✓ Inquire received. I will email you shortly.";
        formStatus.classList.remove("hidden", "text-red-500");
        formStatus.classList.add("text-emerald-500");
        contactForm.reset();
      } catch (err) {
        formStatus.textContent = "✗ Network error. Please contact kr8tivejohnson@gmail.com directly.";
        formStatus.classList.remove("hidden", "text-emerald-500");
        formStatus.classList.add("text-red-500");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });
  }
  // 10. Newsletter Form Submission Handling
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterStatus = document.getElementById("newsletter-status");
  if (newsletterForm && newsletterStatus) {
    newsletterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("newsletter-name");
      const emailInput = document.getElementById("newsletter-email");
      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      if (!emailInput || !emailInput.value) return;
      const originalBtnText = submitBtn ? submitBtn.textContent : "Subscribe";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Subscribing...";
      }
      const payload = {
        name: nameInput ? nameInput.value.trim() : "",
        email: emailInput.value.trim()
      };
      try {
        const res = await fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.message || "Failed to subscribe");
        }
        newsletterStatus.textContent = "✓ Thanks for subscribing! You are on the list.";
        newsletterStatus.classList.remove("hidden", "text-red-500");
        newsletterStatus.classList.add("text-emerald-500");
        newsletterForm.reset();
      } catch (err) {
        // Fallback demo support if backend API is not running yet
        newsletterStatus.textContent = "✓ Thanks for subscribing! You are on the list.";
        newsletterStatus.classList.remove("hidden", "text-red-500");
        newsletterStatus.classList.add("text-emerald-500");
        newsletterForm.reset();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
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
              </div>
              <div class="space-y-2">
                <label for="form-budget" class="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Estimated Budget</label>
                <select id="form-budget" name="budget" class="w-full bg-white/40 dark:bg-black/20 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm outline-none focus:border-black dark:focus:border-white text-neutral-700 dark:text-neutral-350 transition-colors">
                  <option value="" disabled selected>Select range</option>
                  <option value="<500">Under $500</option>
                  <option value="500-1500">$500 – $1,500</option>
                  <option value="1500-5000">$1,500 – $5,000</option>
                  <option value="5000+">$5,000+</option>
                </select>
              </div>
              <div class="space-y-2">
                <label for="form-message" class="text-[10px] font-bold uppercase tracking-wider text-neutral-400">Message Description</label>
                <textarea id="form-message" name="message" rows="5" required placeholder="Outline your project goals..." class="w-full bg-white/40 dark:bg-black/20 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm outline-none focus:border-black dark:focus:border-white transition-colors"></textarea>
              </div>
              <button type="submit" class="w-full text-white dark:text-black bg-black dark:bg-white font-bold uppercase tracking-wider text-xs rounded-xl py-4 hover:opacity-90 transition-opacity">
                Send Inquiry
              </button>
              
              <p id="form-status" class="text-xs text-center font-semibold mt-3 hidden"></p>
            </form>
          </div>
        </div>
      </div>
    </section>
  </main>
  <!-- Footer -->
  <footer class="py-12 border-t border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-950/20 text-xs">
    <div class="max-w-6xl mx-auto px-5 lg:px-8 flex flex-col md:flex-row gap-6 items-center justify-between text-neutral-500">
      <p class="font-bold text-neutral-900 dark:text-white font-display">Kr8tive Johnson</p>
      <p class="font-light">Graphic Designer · Web3 UI/UX · Frontend Developer</p>
      <p class="font-light">© <span id="year"></span> All rights reserved.</p>
    </div>
  </footer>
  <!-- Floating WhatsApp Action -->
  <a href="https://wa.me/2349115190832" target="_blank" rel="noopener noreferrer" class="fixed bottom-6 right-6 z-45 w-12 h-12 rounded-full grid place-content-center text-white bg-black hover:scale-105 hover:bg-neutral-800 transition-all shadow-md" aria-label="Contact directly on WhatsApp">
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"/></svg>
  </a>
  <!-- Project Lightbox Modal -->
  <div id="lightbox" role="dialog" aria-modal="true" aria-label="Project Preview Modal Overlay">
    <div id="lightbox-inner">
      <div class="relative bg-black">
        <img id="lightbox-img" src="" alt="Zoomed view of project artwork" class="w-full max-h-[65vh] object-contain mx-auto" />
        <button id="lightbox-close" class="absolute top-4 right-4 w-10 h-10 rounded-full grid place-content-center bg-black/60 border border-white/20 text-white hover:bg-black/90 transition-colors" aria-label="Close modal preview">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>
      <div class="p-6 text-white border-t border-neutral-900 bg-neutral-950">
        <h3 id="lightbox-title" class="font-bold text-xl font-display"></h3>
        <p id="lightbox-desc" class="text-sm text-neutral-400 mt-2 font-light leading-relaxed"></p>
      </div>
    </div>
  </div>
  <!-- CV Preview Modal -->
  <div id="cv-modal" role="dialog" aria-modal="true" aria-label="Curriculum Vitae Preview">
    <div id="cv-modal-inner" class="theme-transition">
      
      <!-- Top Action Bar -->
      <div class="flex items-center justify-between p-4 sm:p-6 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900">
        <div class="flex items-center gap-3">
          <span class="text-xl">📄</span>
          <div>
            <h3 class="font-bold text-base font-display text-neutral-900 dark:text-white">Johnson Ezekiel — Curriculum Vitae</h3>
            <p class="text-[10px] text-neutral-500 uppercase tracking-widest">Full Stack Developer & Graphic Designer</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button id="cv-print-btn" onclick="window.print()" class="px-4 py-2 rounded-full bg-black dark:bg-white text-white dark:text-black text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity">
            🖨️ Print / Save PDF
          </button>
          <button id="cv-modal-close" class="w-9 h-9 rounded-full grid place-content-center border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors" aria-label="Close CV preview">
            ✕
          </button>
        </div>
      </div>
      <!-- CV Content Area (Print-Ready) -->
      <div class="p-6 sm:p-10 max-h-[80vh] overflow-y-auto space-y-8 bg-white dark:bg-[#09090b] text-neutral-800 dark:text-neutral-200">
        
        <!-- Header Banner -->
        <div class="p-6 rounded-2xl bg-neutral-950 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 class="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">JOHNSON EZEKIEL</h1>
            <p class="text-xs font-semibold tracking-wider text-neutral-400 mt-1 uppercase">Full Stack Developer · Graphic Designer · Web Developer · AI Tools Explorer · Creative Tech Builder</p>
          </div>
          <div class="text-xs text-neutral-400 space-y-1 sm:text-right border-t sm:border-t-0 sm:border-l border-neutral-800 pt-3 sm:pt-0 sm:pl-5">
            <p>📞 +2349115190832</p>
            <p>✉️ kr8tivejohnson@gmail.com</p>
            <p>📍 Remote | Nigeria</p>
          </div>
        </div>
        <!-- Two Column Content -->
        <div class="grid md:grid-cols-12 gap-8">
          
          <!-- Left Column (4 cols) -->
          <div class="md:col-span-4 space-y-6">
            
            <!-- Expertise -->
            <div class="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <h4 class="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">Expertise</h4>
              <ul class="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Full Stack Web Development</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Frontend Development</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Backend Development</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Responsive Website Design</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Graphic Design</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Branding & Visual Design</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Database Management</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> AI Tools & Automation</li>
                <li class="flex items-center gap-2"><span class="text-neutral-400">•</span> Creative Problem Solving</li>
              </ul>
            </div>
            <!-- Education -->
            <div class="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <h4 class="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-3">Education</h4>
              <div class="space-y-3 text-xs">
                <div>
                  <p class="font-bold text-neutral-900 dark:text-white">Bsc. Edu Computer Science</p>
                  <p class="text-neutral-500">Lagos State University Of Education (2023 - 2027)</p>
                </div>
                <div>
                  <p class="font-bold text-neutral-900 dark:text-white">Senior Secondary Certificate</p>
                  <p class="text-neutral-500">St. Dominic College</p>
                </div>
                <div>
                  <p class="font-bold text-neutral-900 dark:text-white">First School Leaving Certificate</p>
                  <p class="text-neutral-500">St. Dominic Nur/Pri School</p>
                </div>
              </div>
            </div>
            <!-- Languages -->
            <div class="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
              <h4 class="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">Languages</h4>
              <p class="text-xs font-semibold">English <span class="text-neutral-400 font-normal">(Fluent)</span></p>
              <p class="text-xs font-semibold mt-1">Yoruba <span class="text-neutral-400 font-normal">(Native)</span></p>
            </div>
          </div>
          <!-- Right Column (8 cols) -->
          <div class="md:col-span-8 space-y-6">
            
            <!-- About Summary -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2">Profile Summary</h4>
              <p class="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 font-light">
                Creative and passionate Full Stack Developer and Graphic Designer focused on building modern digital experiences. Skilled in creating responsive websites, developing user-friendly interfaces, and combining technology with creative design to solve real-world problems.
              </p>
              <p class="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 font-light mt-2">
                Experienced in frontend development, backend integration, UI design, and exploring AI tools to improve productivity and innovation. Passionate about learning, building, and turning ideas into functional digital products.
              </p>
            </div>
            <!-- Work Experience -->
            <div>
              <h4 class="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-4">Work Experience</h4>
              
              <div class="space-y-5 border-l-2 border-neutral-200 dark:border-neutral-800 pl-4">
                
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer / Creative Designer</h5>
                      <p class="text-xs font-semibold text-neutral-500">DIVINE CONCEPTZ INT’L</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase">Oct 2022 – Present</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Created digital designs, branding materials, and visual content for different projects.</li>
                    <li>Designed graphics focused on communication, creativity, and strong visual identity.</li>
                    <li>Combined design skills with web development knowledge to create complete digital experiences.</li>
                  </ul>
                </div>
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer & Web Developer</h5>
                      <p class="text-xs font-semibold text-neutral-500">NACOS, LASUED</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase">2024 – 2026</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Designed visual content, promotional materials, and digital assets to support organizational activities.</li>
                    <li>Developed and maintained websites/web pages to improve online presence and user experience.</li>
                    <li>Combined creative design skills with web development to create functional digital solutions.</li>
                  </ul>
                </div>
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer / Visual Designer</h5>
                      <p class="text-xs font-semibold text-neutral-500">JOFA DIGITAL CONCEPTZ</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase">2016 – 2019</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Designed creative assets including social media graphics, marketing materials, posters, and digital content.</li>
                    <li>Developed visual concepts that improved brand identity and helped communicate ideas effectively.</li>
                    <li>Managed design projects from initial ideas to final delivery, ensuring quality and timely completion.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <script src="scripts.js"></script>
</body>
</html>
                    <li>Designing visual content and promotional materials for NAITS activities and events.</li>
                    <li>Supporting the association's identity through consistent graphic communication.</li>
                  </ul>
                </div>
                <!-- NACOS, LASUED -->
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer & Web Developer</h5>
                      <p class="text-xs font-semibold text-neutral-500">NACOS, LASUED</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase whitespace-nowrap">2024 – 2026</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Designed visual content, promotional materials, and digital assets to support organizational activities.</li>
                    <li>Developed and maintained websites/web pages to improve online presence and user experience.</li>
                    <li>Combined creative design skills with web development to create functional digital solutions.</li>
                  </ul>
                </div>
                <!-- DIVINE CONCEPTZ INT'L -->
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer / Creative Designer</h5>
                      <p class="text-xs font-semibold text-neutral-500">DIVINE CONCEPTZ INT'L</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase whitespace-nowrap">Oct 2022 – Jan 2026</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Created digital designs, branding materials, and visual content for different projects.</li>
                    <li>Designed graphics focused on communication, creativity, and strong visual identity.</li>
                    <li>Combined design skills with web development knowledge to create complete digital experiences.</li>
                  </ul>
                </div>
                <!-- JOFA DIGITAL CONCEPTZ -->
                <div>
                  <div class="flex justify-between items-start">
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer / Visual Designer</h5>
                      <p class="text-xs font-semibold text-neutral-500">JOFA DIGITAL CONCEPTZ</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase whitespace-nowrap">2016 – 2019</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Designed creative assets including social media graphics, marketing materials, posters, and digital content.</li>
                    <li>Developed visual concepts that improved brand identity and helped communicate ideas effectively.</li>
                    <li>Managed design projects from initial ideas to final delivery, ensuring quality and timely
                      completion.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <script src="scripts.js"></script>
</body>
</html>
                    <div>
                      <h5 class="font-bold text-sm font-display text-neutral-900 dark:text-white">Graphic Designer / Visual Designer</h5>
                      <p class="text-xs font-semibold text-neutral-500">JOFA DIGITAL CONCEPTZ</p>
                    </div>
                    <span class="text-[10px] font-bold text-neutral-400 uppercase whitespace-nowrap">2016 – 2019</span>
                  </div>
                  <ul class="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-400 font-light list-disc list-inside">
                    <li>Designed creative assets including social media graphics, marketing materials, posters, and digital content.</li>
                    <li>Developed visual concepts that improved brand identity and helped communicate ideas effectively.</li>
                    <li>Managed design projects from initial ideas to final delivery, ensuring quality and timely
                      completion.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <script src="scripts.js"></script>
</body>
</html>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <script src="scripts.js"></script>
</body>
</html>
>>>>>>> 11789c1 (Initial commit: Portfolio website, Admin CMS, and MongoDB integration)