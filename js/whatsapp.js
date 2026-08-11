/**
 * Wires up every WhatsApp touchpoint on a page to a single number (CONFIG.whatsapp)
 * with a context-appropriate pre-filled message.
 *
 * Usage:
 *   <a data-whatsapp="Hello, I need assistance regarding a government tender.">Chat on WhatsApp</a>
 *   <button data-whatsapp>Talk to us</button>  -- falls back to the page-level message
 *
 * The page-level default message is read from <body data-whatsapp-message="...">.
 */
document.addEventListener("DOMContentLoaded", function () {
  const pageMessage = document.body.getAttribute("data-whatsapp-message");

  document.querySelectorAll("[data-whatsapp]").forEach(function (el) {
    const customMessage = el.getAttribute("data-whatsapp");
    const link = getWhatsAppLink(customMessage || pageMessage);

    if (el.tagName === "A") {
      el.href = link;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      el.addEventListener("click", function () {
        window.open(link, "_blank", "noopener");
      });
    }
  });
});
