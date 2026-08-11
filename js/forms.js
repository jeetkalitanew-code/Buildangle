/**
 * Front-end validation and fake-submit handling for every form on the site.
 *
 * NOTE: There is no backend yet. Each handler validates the input, then
 * simulates a successful submission and shows a confirmation message.
 * When a backend is available, replace the `simulateSubmit` body with a
 * real request, e.g.:
 *
 *   fetch("/api/enquiries", {
 *     method: "POST",
 *     headers: { "Content-Type": "application/json" },
 *     body: JSON.stringify(enquiry)
 *   })
 *
 * Enquiry objects follow the shape documented in README.md / data model:
 * { id, name, company, phone, email, service, category, message, sourcePage, createdAt, status }
 */

const INDIA_MOBILE_REGEX = /^[6-9]\d{9}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function digitsOnly(value) {
  const digits = (value || "").replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2); // +91 country code
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1); // leading trunk 0
  return digits.slice(-10);
}

function setFieldError(input, message) {
  const errorEl = document.getElementById(input.id + "Error");
  if (errorEl) errorEl.textContent = message || "";
  input.classList.toggle("has-error", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(input) {
  const value = input.value.trim();
  const type = input.getAttribute("data-validate") || input.type;

  if (input.hasAttribute("required") && !value) {
    setFieldError(input, "This field is required.");
    return false;
  }

  if (type === "tel" || input.name === "mobile" || input.name === "phone") {
    if (value && !INDIA_MOBILE_REGEX.test(digitsOnly(value))) {
      setFieldError(input, "Please enter a valid 10-digit mobile number.");
      return false;
    }
  }

  if (type === "email" || input.name === "email") {
    if (value && !EMAIL_REGEX.test(value)) {
      setFieldError(input, "Please enter a valid email address.");
      return false;
    }
  }

  setFieldError(input, "");
  return true;
}

function buildEnquiryPayload(form) {
  const data = new FormData(form);
  const enquiry = {
    id: "enq_" + Date.now(),
    sourcePage: window.location.pathname.split("/").pop() || "index.html",
    createdAt: new Date().toISOString(),
    status: "New"
  };
  data.forEach(function (value, key) {
    if (value instanceof File) {
      enquiry[key] = value.name || null;
    } else {
      enquiry[key] = value;
    }
  });
  return enquiry;
}

function initForm(form) {
  const submitBtn = form.querySelector('[type="submit"]');
  const successEl = form.querySelector(".form-success");
  let isSubmitting = false;

  const requiredInputs = form.querySelectorAll("input, select, textarea");
  requiredInputs.forEach(function (input) {
    input.addEventListener("blur", function () {
      if (input.value.trim()) validateField(input);
    });
    input.addEventListener("input", function () {
      if (input.classList.contains("has-error")) validateField(input);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (isSubmitting) return; // guard against duplicate submissions

    let isValid = true;
    requiredInputs.forEach(function (input) {
      if (input.type === "file") return;
      if (!validateField(input)) isValid = false;
    });

    if (!isValid) {
      const firstError = form.querySelector(".has-error");
      if (firstError) firstError.focus();
      return;
    }

    isSubmitting = true;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.dataset.originalText = submitBtn.dataset.originalText || submitBtn.textContent;
      submitBtn.textContent = "Submitting...";
    }

    const enquiry = buildEnquiryPayload(form);
    // TODO (backend): POST `enquiry` to /api/enquiries once an API is available.
    console.info("Enquiry captured (frontend only — no backend connected yet):", enquiry);

    window.setTimeout(function () {
      if (successEl) {
        successEl.hidden = false;
        successEl.focus && successEl.focus();
      }
      form.reset();
      requiredInputs.forEach(function (input) { setFieldError(input, ""); });

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = submitBtn.dataset.originalText;
      }
      isSubmitting = false;
    }, 600);
  });
}

function initAllForms() {
  document.querySelectorAll(".site-form").forEach(initForm);
}

document.addEventListener("DOMContentLoaded", initAllForms);
// The enquiry modal form is injected later by partials.js, so bind it separately.
document.addEventListener("partials:ready", function () {
  const modalForm = document.getElementById("enquiryForm");
  if (modalForm) initForm(modalForm);
});
