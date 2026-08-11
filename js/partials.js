/**
 * Injects shared UI regions (header, footer, floating actions, enquiry modal,
 * cookie notice) into every page from a single template, so navigation and
 * footer content only need to be edited in one place.
 *
 * Host pages provide empty containers:
 *   <div id="site-header"></div> ... <div id="site-footer"></div>
 */

function currentPage() {
  const path = window.location.pathname.split("/").pop();
  return path === "" ? "index.html" : path;
}

function buildHeader() {
  const page = currentPage();
  const isActive = (file) => (page === file ? ' aria-current="page" class="active"' : "");

  return `
  <div class="container header-inner">
    <a href="index.html" class="logo" aria-label="${CONFIG.companyName} home">
      <span class="logo-mark">BA</span>
      <span class="logo-text">${CONFIG.companyName}</span>
    </a>

    <nav class="main-nav" id="mainNav" aria-label="Primary">
      <ul class="nav-list">
        <li><a href="index.html"${isActive("index.html")}>Home</a></li>
        <li class="has-dropdown">
          <button type="button" class="nav-link dropdown-toggle" aria-expanded="false" aria-controls="dropdown-business">
            Business Solutions <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
          </button>
          <ul class="dropdown-menu" id="dropdown-business">
            <li><a href="consultancy.html">Business Consultancy</a></li>
            <li><a href="government-tender.html">Government Tender</a></li>
            <li><a href="gem-services.html">GeM Services</a></li>
            <li><a href="compliance.html">Compliance &amp; Tax</a></li>
            <li><a href="registrations.html">Registrations &amp; Licenses</a></li>
          </ul>
        </li>
        <li class="has-dropdown">
          <button type="button" class="nav-link dropdown-toggle" aria-expanded="false" aria-controls="dropdown-insurance">
            Insurance <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
          </button>
          <ul class="dropdown-menu" id="dropdown-insurance">
            <li><a href="insurance.html">Insurance Overview</a></li>
            <li><a href="life-insurance.html">Life Insurance</a></li>
            <li><a href="health-insurance.html">Health Insurance</a></li>
            <li><a href="motor-insurance.html">Motor Insurance</a></li>
            <li><a href="general-insurance.html">General Insurance</a></li>
            <li><a href="business-insurance.html">Business Insurance</a></li>
          </ul>
        </li>
        <li><a href="government-tender.html"${isActive("government-tender.html")}>Government Tender</a></li>
        <li><a href="about.html"${isActive("about.html")}>About</a></li>
        <li><a href="blog.html"${isActive("blog.html") || isActive("blog-single.html")}>Resources</a></li>
        <li><a href="contact.html"${isActive("contact.html")}>Contact</a></li>
      </ul>
    </nav>

    <div class="header-actions">
      <a href="${getCallLink()}" class="icon-btn" aria-label="Call ${CONFIG.companyName}"><i class="fa-solid fa-phone" aria-hidden="true"></i></a>
      <button type="button" class="btn btn-primary btn-sm" data-open-modal>Get Consultation</button>
      <button type="button" class="hamburger" id="hamburgerBtn" aria-label="Open menu" aria-expanded="false" aria-controls="mainNav">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>`;
}

function buildFooter() {
  return `
  <div class="container footer-grid">
    <div class="footer-col footer-about">
      <a href="index.html" class="logo logo-footer" aria-label="${CONFIG.companyName} home">
        <span class="logo-mark">BA</span>
        <span class="logo-text">${CONFIG.companyName}</span>
      </a>
      <p>Business consultancy, government tender and insurance assistance based in ${CONFIG.address.city}, ${CONFIG.address.state}.</p>
      <div class="social-icons">
        <a href="${CONFIG.social.facebook}" aria-label="Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
        <a href="${CONFIG.social.instagram}" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a>
        <a href="${CONFIG.social.linkedin}" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
        <a href="${CONFIG.social.twitter}" aria-label="Twitter"><i class="fa-brands fa-x-twitter" aria-hidden="true"></i></a>
      </div>
    </div>

    <div class="footer-col">
      <h3>Company</h3>
      <ul>
        <li><a href="about.html">About</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="contact.html">Careers</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>Business Solutions</h3>
      <ul>
        <li><a href="consultancy.html">Consultancy</a></li>
        <li><a href="government-tender.html">Government Tender</a></li>
        <li><a href="gem-services.html">GeM Services</a></li>
        <li><a href="compliance.html">Compliance</a></li>
        <li><a href="registrations.html">Registrations</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>Insurance</h3>
      <ul>
        <li><a href="life-insurance.html">Life</a></li>
        <li><a href="health-insurance.html">Health</a></li>
        <li><a href="motor-insurance.html">Motor</a></li>
        <li><a href="general-insurance.html">General</a></li>
        <li><a href="business-insurance.html">Business</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>Contact</h3>
      <ul class="footer-contact">
        <li><a href="${getCallLink()}"><i class="fa-solid fa-phone" aria-hidden="true"></i> ${CONFIG.phoneDisplay}</a></li>
        <li><a href="${getWhatsAppLink()}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i> WhatsApp</a></li>
        <li><a href="${getEmailLink()}"><i class="fa-solid fa-envelope" aria-hidden="true"></i> ${CONFIG.email}</a></li>
        <li><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${CONFIG.address.city}, ${CONFIG.address.state}, ${CONFIG.address.country}</li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="container footer-bottom-inner">
      <p>&copy; ${CONFIG.year} ${CONFIG.companyName}. All Rights Reserved.</p>
      <ul class="footer-legal">
        <li><a href="privacy-policy.html">Privacy Policy</a></li>
        <li><a href="terms.html">Terms &amp; Conditions</a></li>
        <li><a href="disclaimer.html">Disclaimer</a></li>
      </ul>
    </div>
  </div>`;
}

