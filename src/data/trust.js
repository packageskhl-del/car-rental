import { site } from '@/config/site';

/**
 * Tariff table – the existing site lists every vehicle as "Package rate, price on request".
 * `tariff: null` renders a "Get Latest Tariff" action. When the owner confirms a real fare,
 * put the exact text in `tariff` (e.g. "₹X,XXX") and it will display.
 */
export const tariffRows = [
  { category: 'Sedan (Etios / Dzire / Amaze)', route: 'Srinagar Airport transfer', tariff: null },
  { category: 'Sedan (Etios / Dzire / Amaze)', route: 'Srinagar local sightseeing (full day)', tariff: null },
  { category: 'Innova / Innova Crysta', route: 'Srinagar to Gulmarg', tariff: null },
  { category: 'Innova / Innova Crysta', route: 'Srinagar to Pahalgam', tariff: null },
  { category: 'Ertiga (MUV)', route: 'Srinagar to Sonamarg', tariff: null },
  { category: 'Tempo Traveller (13 / 17 seater)', route: 'Multi-day Kashmir tour', tariff: null },
  { category: 'Luxury SUV', route: 'Custom itinerary', tariff: null },
];

export const tariffConditions = [
  'Final prices depend on route, season, number of days, vehicle availability and applicable terms.',
  'Ask what your quote includes: fuel, tolls, parking and driver allowance.',
  'Night driving or late pickups may affect the fare. Mention your timings when you enquire.',
  'Ask for your final quote in writing on WhatsApp or email before you confirm.',
];

/** Real Google reviews shown on the existing website (short excerpts, reviewer names as published). */
export const reviews = [
  {
    name: 'Pulkit Pal',
    text: 'We had an amazing 5-day Kashmir trip with Kashmir Car Rental.',
    source: 'Google review',
  },
  {
    name: 'Shabana Shaikh',
    text: 'Special mention to driver Umar bhai. He ws very polite and very friendly and n excellent guide.',
    source: 'Google review',
  },
  {
    name: 'Mitha Guru',
    text: 'Great travelling experience, we booked cab for our kashmir tour, our crysta cab driver nazir was very professional…',
    source: 'Google review',
  },
  {
    name: 'Malik Salim',
    text: 'Extremely Satisfied. Clean Cab, Friendly Staff. Would definitely Recommend.',
    source: 'Google review',
  },
  {
    name: 'Fayzan Khan',
    text: 'My experience with car rental was extremely satisfactory. I can strongly recommend them to tourists who expect professionalism.',
    source: 'Google review',
  },
  {
    name: 'ATANU TECH',
    text: 'With driver Mehraj we felt very comfortable and safe.',
    source: 'Google review',
  },
  {
    name: 'Arjit Raj',
    text: 'The best service ever received! They helped in planning the trip.',
    source: 'Google review',
  },
  {
    name: 'Naved Iqbal',
    text: 'It was a very well organized and hassel-free trip.',
    source: 'Google review',
  },
];

const contactLine = `call or WhatsApp ${site.phone.display}, or email ${site.emails[1]}`;

export const faqs = [
  {
    q: 'How can I book a car rental in Kashmir?',
    a: `Fill in the enquiry form on this page with your pickup, drop, dates and vehicle, and our team will reply with a quote. You can also ${contactLine}. Booking support is available 24x7.`,
  },
  {
    q: 'What is the car rental price in Kashmir?',
    a: 'The price depends on the vehicle, route, number of days and season, so we quote each trip individually. Share your plan through the form or WhatsApp and we will send you a quote on WhatsApp or email.',
  },
  {
    q: 'Do you provide Srinagar Airport pickup and drop?',
    a: 'Yes. We provide pickup and drop at Srinagar Airport (SXR), and also at Jammu Airport, Jammu Railway Station and Katra Railway Station.',
  },
  {
    q: 'Can I book a private taxi for Gulmarg?',
    a: 'Yes. Send us an enquiry for a private cab from Srinagar or Srinagar Airport to Gulmarg, as a day trip or a drop for your stay, including drop-off for the Gulmarg Gondola.',
  },
  {
    q: 'Is a driver included with the rental?',
    a: 'Yes. All our rentals are private cabs with an experienced local driver. Self-drive rentals are rare in Kashmir because of regional regulations.',
  },
  {
    q: 'Which vehicles are available for Kashmir sightseeing?',
    a: 'Sedans (Toyota Etios, Swift Dzire, Honda Amaze) for up to 4 people, the Ertiga, Innova and Innova Crysta for groups of 6 to 7, Tempo Travellers (13 and 17 seater) and buses (18 and 27 seater) for larger groups, and luxury cabs on request.',
  },
  {
    q: 'Can I book a taxi for multiple days?',
    a: 'Yes. You can enquire for one-way transfers, round trips, multi-city trips or a single car and driver for your whole multi-day Kashmir itinerary, even if your hotels are booked elsewhere.',
  },
  {
    q: 'Do you provide Innova and Tempo Traveller?',
    a: 'Yes. Toyota Innova and Innova Crysta are available for families and small groups, and Tempo Travellers in 13 and 17 seater options for larger groups.',
  },
  {
    q: 'Can I get a customized Kashmir taxi tariff?',
    a: 'Yes. Every package is customizable. Tell us your group size, dates and the places you want to visit and we will tailor the vehicle, route and tariff to your trip.',
  },
  {
    q: 'How can I contact your booking team?',
    a: `You can ${contactLine}. Our office is in Kothi Bagh, Srinagar, and the team is available 24x7.`,
  },
];
