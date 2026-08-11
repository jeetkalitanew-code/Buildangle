# Build Angle — Website

A static, multi-page corporate website for **Build Angle** (buildangle.in), a Guwahati, Assam based
company offering two distinct service divisions:

1. **Business Solutions** — consultancy, government tender & e-tendering, GeM services, GST/tax,
   EPFO/ESIC, registrations & licenses, audit and regulatory compliance.
2. **Insurance Solutions** — life, health, motor, general and business insurance guidance/enquiry
   assistance (a separate vertical, visually distinct but on the same brand).

Built with plain **HTML5, CSS3 and vanilla JavaScript** — no build step, no framework. It can be
deployed to any static/shared host as-is.

## Project structure

```
project/
├── index.html, business.html, consultancy.html, government-tender.html,
│   gem-services.html, compliance.html, registrations.html      → Business Solutions pages
├── insurance.html, life-insurance.html, health-insurance.html,
│   motor-insurance.html, general-insurance.html,
│   business-insurance.html                                     → Insurance pages
├── about.html, contact.html, blog.html, blog-single.html,
│   privacy-policy.html, terms.html, disclaimer.html, 404.html  → Company / utility pages
│
├── css/
│   ├── style.css          → design tokens, reset, typography, layout, header, hero, footer
│   ├── components.css     → cards, forms, modal, accordion, blog, CTA banners, etc.
│   └── responsive.css     → breakpoints (1920 → 320px)
│
├── js/
│   ├── config.js          → single source of truth for company name, phone, WhatsApp, email, address
│   ├── partials.js        → injects header/footer/modal/floating actions from one template
│   ├── navigation.js      → sticky header, mobile menu, dropdowns, back-to-top
│   ├── whatsapp.js        → wires every [data-whatsapp] element to a pre-filled wa.me link
│   ├── forms.js           → shared validation + fake-submit handling for every form
│   ├── faq.js             → renders + drives the FAQ accordions
│   └── main.js             → scroll-reveal, stat counters, modal open/close, cookie notice
│
├── data/
│   ├── services.js        → Business Solutions service catalogue + tender process steps
│   ├── insurance.js       → Insurance category catalogue
│   ├── faqs.js            → FAQ content grouped by topic (consultancy/tender/gem/compliance/insurance)
│   └── blog-posts.js      → Sample/placeholder blog articles
│
├── assets/
│   ├── logos/favicon.svg  → SVG mark used as the site favicon/logo placeholder
│   ├── icons/              → reserved for custom icon assets (Font Awesome is loaded via CDN)
│   └── images/              → reserved for photography; the site currently uses CSS/SVG in place
│                               of raster images so nothing ships broken
│
└── README.md
```

## Editing company details

All contact information (phone, WhatsApp, email, address, business hours, social links, and the
placeholder trust statistics) lives in **`js/config.js`**. Change it there once — the header, footer,
contact page, WhatsApp buttons and structured data all read from the same object.

Search the codebase for square-bracket placeholders such as `[Office Address Line 1]` and
`[PIN CODE]` and replace them with verified details before going live. Do **not** invent
registration numbers, licenses, IRDAI/insurance intermediary details, client names, testimonials,
or statistics — the placeholders are intentionally left blank/marked until the company supplies
verified information (see `disclaimer.html`).

## How the shared header/footer work

Every page has two empty landmarks:

```html
<header id="site-header" class="site-header"></header>
...
<footer id="site-footer" class="site-footer"></footer>
```

`js/partials.js` fills these in from a single template on `DOMContentLoaded`, along with the
floating WhatsApp button, back-to-top button, mobile sticky action bar, enquiry modal, and cookie
notice. This keeps navigation and footer content in exactly one place. If you'd rather have fully
static, JS-independent markup (e.g. for stricter no-JS SEO requirements), the generated HTML in
`buildHeader()` / `buildFooter()` can be copy-pasted into each page and the script call removed.

## Forms & backend integration

There is **no backend yet**. `js/forms.js` validates every form (name, 10-digit Indian mobile,
email, required fields) and then simulates a successful submission, logging the captured enquiry
object to the console. Each form submit handler is commented with the intended API call, e.g.:

```js
// TODO (backend): POST `enquiry` to /api/enquiries once an API is available.
```

Enquiry objects follow this shape (see `js/forms.js` → `buildEnquiryPayload`):

```js
{
  id, name, company, phone, email, service, category, message,
  sourcePage, createdAt, status // New | Contacted | In Progress | Completed | Closed
}
```

Insurance enquiries additionally carry `insuranceType`, `currentPolicy`, `renewalRequired`, and
`preferredContactMethod` (see `insurance.html`'s form fields).

To connect a real backend: point each form's fetch call at your API, and consider a small
admin panel that can manage enquiries, services, insurance categories, blog posts, testimonials,
and FAQs — the `data/*.js` files are already structured so they could be swapped for API responses
with no change to the page templates.

## Local development

No build tooling is required. Serve the folder with any static file server, for example:

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then open `http://localhost:8080/index.html`.

## Deployment

Upload the entire project folder to any static or shared hosting provider (cPanel/shared hosting,
Netlify, Vercel static hosting, GitHub Pages, S3, etc.) — there is nothing to compile. Point the
web root at this folder so `index.html` is served at `/`.

Before going live:

1. Replace every `[PLACEHOLDER]`-style value (address line, PIN code, social links, og:image if
   you add one, structured data details).
2. Replace placeholder testimonials, statistics and blog articles with verified, real content.
3. Confirm the insurance regulatory disclaimer (`insurance.html`, `disclaimer.html`) reflects
   Build Angle's actual legal status — add intermediary/registration details only if accurate.
4. Wire up the forms to a real backend/API endpoint.
5. Add a real Google Maps embed in place of the placeholder block on `contact.html`.

## Notes on design decisions

- **No raster images**: to avoid shipping broken `<img>` references, visual interest is created
  with CSS gradients, SVG, and icon typography (Font Awesome, loaded via CDN) instead of stock
  photography placeholders. Swap in real photography under `assets/images/` when available.
- **Two-vertical color system**: Business Solutions uses a navy/teal palette; Insurance uses a
  softer amber/terracotta accent (see CSS variables `--accent` vs `--insurance` in
  `css/style.css`) so the insurance vertical reads as a distinct but related brand experience.
- **Accessibility**: skip-to-content link, keyboard-operable dropdowns/menu/modal/accordion,
  visible focus states, labeled form fields with inline error messages, and `prefers-reduced-motion`
  support throughout.
