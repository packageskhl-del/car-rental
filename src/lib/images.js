/**
 * Image manifest for files in /public/images (supplied by the business).
 * width/height are the real pixel sizes – needed by next/image to avoid layout shift.
 */
const images = {
  logo: { src: '/images/kashmir-holiday-lab-logo.webp', width: 329, height: 161 },

  // Large landscapes
  'kashmir-meadow': { src: '/images/download.webp', width: 1600, height: 900 },

  // Destinations
  'dal-lake-sunset': { src: '/images/img-dal-lake-shikara-sunset-768x432.webp', width: 480, height: 270 },
  'srinagar-dal-lake': { src: '/images/img-srinagar-dal-lake.webp', width: 360, height: 202 },
  'gulmarg-gondola': { src: '/images/img-gulmarg-gondola-towers-768x432.webp', width: 480, height: 270 },
  'gulmarg-meadow': { src: '/images/img-gulmarg-meadow-gondola.webp', width: 360, height: 202 },
  'pahalgam-pony': { src: '/images/img-pahalgam-valley-pony-768x432.webp', width: 480, height: 270 },
  'pahalgam-valley': { src: '/images/img-pahalgam-valley-pony.webp', width: 360, height: 203 },
  'sonamarg-glacier': { src: '/images/img-sonamarg-glacier.webp', width: 360, height: 203 },
  'doodhpathri-meadow': { src: '/images/img-doodhpathri-misty-meadow-768x432.webp', width: 480, height: 270 },
  'yusmarg-meadow': { src: '/images/img-yusmarg-pine-meadow.webp', width: 480, height: 270 },
  'gurez-valley': { src: '/images/img-gurez-valley-razdan.webp', width: 480, height: 270 },

  // Vehicles
  'vehicle-dzire': { src: '/images/img-vehicle-dzire.webp', width: 480, height: 360 },
  'vehicle-innova-crysta': { src: '/images/img-vehicle-innova-crysta.webp', width: 480, height: 320 },
  'vehicle-innova-hycross': { src: '/images/img-vehicle-innova-hycross.webp', width: 480, height: 320 },
  'vehicle-fortuner': { src: '/images/img-vehicle-fortuner.webp', width: 480, height: 320 },
  'vehicle-tempo': { src: '/images/img-vehicle-tempo-traveller.webp', width: 480, height: 270 },
  'vehicle-ertiga': { src: '/images/img-vehicle-muv-ertiga-xylo.webp', width: 480, height: 360 },
};

/** Returns { src, width, height } for an image key. */
export function img(key) {
  const i = images[key];
  if (!i) throw new Error(`Unknown image key: ${key}`);
  return i;
}
