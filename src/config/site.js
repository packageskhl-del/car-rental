/**
 * Business details supplied by the owner (Kashmir Holiday Lab, owner: Umar Malik).
 * Edit here; every component reads from this file.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kashmircarrentaltariff.com').replace(/\/$/, '');

export const site = {
  name: 'Kashmir Holiday Lab',
  owner: 'Umar Malik',
  shortName: 'Kashmir Car Rental',
  url: siteUrl,
  tagline: 'Private cabs with local drivers across Kashmir',
  description:
    'Kashmir car rental with professional local drivers. Private taxis for Srinagar airport transfers, sightseeing and trips to Gulmarg, Pahalgam, Sonamarg and beyond.',
  // Kashmir Holiday Lab logo (used in structured data).
  logoUrl:
    `${siteUrl}/images/kashmir-holiday-lab-logo.webp`,

  // Primary number – used for every Call button and WhatsApp.
  phone: {
    display: '+91 70064 64948',
    href: 'tel:+917006464948',
    e164: '+917006464948',
  },
  // All numbers shown on the landing page (footer / contact).
  phones: [
    { display: '+91 70064 64948', href: 'tel:+917006464948' },
    { display: '+91 94694 47890', href: 'tel:+919469447890' },
    { display: '+91 97977 29195', href: 'tel:+919797729195' },
  ],
  whatsapp: {
    display: '+91 70064 64948',
    number: '917006464948',
    defaultMessage: "Hi, I'd like to enquire about a Kashmir taxi",
  },
  // [0] general, [1] main contact address used in policies and schema
  emails: ['holidays.khl@gmail.com', 'info@kashmirholidaylab.com'],
  address: {
    street: 'Noora Building, Red Cross Rd, Kothi Bagh',
    locality: 'Srinagar',
    region: 'Jammu and Kashmir',
    postalCode: '190001',
    country: 'IN',
  },
  hours: 'Available 24x7',
  social: {
    // Add Facebook / Instagram URLs here when available (empty = hidden).
    facebook: '',
    instagram: '',
    googleMaps: 'https://g.page/r/Cd7_BXCqtdAUEBM',
    googleReview: 'https://g.page/r/Cd7_BXCqtdAUEBM/review',
  },

  /**
   * Claims shown on the existing site that have NOT been independently verified.
   * They stay hidden until the owner confirms they are accurate and current.
   * Set `verified: true` to display them (and include the rating in schema).
   */
  claims: {
    googleRating: { verified: false, value: 4.9, count: 468 },
    yearsExperience: { verified: false, value: 18 },
  },

  /**
   * Package rate published on the existing homepage:
   * "₹999 per person (Actual price on request, tailored to your group size and duration)".
   * Set to null to hide it everywhere.
   */
  publishedPackageRate: null,
};

export function whatsappLink(message = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const fullAddress = `${site.address.street}, ${site.address.locality}, ${site.address.region} ${site.address.postalCode}`;

export const navLinks = [
  { href: '#fleet', label: 'Fleet' },
  { href: '#services', label: 'Services' },
  { href: '#routes', label: 'Routes' },
  { href: '#tariff', label: 'Tariff' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
];
