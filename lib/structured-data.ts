import { business } from '../content/business.ts';
import { deliveryZones } from '../content/delivery.ts';
import { absoluteUrl } from './paths.ts';

/** DryCleaningOrLaundry schema.org structured data derived from content/. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = business.hours
    .filter((entry) => entry.opens && entry.closes)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'DryCleaningOrLaundry',
    name: business.name,
    description: business.description,
    email: business.email,
    priceRange: '$$',
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(url ? { url } : {}),
    ...(business.address ? { address: business.address } : {}),
    ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    ...(deliveryZones.length > 0
      ? { areaServed: deliveryZones.map((zone) => zone.name) }
      : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
