/**
 * Central company information. Update contact details, names and
 * enquiry settings here; every page reads from this file.
 */

export interface PhoneNumber {
  display: string;
  /** E.164 format used for tel: links. */
  e164: string;
}

export interface CompanyInfo {
  legalName: string;
  shortName: string;
  established: number;
  country: string;
  tagline: string;
  organisingConcept: string;
  summary: string;
  address: {
    street: string;
    suburb: string;
    city: string;
    country: string;
  };
  phones: PhoneNumber[];
  email: string;
  /** Text-only search query for a directions link; no coordinates are published. */
  directionsQuery: string;
}

export const company: CompanyInfo = {
  legalName: 'Global Balance Investments (Pvt) Ltd',
  shortName: 'Global Balance Investments',
  established: 2019,
  country: 'Zimbabwe',
  tagline: 'Building Value. Creating Opportunities. Connecting Markets. Sustaining the Future.',
  organisingConcept: 'Supply. Build. Innovate.',
  summary:
    'A Zimbabwean company supplying tools, hardware and industrial consumables, supporting construction and engineering projects, and delivering software and computer security solutions.',
  address: {
    street: '1050/44 Newcern Park',
    suburb: 'Waterfalls',
    city: 'Harare',
    country: 'Zimbabwe',
  },
  phones: [
    { display: '+263 783 732 330', e164: '+263783732330' },
    { display: '+263 712 157 783', e164: '+263712157783' },
  ],
  email: 'globalbalancein@gmail.com',
  directionsQuery: 'Newcern Park, Waterfalls, Harare, Zimbabwe',
};

export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  company.directionsQuery,
)}`;

export const fullAddress = [
  company.address.street,
  company.address.suburb,
  company.address.city,
  company.address.country,
].join(', ');

/**
 * Enquiry delivery. The default workflow opens the customer's own email
 * application with a structured message addressed to `company.email`.
 *
 * - To add WhatsApp, set `whatsapp.number` (digits only, with country code)
 *   and `whatsapp.enabled` to true ONLY after confirming the number is
 *   WhatsApp-enabled.
 * - To use a managed form service later (e.g. Formspree, Netlify Forms),
 *   set `formEndpoint` to the service URL; the quote form will POST to it
 *   instead of opening the email application.
 */
export interface EnquiryConfig {
  whatsapp: { enabled: boolean; number: string };
  formEndpoint: string | null;
}

export const enquiry: EnquiryConfig = {
  whatsapp: { enabled: false, number: '' },
  formEndpoint: null,
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description: string }[];
}

export const navigation: NavItem[] = [
  { label: 'About', href: '/about' },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      {
        label: 'Hardware & Industrial Supplies',
        href: '/solutions/hardware-industrial',
        description: 'Tools, hardware, consumables and safety equipment',
      },
      {
        label: 'Construction & Engineering',
        href: '/solutions/construction-engineering',
        description: 'Project support, engineering coordination and renovations',
      },
      {
        label: 'Technology & Security Solutions',
        href: '/solutions/technology-security',
        description: 'Software, computer applications and security systems',
      },
    ],
  },
  { label: 'Products', href: '/products' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
];
