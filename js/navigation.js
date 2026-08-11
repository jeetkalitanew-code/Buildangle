/**
 * Header behaviour: sticky transition, mobile hamburger menu,
 * keyboard-accessible dropdowns, and the back-to-top button.
 */
document.addEventListener("partials:ready", function () {
  const header = document.getElementById("site-header") || document.querySelector(".site-header");
  const hamburger = document.getElementById("hamburgerBtn");
  const mainNav = document.getElementById("mainNav");
  const dropdownToggles = document.querySelectorAll(".dropdown-toggle");

  // Sticky header shadow/solid state on scroll.
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle.
  if (hamburger && mainNav) {
    hamburger.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("is-open");
      hamburger.classList.toggle("is-open", isOpen);
      hamburger.setAttribute("aria-expanded", String(isOpen));
      document.body.classList.toggle("nav-open", isOpen);
    });
  }

  // Dropdowns: click-toggle (works for touch + mobile accordion + desktop click),
  // plus hover-open on non-touch pointers for a smoother desktop feel.
  dropdownToggles.forEach(function (toggle) {
    const parent = toggle.closest(".has-dropdown");
    const menu = parent ? parent.querySelector(".dropdown-menu") : null;
    if (!menu) return;

    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      const isOpen = parent.classList.contains("is-open");
      closeAllDropdowns();
      if (!isOpen) {
        parent.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });

    parent.addEventListener("mouseenter", function () {
      if (window.matchMedia("(hover: hover)").matches && window.innerWidth > 900) {
        closeAllDropdowns();
        parent.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
    parent.addEventListener("mouseleave", function () {
      if (window.matchMedia("(hover: hover)").matches && window.innerWidth > 900) {
        parent.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  function closeAllDropdowns() {
    document.querySelectorAll(".has-dropdown.is-open").forEach(function (el) {
      el.classList.remove("is-open");
      const btn = el.querySelector(".dropdown-toggle");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  // Close menu/dropdowns with Escape, and when clicking outside.
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns();
      if (mainNav && mainNav.classList.contains("is-open") && window.innerWidth <= 900) {
        mainNav.classList.remove("is-open");
        hamburger.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
        hamburger.focus();
      }
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) closeAllDropdowns();
  });

  // Close mobile menu when a plain nav link is followed.
  if (mainNav) {
    mainNav.querySelectorAll(".nav-list > li > a").forEach(function (link) {
      link.addEventListener("click", function () {
        mainNav.classList.remove("is-open");
        if (hamburger) {
          hamburger.classList.remove("is-open");
          hamburger.setAttribute("aria-expanded", "false");
        }
        document.body.classList.remove("nav-open");
      });
    });
  }

  // Back to top button.
  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", function () {
      backToTop.classList.toggle("is-visible", window.scrollY > 500);
    }, { passive: true });

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  // Smooth scroll for in-page anchor links.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      const id = link.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });
  });
});
