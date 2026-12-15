/* ==========================================================================
   Alanis Cruz | Product Designer — Motion & Interactions
   Faithful pure-JS replica of Framer Motion behaviors
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  initMobileMenu();
  initCaseCursor();
  initStickyEndorsements();
  initCopyEmail();
  initScrollReveal();
  initActiveToggles();
  initHeaderActiveLinks();
  initHeaderAutoHide();
  initLanguageSwitch();

  // Render Feather Icons across page and dynamic elements
  if (window.feather) {
    feather.replace({ "stroke-width": 1.8 });
  }
});

/**
 * Header Link Active/Clicked State on Navigation
 */
function initHeaderActiveLinks() {
  const headerLinks = document.querySelectorAll(".site-header .header-body .header-link");
  const headerBtn = document.querySelector(".site-header .header-btn");

  if (!headerLinks.length) return;

  headerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      headerLinks.forEach((l) => l.classList.remove("is-clicked"));
      link.classList.add("is-clicked");
      if (headerBtn) headerBtn.classList.remove("is-active");
    });
  });

  if (headerBtn) {
    headerBtn.addEventListener("click", () => {
      headerLinks.forEach((l) => l.classList.remove("is-clicked"));
      headerBtn.classList.add("is-active");
    });
  }
}

/**
 * Click-Toggle Active State (e.g., Header Button)
 */
function initActiveToggles() {
  const toggles = document.querySelectorAll("[data-toggle-active]");
  if (!toggles.length) return;

  toggles.forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.getAttribute("href")?.startsWith("#")) {
        e.preventDefault();
      }
      const isActive = el.classList.toggle("is-active");
      el.setAttribute("aria-pressed", String(isActive));
    });
  });
}

/**
 * Pill Tabs with Sliding Active Indicator (Framer Motion layoutId style)
 */
function initTabs() {
  const tabsNav = document.querySelector(".tabs-nav");
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  const tabPanels = document.querySelectorAll("[data-tab-panel]");

  if (!tabsNav || !tabButtons.length) return;

  let indicator = tabsNav.querySelector(".tabs-indicator");
  if (!indicator) {
    indicator = document.createElement("span");
    indicator.className = "tabs-indicator";
    indicator.setAttribute("aria-hidden", "true");
    tabsNav.prepend(indicator);
  }

  const moveIndicator = (btn, instant = false) => {
    if (!btn) return;
    if (instant) {
      indicator.style.transition = "none";
    }
    const offsetLeft = btn.offsetLeft - 6;
    indicator.style.width = `${btn.offsetWidth}px`;
    indicator.style.transform = `translate3d(${offsetLeft}px, 0, 0)`;

    if (instant) {
      indicator.getBoundingClientRect();
      indicator.style.transition = "";
    }
  };

  const activeBtn = tabsNav.querySelector(".tab-btn.is-active") || tabButtons[0];
  requestAnimationFrame(() => moveIndicator(activeBtn, true));

  window.addEventListener("resize", () => {
    const current = tabsNav.querySelector(".tab-btn.is-active");
    moveIndicator(current, true);
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab-target");

      tabButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      moveIndicator(btn, false);

      tabPanels.forEach((panel) => {
        const match = panel.getAttribute("data-tab-panel") === target;
        panel.classList.toggle("is-active", match);
      });
    });
  });
}

/**
 * Custom Floating Pill Cursor ("VER CASE") on Project Cards
 */
function initCaseCursor() {
  const cards = document.querySelectorAll(".project-card");
  if (!cards.length || !window.matchMedia("(pointer: fine)").matches) return;

  const cursor = document.createElement("div");
  cursor.className = "case-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = `
    <i data-feather="star" aria-hidden="true"></i>
    <span class="case-cursor__label" data-i18n="cursor.viewCase">VER CASE</span>
  `;
  document.body.appendChild(cursor);

  let targetX = -999;
  let targetY = -999;
  let currentX = -999;
  let currentY = -999;
  let visible = false;
  let rafId = null;

  const animate = () => {
    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    const scale = visible ? 1 : 0.65;
    cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) scale(${scale})`;

    if (visible || Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = null;
    }
  };

  cards.forEach((card) => {
    card.addEventListener("mouseenter", (e) => {
      visible = true;
      targetX = e.clientX;
      targetY = e.clientY;
      if (currentX < -500) {
        currentX = targetX;
        currentY = targetY;
      }
      cursor.classList.add("is-visible");
      if (!rafId) rafId = requestAnimationFrame(animate);
    });

    card.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(animate);
    });

    card.addEventListener("mouseleave", () => {
      visible = false;
      cursor.classList.remove("is-visible");
    });
  });
}

/**
 * Sticky Vertical-to-Horizontal Scroll for Testimonials (Desktop)
 * + Button Carousel Fallback (Tablet / Mobile)
 */
