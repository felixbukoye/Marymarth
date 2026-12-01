/**
 * The studio's identity, contact details and editorial content.
 * Edit this file to change any detail shown across the site.
 */
export const studioName = "Marymarth Interiors";

export const site = {
  studioName,
  name: studioName,
  descriptor: "Interior Architecture & Design",
  city: "Abuja",
  country: "Nigeria",
  founded: "2014",
  tagline: "Quiet, considered interiors for the way you actually live.",
  description:
    "Marymarth Interiors is an interior design studio in Abuja creating calm, enduring homes, hospitality spaces and workplaces.",
  phone: "+234 703 318 8519",
  phoneHref: "tel:+2347033188519",
  email: "hello@marymarthinteriors.com",
  emailHref: "mailto:hello@marymarthinteriors.com",
  address: {
    line1: "suite 111 at ruby center,",
    line2: "plot 762 aminu kano crescent wuse 11,",
    line3: "abuja, nigeria, 900012",
  },
  hours: "Studio visits by appointment, Monday to Friday",
  stats: [
    { value: 200, suffix: "+", label: "projects completed" },
    { value: 20, label: "years of experience" },
  ],
  social: {
    instagram: "https://www.instagram.com/marymarthinteriors",
    pinterest: "https://www.pinterest.com/marymarthinteriors",
    linkedin: "https://www.linkedin.com/company/marymarthinteriors",
  },
  seo: {
    titleTemplate: `%s — ${studioName}`,
    defaultTitle: `${studioName} — Interior Architecture & Design, Abuja`,
  },
} as const;

// Footer copy. Kept here so the studio can edit wording and microcopy
// without touching components.
export const footer = {
  taglineLine1: "Subscribe to our",
  taglineLine2: "Newsletters.",
  newsletter: {
    labels: { firstName: "First name", email: "Email address" },
    button: "Subscribe",
    success: "Thank you. You are on the list.",
    error: "Please enter a valid email address.",
    consentPrefix: "By subscribing you agree to our",
    consentLinkLabel: "Privacy Policy",
    consentHref: "/privacy",
    privacyHref: "/privacy",
    termsHref: "/terms",
  },
  hours: "Monday to Friday, 9am to 6pm",
  contactEmail: "hello@marymarthinteriors.com",
} as const;

export type Site = typeof site;
export const wordmark = studioName;
