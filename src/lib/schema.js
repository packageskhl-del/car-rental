import { site } from '@/config/site';
import { faqs } from '@/data/trust';
import { services } from '@/data/places';

const businessId = `${site.url}/#business`;

export function localBusinessSchema() {
  const rating = site.claims.googleRating;
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    '@id': businessId,
    name: site.name,
    url: site.url,
    logo: site.logoUrl,
    image: `${site.url}/images/download.webp`,
    description: site.description,
    telephone: site.phone.e164,
    email: site.emails[0],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: [
      { '@type': 'State', name: 'Jammu and Kashmir' },
      { '@type': 'City', name: 'Srinagar' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [site.social.facebook, site.social.instagram, site.social.googleMaps].filter(Boolean),
    ...(rating.verified
      ? { aggregateRating: { '@type': 'AggregateRating', ratingValue: rating.value, reviewCount: rating.count, bestRating: 5 } }
      : {}),
  };
}

export function servicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Kashmir car rental services',
    itemListElement: services.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Service',
        name: s.title,
        description: s.text,
        serviceType: 'Car rental with driver',
        areaServed: { '@type': 'State', name: 'Jammu and Kashmir' },
        provider: { '@id': businessId },
      },
    })),
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
