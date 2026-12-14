/**
 * Route registry. Titles, descriptions, breadcrumbs, canonical URLs and
 * the sitemap are all generated from these entries, so each page has one
 * distinct search intent (see SEO_STRATEGY.md for the keyword mapping).
 */

export type RouteKey =
  | 'home'
  | 'solutions'
  | 'hardware'
  | 'construction'
  | 'technology'
  | 'products'
  | 'experience'
  | 'about'
  | 'contact'
  | 'quote'
  | 'privacy';

export interface RouteEntry {
  path: string;
  /** Short name for navigation and breadcrumbs. */
  name: string;
  /** Full <title>; the site name is appended unless titleAbsolute is set. */
  title: string;
  titleAbsolute?: boolean;
  description: string;
  parent?: RouteKey;
  priority: number;
}

export const routes: Record<RouteKey, RouteEntry> = {
  home: {
    path: '/',
    name: 'Home',
    title: 'Global Balance Investments | Hardware Supplies, Construction & Software, Harare',
    titleAbsolute: true,
    description:
      'Harare company supplying tools, hardware and industrial supplies, supporting renovations and construction projects, and developing software and installing computer security systems. Request a quotation.',
    priority: 1,
  },
  solutions: {
    path: '/solutions',
    name: 'Solutions',
    title: 'Supplies, Construction & Technology Services in Zimbabwe',
    description:
      'Compare our three divisions: hardware and industrial supplies, construction and engineering support, and software and computer security services from Harare.',
    parent: 'home',
    priority: 0.8,
  },
  hardware: {
    path: '/solutions/hardware-industrial',
    name: 'Hardware & Industrial Supplies',
    title: 'Hardware & Industrial Supplies in Harare',
    description:
      'Power and hand tools, fasteners, electrical and plumbing hardware, welding equipment and PPE supplied in Harare. Send your list for an itemised quotation.',
    parent: 'solutions',
    priority: 0.9,
  },
  construction: {
    path: '/solutions/construction-engineering',
    name: 'Construction & Engineering',
    title: 'Renovations, Construction Support & Project Management in Harare',
    description:
      'Renovations and building maintenance, construction support and project management in Harare, with quantity surveying, cost, safety and quality services in association with partners.',
    parent: 'solutions',
    priority: 0.9,
  },
  technology: {
    path: '/solutions/technology-security',
    name: 'Technology & Security Solutions',
    title: 'Software Development & Computer Security Systems in Harare',
    description:
      'Custom software development, computer applications, computer security systems installation and IT consultancy for organisations in Harare and across Zimbabwe.',
    parent: 'solutions',
    priority: 0.9,
  },
  products: {
    path: '/products',
    name: 'Product catalogue',
    title: 'Tools, Hardware & Industrial Supplies Catalogue',
    description:
      'Browse 20 product categories, from power tools and fasteners to welding equipment and safety gear. Search by item and request a quotation for price and availability.',
    parent: 'home',
    priority: 0.8,
  },
  experience: {
    path: '/experience',
    name: 'Experience',
    title: 'Construction Project Support & Minor Renovations',
    description:
      'How we support construction projects in Zimbabwe: six project stages, project controls and quotations for minor renovations such as tiling, painting, electrical fittings and doors.',
    parent: 'home',
    priority: 0.7,
  },
  about: {
    path: '/about',
    name: 'About',
    title: 'About Us | A Harare Company Established in 2019',
    description:
      'Global Balance Investments (Pvt) Ltd is a Harare business established in 2019. Learn how a hardware supplier grew into three divisions: supply, construction and technology.',
    parent: 'home',
    priority: 0.6,
  },
  contact: {
    path: '/contact',
    name: 'Contact',
    title: 'Contact Us | Waterfalls, Harare',
    description:
      'Call +263 783 732 330 or email globalbalancein@gmail.com about supplies, construction work or technology services. Office: 1050/44 Newcern Park, Waterfalls, Harare.',
    parent: 'home',
    priority: 0.7,
  },
  quote: {
    path: '/request-quote',
    name: 'Request a quote',
    title: 'Request a Quotation',
    description:
      'Prepare a quotation request for tools and hardware, renovations and construction support, or software and computer security. Send it by email or call our Harare team.',
    parent: 'home',
    priority: 0.7,
  },
  privacy: {
    path: '/privacy',
    name: 'Privacy policy',
    title: 'Privacy Policy',
    description:
      'How Global Balance Investments handles the personal information you share when you contact us or send a quotation request.',
    parent: 'home',
    priority: 0.2,
  },
};

export const SITE_NAME = 'Global Balance Investments';

/** The chain of routes from Home to the given route, inclusive. */
export function trail(key: RouteKey): RouteKey[] {
  const chain: RouteKey[] = [];
  let current: RouteKey | undefined = key;
  while (current) {
    chain.unshift(current);
    current = routes[current].parent;
  }
  return chain;
}
