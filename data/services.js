/**
 * Business Solutions service catalogue.
 * Consumed by index.html and business.html to render service cards.
 * A future admin panel would manage this list through an API instead of a static file.
 */
const SERVICES = [
  {
    icon: "fa-briefcase",
    title: "Business Consultancy",
    slug: "consultancy.html",
    description: "Practical business support, documentation and professional guidance to help you make informed decisions."
  },
  {
    icon: "fa-file-contract",
    title: "Government Tender",
    slug: "government-tender.html",
    description: "End-to-end assistance with government tender opportunities, eligibility review and bidding documentation."
  },
  {
    icon: "fa-store",
    title: "GeM Services",
    slug: "gem-services.html",
    description: "Support for Government e-Marketplace registration, catalogue listings and procurement activities."
  },
  {
    icon: "fa-receipt",
    title: "GST & Tax",
    slug: "compliance.html",
    description: "GST registration, GST return filing, income tax filing and ongoing tax compliance support."
  },
  {
    icon: "fa-users",
    title: "EPFO & ESIC",
    slug: "compliance.html",
    description: "EPFO registration and returns, ESIC registration and returns for your workforce compliance needs."
  },
  {
    icon: "fa-id-card",
    title: "Registrations & Licenses",
    slug: "registrations.html",
    description: "Business registration, FSSAI licensing, Digital Signature Certificates and other government licenses."
  },
  {
    icon: "fa-chart-line",
    title: "Audit & Financial Services",
    slug: "compliance.html",
    description: "Professional financial documentation and audit support tailored to your business requirements."
  },
  {
    icon: "fa-clipboard-check",
    title: "Compliance & Regulatory",
    slug: "compliance.html",
    description: "Assistance with ongoing statutory and regulatory requirements so your business stays on track."
  }
];

/**
 * Six-step government tender assistance process.
 */
const TENDER_PROCESS = [
  { step: "01", title: "Tender Discovery", description: "Identify relevant government tender opportunities suited to your business." },
  { step: "02", title: "Eligibility Assessment", description: "Review eligibility criteria, documentation and requirements before proceeding." },
  { step: "03", title: "Documentation", description: "Prepare the required bid documents and supporting paperwork." },
  { step: "04", title: "Bid Preparation", description: "Organize and prepare the tender submission in the required format." },
  { step: "05", title: "E-Tender Submission", description: "Assist with the online submission procedures on the relevant tender portal." },
  { step: "06", title: "Post-Bid Support", description: "Provide assistance with related documentation, clarifications and follow-up." }
];
