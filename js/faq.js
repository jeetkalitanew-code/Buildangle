/**
 * FAQ accordion component.
 * Renders questions from data/faqs.js into any [data-faq-category] container,
 * then wires up expand/collapse behaviour for all .accordion-item elements.
 */
function renderFaqCategory(container) {
  const category = container.getAttribute("data-faq-category");
  const items = (typeof FAQS !== "undefined" && FAQS[category]) || [];

  container.innerHTML = items.map(function (item, index) {
    const panelId = "faq-" + category + "-" + index;
    return `
      <div class="accordion-item">
        <h3>
          <button type="button" class="accordion-trigger" aria-expanded="false" aria-controls="${panelId}">
            <span>${item.q}</span>
            <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
          </button>
        </h3>
        <div class="accordion-panel" id="${panelId}" role="region" hidden>
          <p>${item.a}</p>
        </div>
      </div>`;
  }).join("");
}

function initAccordions(scope) {
  (scope || document).querySelectorAll(".accordion-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const panelId = trigger.getAttribute("aria-controls");
      const panel = document.getElementById(panelId);
      const isOpen = trigger.getAttribute("aria-expanded") === "true";

      trigger.setAttribute("aria-expanded", String(!isOpen));
      if (panel) panel.hidden = isOpen;
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-faq-category]").forEach(function (container) {
    renderFaqCategory(container);
  });
  initAccordions(document);
});
