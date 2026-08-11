/**
 * General page initialisation: scroll-reveal animation, cookie notice,
 * enquiry modal open/close, and animated stat counters.
 * Respects prefers-reduced-motion throughout.
 */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach(function (el) { observer.observe(el); });
}

/* ---------- Stat counters ---------- */
function initStatCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length || REDUCED_MOTION) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute("data-counter"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      if (isNaN(target)) return;

      let current = 0;
      const step = Math.max(1, Math.round(target / 40));
      const tick = function () {
        current = Math.min(target, current + step);
        el.textContent = current + suffix;
        if (current < target) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(function (el) { observer.observe(el); });
}

/* ---------- Enquiry modal ---------- */
function initModal() {
  const modal = document.getElementById("enquiryModal");
  if (!modal) return;
  let lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const firstField = modal.querySelector("input, select, textarea");
    if (firstField) firstField.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
    btn.addEventListener("click", openModal);
  });
  modal.querySelectorAll("[data-close-modal]").forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Basic focus trap.
  modal.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    const focusable = modal.querySelectorAll('button, input, select, textarea, [href]');
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/* ---------- Cookie notice ---------- */
function initCookieNotice() {
  const notice = document.getElementById("cookieNotice");
  if (!notice) return;

  let choiceMade = false;
  try {
    choiceMade = localStorage.getItem("ba_cookie_choice");
  } catch (e) {
    choiceMade = null; // localStorage unavailable — skip persistence, still show once per session
  }

  if (!choiceMade) {
    window.setTimeout(function () { notice.hidden = false; }, 800);
  }

  function setChoice(value) {
    notice.hidden = true;
    try { localStorage.setItem("ba_cookie_choice", value); } catch (e) { /* ignore */ }
  }

  const acceptBtn = document.getElementById("cookieAccept");
  const rejectBtn = document.getElementById("cookieReject");
  if (acceptBtn) acceptBtn.addEventListener("click", function () { setChoice("accepted"); });
  if (rejectBtn) rejectBtn.addEventListener("click", function () { setChoice("rejected"); });
}

document.addEventListener("DOMContentLoaded", initScrollReveal);
document.addEventListener("DOMContentLoaded", initStatCounters);
document.addEventListener("partials:ready", initModal);
document.addEventListener("partials:ready", initCookieNotice);
