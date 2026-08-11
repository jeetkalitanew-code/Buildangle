/**
 * FAQ content grouped by topic. Rendered into accordion components
 * via js/faq.js on the relevant pages.
 */
const FAQS = {
  consultancy: [
    { q: "What kind of businesses do you assist?", a: "We work with small and medium businesses, contractors and organizations that need help with registrations, compliance, documentation and government tendering." },
    { q: "Do I need to visit your office in person?", a: "Most enquiries and documentation can be handled remotely over phone, WhatsApp or email. In-person visits can be arranged if required." },
    { q: "How do I get started?", a: "Submit an enquiry through our contact form, WhatsApp, or call us directly, and our team will get in touch to understand your requirement." }
  ],
  tender: [
    { q: "Can you help us find relevant tenders?", a: "Yes, we assist in identifying government tender opportunities that match your business category and eligibility." },
    { q: "Do you prepare bid documents?", a: "We help organize and prepare the documentation required for tender submissions based on the tender notice requirements." },
    { q: "What is E-Tendering?", a: "E-Tendering refers to the online process of submitting tenders through government procurement portals. We assist with the submission process." },
    { q: "Do you guarantee that our bid will be selected?", a: "No. We provide documentation and submission assistance; selection depends on the tendering authority's evaluation process." }
  ],
  gem: [
    { q: "What is GeM?", a: "GeM (Government e-Marketplace) is an online platform for government procurement of goods and services. We assist with related registration and listing support." },
    { q: "Can you help register our business on GeM?", a: "Yes, we provide support for GeM-related registration and documentation requirements." },
    { q: "Is GeM only for large businesses?", a: "No, businesses of various sizes can participate, subject to the eligibility and documentation requirements of the platform." }
  ],
  compliance: [
    { q: "What compliance services do you offer?", a: "We assist with GST registration and returns, income tax filing, EPFO and ESIC registration and returns, and other regulatory filings." },
    { q: "How often do I need to file GST returns?", a: "Filing frequency depends on your registration type and applicable rules. Our team can guide you based on your specific case." },
    { q: "Do you help with overdue or pending filings?", a: "Yes, we can assist in reviewing your compliance status and help bring pending filings up to date." }
  ],
  insurance: [
    { q: "Do you sell insurance policies directly?", a: "We provide guidance and enquiry assistance to help you understand available insurance options. Policy issuance is subject to the applicable insurer's process." },
    { q: "Can you help with policy renewal?", a: "Yes, our team can assist you with information related to renewing an existing policy." },
    { q: "Can you help me choose between policy options?", a: "We can help you understand the general features of different insurance categories so you can make an informed decision." },
    { q: "Is my information kept confidential?", a: "Yes, enquiry information you share with us is used only to assist with your request. See our Privacy Policy for details." }
  ]
};
