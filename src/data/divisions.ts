import { catalogueQuoteCategories } from './catalogue';

export type DivisionSlug =
  'hardware-industrial' | 'construction-engineering' | 'technology-security';

export interface Division {
  slug: DivisionSlug;
  label: 'Supply' | 'Build' | 'Innovate';
  name: string;
  href: string;
  /** One-line summary used on cards and in navigation. */
  summary: string;
  /** Short list for cards. */
  highlights: string[];
  quoteCategories: string[];
}

export const divisions: Division[] = [
  {
    slug: 'hardware-industrial',
    label: 'Supply',
    name: 'Hardware & Industrial Supplies',
    href: '/solutions/hardware-industrial',
    summary:
      'Tools, hardware, welding supplies and safety equipment for sites, workshops and homes.',
    highlights: [
      'Power, hand and measuring tools',
      'Fasteners, fittings, electrical and plumbing hardware',
      'Welding, fabrication and safety equipment',
    ],
    quoteCategories: [...catalogueQuoteCategories, 'Mixed or bulk order'],
  },
  {
    slug: 'construction-engineering',
    label: 'Build',
    name: 'Construction & Engineering',
    href: '/solutions/construction-engineering',
    summary:
      'Renovations, construction support and project management, with specialist engineering services in association with partners.',
    highlights: [
      'Renovations, building maintenance and minor works',
      'Project management, planning and scheduling',
      'Cost, safety and quality support with partners',
    ],
    quoteCategories: [
      'Renovations & building maintenance',
      'Construction support services',
      'Project management',
      'Planning & scheduling',
      'Cost estimation & quantity surveying',
      'Cost engineering & control',
      'Engineering management & coordination',
      'Health, safety & environment',
      'Quality management',
      'Project governance, audits & reviews',
      'Construction & engineering consultancy',
    ],
  },
  {
    slug: 'technology-security',
    label: 'Innovate',
    name: 'Technology & Security Solutions',
    href: '/solutions/technology-security',
    summary:
      'Software development, computer applications, computer security systems installation and technology advice.',
    highlights: [
      'Software development',
      'Computer applications',
      'Computer security systems installation',
    ],
    quoteCategories: [
      'Software development',
      'Computer applications',
      'Computer security systems installation',
      'Technology & computer systems consultancy',
    ],
  },
];

export const divisionBySlug = (slug: string) => divisions.find((d) => d.slug === slug);

/** Builds a request-quote URL with contextual preselection. */
export function quoteHref(division?: DivisionSlug, category?: string): string {
  const params = new URLSearchParams();
  if (division) params.set('division', division);
  if (category) params.set('category', category);
  const query = params.toString().replaceAll('+', '%20');
  return query ? `/request-quote?${query}` : '/request-quote';
}

/**
 * Category names used by earlier versions of the site. Deep links that
 * still carry them are mapped onto the current, more specific names.
 */
export const legacyCategoryAliases: Record<string, string> = {
  'Workshop equipment & consumables': 'Workshop equipment',
  'Fasteners & fittings': 'Fasteners',
  'Fabrication & mechanical tools': 'Fabrication tools',
  'Gardening & DIY': 'Gardening tools',
  'Electrical fittings': 'Household electrical fittings',
};