function buildFloatingActions() {
  const message = document.body.getAttribute("data-whatsapp-message") ||
    "Hello, I would like to know more about Build Angle's services.";
  return `
  <a class="whatsapp-float" href="${getWhatsAppLink(message)}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
    <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
  </a>
  <button type="button" class="back-to-top" id="backToTop" aria-label="Back to top">
    <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
  </button>
  <div class="mobile-action-bar" role="navigation" aria-label="Quick actions">
    <a href="${getCallLink()}"><i class="fa-solid fa-phone" aria-hidden="true"></i><span>Call</span></a>
    <a href="${getWhatsAppLink(message)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i><span>WhatsApp</span></a>
    <button type="button" data-open-modal><i class="fa-solid fa-comment-dots" aria-hidden="true"></i><span>Enquire</span></button>
  </div>`;
}

function buildModal() {
  return `
  <div class="modal-overlay" id="enquiryModal" hidden>
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="enquiryModalTitle">
      <button type="button" class="modal-close" data-close-modal aria-label="Close dialog">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
      <h2 id="enquiryModalTitle">Get Consultation</h2>
      <p class="modal-sub">Tell us what you need help with and our team will reach out.</p>
      <form id="enquiryForm" class="site-form" novalidate>
        <div class="form-group">
          <label for="modalName">Name <span aria-hidden="true">*</span></label>
          <input type="text" id="modalName" name="name" required autocomplete="name">
          <span class="form-error" id="modalNameError"></span>
        </div>
        <div class="form-group">
          <label for="modalMobile">Mobile <span aria-hidden="true">*</span></label>
          <input type="tel" id="modalMobile" name="mobile" required autocomplete="tel" inputmode="numeric">
          <span class="form-error" id="modalMobileError"></span>
        </div>
        <div class="form-group">
          <label for="modalEmail">Email</label>
          <input type="email" id="modalEmail" name="email" autocomplete="email">
          <span class="form-error" id="modalEmailError"></span>
        </div>
        <div class="form-group">
          <label for="modalService">Service Required <span aria-hidden="true">*</span></label>
          <select id="modalService" name="service" required>
            <option value="">Select a service</option>
            <option>Business Consultancy</option>
            <option>Government Tender</option>
            <option>GeM Services</option>
            <option>GST</option>
            <option>EPFO</option>
            <option>ESIC</option>
            <option>Income Tax</option>
            <option>Registration</option>
            <option>Compliance</option>
            <option>Insurance</option>
            <option>Other</option>
          </select>
          <span class="form-error" id="modalServiceError"></span>
        </div>
        <div class="form-group">
          <label for="modalMessage">Message</label>
          <textarea id="modalMessage" name="message" rows="3"></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-block">Submit Enquiry</button>
        <p class="form-success" id="modalSuccess" role="status" hidden>Thank you. Our team will contact you shortly.</p>
      </form>
    </div>
  </div>`;
}

function buildCookieNotice() {
  return `
  <div class="cookie-notice" id="cookieNotice" hidden>
    <p>We use limited cookies to improve your experience on this site. See our <a href="privacy-policy.html">Privacy Policy</a> for details.</p>
    <div class="cookie-actions">
      <button type="button" class="btn btn-outline btn-sm" id="cookieReject">Reject</button>
      <button type="button" class="btn btn-primary btn-sm" id="cookieAccept">Accept</button>
    </div>
  </div>`;
}

document.addEventListener("DOMContentLoaded", function () {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");

  if (headerEl) headerEl.innerHTML = buildHeader();
  if (footerEl) footerEl.innerHTML = buildFooter();

  document.body.insertAdjacentHTML("beforeend", buildFloatingActions());
  document.body.insertAdjacentHTML("beforeend", buildModal());
  document.body.insertAdjacentHTML("beforeend", buildCookieNotice());

  document.dispatchEvent(new CustomEvent("partials:ready"));
});
