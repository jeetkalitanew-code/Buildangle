/**
 * Central site configuration.
 * Every page pulls company details from this single object —
 * update values here rather than editing individual HTML files.
 */
const CONFIG = {
  companyName: "Build Angle",
  shortName: "Build Angle",
  tagline: "Business Solutions That Move Your Business Forward",
  domain: "buildangle.in",
  siteUrl: "https://buildangle.in",

  phoneDisplay: "+91 91010 43330",
  phoneRaw: "+919101043330",

  whatsapp: "919101043330", // digits only, country code first — used to build wa.me links
  email: "buildangle19@gmail.com",

  address: {
    line1: "[Office Address Line 1]",
    line2: "[Office Address Line 2]",
    city: "Guwahati",
    state: "Assam",
    pin: "[PIN CODE]",
    country: "India"
  },

  businessHours: [
    { days: "Monday – Saturday", hours: "10:00 AM – 6:30 PM" },
    { days: "Sunday", hours: "Closed" }
  ],

  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#"
  },

  year: new Date().getFullYear(),

  // Placeholder trust statistics — clearly marked, replace with verified figures.
  stats: [
    { value: "10+", label: "Services", placeholder: true },
    { value: "100+", label: "Clients", placeholder: true },
    { value: "5+", label: "Years Experience", placeholder: true },
    { value: "99%", label: "Client Support", placeholder: true }
  ]
};

// WhatsApp deep-link helper — pass a message specific to the current page.
function getWhatsAppLink(message) {
  const base = "https://wa.me/" + CONFIG.whatsapp;
  const text = message || "Hello, I would like to know more about Build Angle's services.";
  return base + "?text=" + encodeURIComponent(text);
}

function getCallLink() {
  return "tel:" + CONFIG.phoneRaw;
}

function getEmailLink(subject) {
  return "mailto:" + CONFIG.email + (subject ? "?subject=" + encodeURIComponent(subject) : "");
}
