/**
 * Single source of truth for company facts used across visible copy,
 * structured data and the quotation form. Only verified information
 * from the company profile and owner brief belongs here; see
 * CONTENT_ASSUMPTIONS.md before adding anything.
 */

export const company = {
  name: 'Global Balance Investments',
  legalName: 'Global Balance Investments (Pvt) Ltd',
  foundingYear: 2019,
  motto: 'Supply. Build. Innovate.',
  tagline: 'Building Value. Creating Opportunities. Connecting Markets. Sustaining the Future.',
  email: 'globalbalancein@gmail.com',
  phones: [
    { display: '+263 783 732 330', tel: '+263783732330', label: 'Main line' },
    { display: '+263 712 157 783', tel: '+263712157783', label: 'Alternative line' },
  ],
  address: {
    street: '1050/44 Newcern Park',
    locality: 'Waterfalls',
    city: 'Harare',
    country: 'Zimbabwe',
    countryCode: 'ZW',
    region: 'Harare',
  },
  /**
   * The exact map pin has not been confirmed by the business, so the
   * directions link searches the published address and is labelled as an
   * area search. Replace with a confirmed place URL when available.
   */
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('1050/44 Newcern Park, Waterfalls, Harare, Zimbabwe'),
  mapConfirmed: false,
  whatsapp: null as string | null,
} as const;

export const primaryPhone = company.phones[0];
export const altPhone = company.phones[1];

export const addressLines = [
  company.address.street,
  `${company.address.locality}, ${company.address.city}`,
  company.address.country,
];

const LOCAL_HOSTS = /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\])$/i;

/**
 * Returns the verified production origin, or undefined when none is
 * configured. Loopback, non-HTTPS or malformed values are ignored so a
 * development address can never be published as a canonical URL.
 */
export function siteUrl(): string | undefined {
  const raw = process.env.PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || LOCAL_HOSTS.test(url.hostname)) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

export function absoluteUrl(path: string): string | undefined {
  const origin = siteUrl();
  return origin ? new URL(path, origin).toString() : undefined;
}

export const organizationId = () => `${siteUrl() ?? ''}/#organization`;
