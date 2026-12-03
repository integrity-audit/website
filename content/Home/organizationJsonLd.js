import { SITE_URL } from '../../lib/site'

// schema.org structured data describing the business, rendered on the home page.
// Keep the phone number and email in step with the header and footer.
export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: 'Integrity Audit and Accounting Ltd.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/IAA-Logo-2022.svg`,
  image: `${SITE_URL}/img-bg-hero-hires.jpg`,
  description: 'Oil and gas joint venture audit and accounting services based in Calgary, Alberta.',
  telephone: '+1-403-615-2712',
  email: 'audits@integrity-audit.com',
  foundingDate: '2011',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Calgary',
    addressRegion: 'AB',
    addressCountry: 'CA'
  },
  areaServed: 'CA',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00'
  }
}
