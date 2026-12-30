import { SITE } from '@/src/config/site';
import { SITE_URL } from '@/lib/seo';

export function getMerchantReturnPolicySchema() {
  return {
    '@type': 'MerchantReturnPolicy',
    '@id': `${SITE_URL}/refund-policy/#return-policy`,
    name: `${SITE.name} Refund, Deposit & Cancellation Policy`,
    applicableCountry: 'AU',
    returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
    description:
      "Custom appointment-only tattoo and piercing bookings require a non-refundable $300 AUD deposit that is transferable once when rescheduled with at least 48 hours' notice (2 days). Gift vouchers are non-refundable for cash and valid for 3 years. Artist-initiated cancellations qualify for priority rebooking or a full deposit refund upon request, subject to Australian Consumer Law.",
    url: `${SITE_URL}/refund-policy/`,
  };
}

export function getAggregateRatingSchema() {
  return {
    '@type': 'AggregateRating',
    ratingValue: String(SITE.rating),
    bestRating: '5',
    worstRating: '1',
    ratingCount: String(SITE.reviewCount),
    reviewCount: String(SITE.reviewCount),
  };
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['TattooParlor', 'Organization'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}${SITE.logo}`,
    image: `${SITE_URL}/images/og-studio.jpg`,
    description: SITE.tagline,
    telephone: SITE.phone,
    email: SITE.email,
    foundingDate: `${SITE.foundingYear}-03-17`,
    priceRange: '$$',
    sameAs: [SITE.abnUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '75 Bourbong St',
      addressLocality: 'Bundaberg',
      addressRegion: 'QLD',
      postalCode: '4670',
      addressCountry: 'AU',
    },
    areaServed: [
      { '@type': 'City', name: 'Bundaberg' },
      { '@type': 'AdministrativeArea', name: 'Queensland' },
      { '@type': 'Country', name: 'Australia' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Thursday', 'Friday'],
        opens: '09:30',
        closes: '14:30',
      },
    ],
    hasMerchantReturnPolicy: getMerchantReturnPolicySchema(),
    aggregateRating: getAggregateRatingSchema(),
  };
}

/** Home > current page, for pages one level below the home page. */
export function getBreadcrumbSchema(name, path) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}
