import { SITE } from '../data/site';

/**
 * JSON-LD de la empresa. Sin `openingHoursSpecification` hasta que Oscar
 * confirme los días de atención (la hora ya está confirmada).
 */
export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE.name,
  alternateName: `Representaciones ${SITE.shortName}`,
  url: SITE.url,
  logo: `${SITE.url}/apple-touch-icon.png`,
  email: SITE.email,
  telephone: SITE.phones.map((p) => p.tel),
  taxID: SITE.rif,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.locality,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: SITE.address.countryCode,
  },
  areaServed: { '@type': 'Country', name: 'Venezuela' },
};