function initStickyEndorsements() {
  const wrap = document.querySelector("[data-endorsements-sticky-wrap]");
  const sticky = document.querySelector("[data-endorsements-sticky]");
  const track = document.querySelector("[data-endorsements-track]");
  const prevBtn = document.querySelector("[data-carousel-prev]");
  const nextBtn = document.querySelector("[data-carousel-next]");

  if (!track) return;

  // Mobile/Tablet button controls
  const getStep = () => {
    const firstCard = track.querySelector(".endorsement-card");
    return firstCard ? firstCard.offsetWidth + 28 : 520;
  };

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      track.scrollBy({ left: -getStep(), behavior: "smooth" });
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      track.scrollBy({ left: getStep(), behavior: "smooth" });
    });
  }

  if (!wrap || !sticky) return;

  let ticking = false;

  const updateHorizontalScroll = () => {
    ticking = false;
    if (window.innerWidth <= 900) {
      track.style.transform = "";
      return;
    }

    const wrapRect = wrap.getBoundingClientRect();
    const scrollableDistance = wrap.offsetHeight - sticky.offsetHeight;
    if (scrollableDistance <= 0) return;

    const progress = Math.min(1, Math.max(0, -wrapRect.top / scrollableDistance));
    const container = sticky.querySelector(".container");
    const visibleWidth = container
      ? container.clientWidth - parseFloat(getComputedStyle(container).paddingLeft) * 2
      : window.innerWidth - 160;
    const maxShift = Math.max(0, track.scrollWidth - visibleWidth);

    const translateX = -(progress * maxShift);
    track.style.transform = `translate3d(${translateX.toFixed(2)}px, 0, 0)`;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateHorizontalScroll);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", updateHorizontalScroll);
  updateHorizontalScroll();
}

/**
 * Mobile Navigation Drawer
 */
function initMobileMenu() {
  const toggle = document.querySelector("[data-mobile-toggle]");
  const drawer = document.querySelector("[data-mobile-drawer]");

  if (!toggle || !drawer) return;

  toggle.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  drawer.querySelectorAll("a:not([data-copy-email])").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (e) => {
    if (!drawer.contains(e.target) && !toggle.contains(e.target)) {
      drawer.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Copy Email to Clipboard + Expanding Pill Feedback + Toast
 */
function initCopyEmail() {
  const emailTriggers = document.querySelectorAll("[data-copy-email]");
  const toast = document.getElementById("toast");

  if (!emailTriggers.length) return;

  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  };

  emailTriggers.forEach((el) => {
    el.addEventListener("click", (e) => {
      const email = el.getAttribute("data-copy-email");
      if (!email) return;

      const labelEl = el.querySelector(".nav-mail-label");

      if (navigator.clipboard && window.isSecureContext) {
        e.preventDefault();
        navigator.clipboard
          .writeText(email)
          .then(() => {
            const dict = (window.PORTFOLIO_I18N && window.PORTFOLIO_I18N[document.documentElement.dataset.lang || "pt"]) || {};
            showToast((dict["toast.emailCopied"] || "E-mail copiado: ") + email);
            if (labelEl) {
              const original = dict["nav.copy"] || labelEl.textContent;
              labelEl.textContent = dict["nav.copied"] || "Copiado!";
              setTimeout(() => {
                const curDict = (window.PORTFOLIO_I18N && window.PORTFOLIO_I18N[document.documentElement.dataset.lang || "pt"]) || {};
                labelEl.textContent = curDict["nav.copy"] || original;
              }, 2000);
            }
          })
          .catch(() => {
            window.location.href = "mailto:" + email;
          });
      }
    });
  });
}

/**
 * Directional Spring Scroll Reveal (whileInView, once: true)
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) return;

  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Auto-hide floating header on scroll down, reveal smoothly on scroll up
 */
function initHeaderAutoHide() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const mobileDrawer = document.querySelector("[data-mobile-drawer]");
  let lastScrollY = window.scrollY;
  let ticking = false;
  const threshold = 8;

  const update = () => {
    const currentScrollY = Math.max(0, window.scrollY);
    const isDrawerOpen = mobileDrawer && mobileDrawer.classList.contains("is-open");

    if (currentScrollY <= 80 || isDrawerOpen) {
      header.classList.remove("is-hidden");
      lastScrollY = currentScrollY;
    } else if (currentScrollY > lastScrollY + threshold) {
      header.classList.add("is-hidden");
      lastScrollY = currentScrollY;
    } else if (currentScrollY < lastScrollY - threshold) {
      header.classList.remove("is-hidden");
      lastScrollY = currentScrollY;
    }

    ticking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

/**
 * Header Language Switcher (PT / ENG) with i18n text replacement
 */
function initLanguageSwitch() {
  const buttons = document.querySelectorAll(".header-lang-btn");
  if (!buttons.length) return;

  const applyTranslations = (lang) => {
    const dict = window.PORTFOLIO_I18N && window.PORTFOLIO_I18N[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-href]").forEach((el) => {
      const key = el.getAttribute("data-i18n-href");
      if (key && dict[key] !== undefined) {
        el.setAttribute("href", dict[key]);
      }
    });

    const cursorLabel = document.querySelector(".case-cursor__label");
    if (cursorLabel && dict["cursor.viewCase"]) {
      cursorLabel.textContent = dict["cursor.viewCase"];
    }

    // Recalculate sliding tab indicator after text width changes
    window.dispatchEvent(new Event("resize"));
  };

  const setLang = (lang) => {
    const normalized = lang === "en" ? "en" : "pt";
    buttons.forEach((btn) => {
      const active = btn.getAttribute("data-lang") === normalized;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.documentElement.lang = normalized === "en" ? "en" : "pt-BR";
    document.documentElement.dataset.lang = normalized;
    applyTranslations(normalized);
    try {
      localStorage.setItem("portfolio-lang", normalized);
    } catch (_) {}
  };

  let saved = "pt";
  try {
    saved = localStorage.getItem("portfolio-lang") || "pt";
  } catch (_) {}
  setLang(saved);

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) setLang(lang);
    });
  });
}
