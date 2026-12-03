// Site-wide values used for SEO tags, structured data and internal linking.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.integrity-audit.com').replace(/\/$/, '')

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || 'Integrity Audit & Accounting'

export const DEFAULT_OG_IMAGE = '/img-bg-hero-hires.jpg'

// The service pages, in the order they appear on the home page.
export const services = [
  { title: 'Joint Venture and Partnership Auditing', path: '/auditing' },
  { title: 'Joint Venture and Operational Accounting', path: '/accounting' },
  { title: 'Automation Solutions for Audit and Accounting', path: '/automation' },
  { title: 'Indian Oil and Gas Canada (IOGC) Trucking Audits', path: '/iogc' },
  { title: 'Fraud Investigation and Prevention', path: '/fraud' },
  { title: 'Expert Witness Reports, Mediation, and Dispute Resolution', path: '/expert-witness' },
  { title: 'Inventories, Contract Compliance, and Vendor Audits', path: '/compliance' },
  { title: 'Audit Coordination and Responses', path: '/coordination' },
  { title: 'Custom Industry Training and Information Sessions', path: '/training' }
]
