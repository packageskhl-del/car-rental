/**
 * Business details – copied from the live site https://kashmircarrentaltariff.com/
 * (contact page /kashmir-taxi-booking/). Edit here; every component reads from this file.
 */

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kashmircarrentaltariff.com').replace(/\/$/, '');

export const site = {
  name: 'Kashmir Car Rental Tariff',
  shortName: 'Kashmir Car Rental',
  url: siteUrl,
  tagline: 'Private cabs with local drivers across Kashmir',
  description:
    'Kashmir car rental with professional local drivers. Private taxis for Srinagar airport transfers, sightseeing and trips to Gulmarg, Pahalgam, Sonamarg and beyond.',
  // Original logo on the existing website (used in structured data).
  logoUrl:
    `${siteUrl}/images/logo.avif`,

  phone: {
    display: '+91 88250 62819',
    href: 'tel:+918825062819',
    e164: '+918825062819',
  },
  whatsapp: {
    display: '+91 88250 62819',
    number: '918825062819',
    defaultMessage: "Hi, I'd like to enquire about a Kashmir taxi",
  },
  emails: ['cabservicekashmir@gmail.com', 'info@kashmircarrentaltariff.com'],
  address: {
    // Verbatim from the existing contact page ("Maiik Building" as published there – please confirm spelling).
    street: 'Maiik Building, S P. College Bund Rd, Barbar Shah, Kothi Bagh',
    locality: 'Srinagar',
    region: 'Jammu and Kashmir',
    postalCode: '190001',
    country: 'IN',
  },
  hours: 'Available 24x7',
  social: {
    facebook: 'https://www.facebook.com/Kashmircarrentalss',
    instagram: 'https://www.instagram.com/kashmircarrentaltariff/',
    googleMaps: 'https://maps.google.com/?cid=181207168359911863',
    googleReview: 'https://search.google.com/local/writereview?placeid=ChIJGxn80yiP4TgRt9HYpPXGgwI',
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
