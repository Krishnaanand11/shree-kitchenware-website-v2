/**
 * SHREE KITCHENWARE — CENTRAL STORE CONFIGURATION
 * =========================================================================
 * Edit this single file to customize your real business details,
 * WhatsApp number, contact placeholders, and store policies.
 *
 * IMPORTANT:
 * Until you replace `whatsappNumber` with a real 10–15 digit phone number
 * (country code + number, digits only — e.g. "919876543210"),
 * the website will keep WhatsApp buttons in safe Preview Mode and will
 * NOT pretend a message has been sent.
 */

export const STORE_CONFIG = {
  brandName: 'Shree Kitchenware',
  shortMark: 'SK',
  tagline: 'Refined Stainless Steel & Everyday Cookware',
  metaSuffix: 'Shree Kitchenware',

  // --- WHATSAPP ENQUIRY CONFIGURATION ---
  // Replace "91XXXXXXXXXX" with your real WhatsApp Business number (no "+", no spaces).
  // Example for India: "919876543210"
  whatsappNumber: '91XXXXXXXXXX',
  whatsappDisplay: '+91 XXXXX XXXXX (Placeholder)',

  // --- STORE CONTACT PLACEHOLDERS ---
  // Replace every placeholder below before launching live.
  contact: {
    addressLine1: '[Shop / Showroom Number, Building Name]',
    addressLine2: '[Street Name, Landmark, Area]',
    cityStatePin: '[City, State — PIN Code]',
    phoneDisplay: '+91 XXXXX XXXXX (Placeholder)',
    emailDisplay: '[store-email@example.com] (Placeholder)',
    openingHours: [
      { days: 'Monday – Saturday', hours: '[10:00 AM – 8:30 PM — Placeholder]' },
      { days: 'Sunday', hours: '[Closed / Confirm Hours — Placeholder]' },
    ],
    mapEmbedNote:
      'Replace this area with your official Google Maps embed code or verified store location link once the showroom address is finalised.',
  },

  // --- DEMONSTRATION NOTICES ---
  priceDisclaimer:
    'All prices shown on this demonstration website are sample prices in INR and must be replaced with actual store prices.',
  whatsappPlaceholderNote:
    'Demo Mode: No real WhatsApp number is configured yet. Update whatsappNumber in src/config/storeConfig.js to enable direct WhatsApp chat links.',
  demoModeBadge: 'Sample Demonstration Catalogue',
};

export const SOCIAL_LINKS = [
  { label: 'Instagram', handle: '[@shreekitchenware — placeholder]', href: null },
  { label: 'Facebook', handle: '[Shree Kitchenware Page — placeholder]', href: null },
  { label: 'WhatsApp', handle: STORE_CONFIG.whatsappDisplay, href: null },
];
