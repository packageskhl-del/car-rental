/**
 * Fleet – one card per vehicle photo supplied in /public/images.
 * Vehicle types and seating come from the existing site's fleet page / FAQ
 * (Hycross and Fortuner seating = manufacturer seat count).
 * No per-vehicle price is published ("Package rate, price on request").
 *
 * `luggage` values are indicative guidance for typical boot space – confirm with the owner.
 */
export const fleet = [
  {
    id: 'swift-dzire',
    name: 'Swift Dzire',
    models: 'Sedan · Toyota Etios, Honda Amaze or similar',
    category: 'Sedan',
    option: 'Sedan (Dzire / Etios / Amaze)', // matching booking-form option
    seats: 'Up to 4 passengers',
    luggage: '2 bags',
    image: 'vehicle-dzire',
    alt: 'Maruti Suzuki Swift Dzire sedan taxi for Kashmir car rental',
  },
  {
    id: 'innova-crysta',
    name: 'Innova Crysta',
    models: 'Toyota Innova Crysta',
    category: 'Premium MUV',
    seats: '6–7 passengers',
    luggage: '3–4 bags',
    image: 'vehicle-innova-crysta',
    alt: 'Toyota Innova Crysta for Innova rental in Kashmir',
  },
  {
    id: 'innova-hycross',
    name: 'Innova Hycross',
    models: 'Toyota Innova Hycross',
    category: 'Premium MUV',
    seats: '7–8 passengers',
    luggage: '3–4 bags',
    image: 'vehicle-innova-hycross',
    alt: 'Toyota Innova Hycross cab for Kashmir family trips',
  },
  {
    id: 'ertiga',
    name: 'Maruti Ertiga',
    models: 'MUV · Ertiga or similar',
    category: 'MUV',
    option: 'Ertiga', // matching booking-form option
    seats: 'Up to 6–7 passengers',
    luggage: '2–3 bags',
    image: 'vehicle-ertiga',
    alt: 'Maruti Suzuki Ertiga MUV for small group travel in Kashmir',
  },
  {
    id: 'tempo-traveller',
    name: 'Tempo Traveller',
    models: '13 and 17 seater options',
    category: 'Group Van',
    seats: '13 / 17 seats',
    luggage: 'Group size',
    image: 'vehicle-tempo',
    alt: 'Tempo Traveller for group taxi hire in Kashmir',
  },
  {
    id: 'fortuner',
    name: 'Toyota Fortuner',
    models: 'Luxury SUV – subject to availability',
    category: 'Luxury SUV',
    seats: 'Up to 7',
    luggage: '3 bags',
    image: 'vehicle-fortuner',
    alt: 'Toyota Fortuner luxury SUV rental in Kashmir',
  },
];

/** Booking form options – includes vehicles offered without a photo card. */
export const vehicleOptions = [
  'Sedan (Dzire / Etios / Amaze)',
  'Ertiga',
  'Toyota Innova',
  'Innova Crysta',
  'Innova Hycross',
  'Tempo Traveller',
  'Toyota Fortuner',
  'Bus (18 / 27 seater)',
  'Not sure – suggest one',
];
