/**
 * The three business divisions. Division pages, the homepage, the
 * footer and the quote form all read from this file.
 */
import type { IconName } from './icons';

export type DivisionSlug =
  'hardware-industrial' | 'construction-engineering' | 'technology-security';

export interface ServiceGroup {
  title: string;
  icon: IconName;
  items: string[];
  /** Marks work delivered in association with professional partners. */
  inAssociation?: boolean;
  note?: string;
}

export interface Division {
  slug: DivisionSlug;
  number: string;
  verb: 'Supply' | 'Build' | 'Innovate';
  name: string;
  shortName: string;
  href: string;
  summary: string;
  intro: string[];
  metaTitle: string;
  metaDescription: string;
  /** Categories offered in the quote form for this division. */
  enquiryCategories: string[];
  groups: ServiceGroup[];
  segments: { title: string; text: string }[];
  benefits: { title: string; text: string }[];
}

export const divisions: Division[] = [
  {
    slug: 'hardware-industrial',
    number: '01',
    verb: 'Supply',
    name: 'Hardware & Industrial Supplies',
    shortName: 'Hardware & Industrial',
    href: '/solutions/hardware-industrial',
    summary:
      'Power and hand tools, building hardware, welding and fabrication supplies, and safety equipment for sites, workshops and households.',
    intro: [
      'Supply is where Global Balance Investments began. Since 2019 the company has sourced tools, hardware components and workshop consumables for construction firms, workshops, fabricators and household users.',
      'We work from your list. Send a bill of materials, a single urgent item or a recurring consumables order, and we will confirm what we can source, at what price and on what timeline.',
    ],
    metaTitle: 'Hardware & Industrial Supplies in Harare',
    metaDescription:
      'Tools, hardware, fasteners, electrical and plumbing hardware, welding equipment and industrial safety supplies from Global Balance Investments, Harare. Request a quotation.',
    enquiryCategories: [
      'Power tools',
      'Hand tools',
      'Measuring tools',
      'Workshop equipment & consumables',
      'Fasteners & fittings',
      'Electrical hardware',
      'Plumbing hardware',
      'Paint accessories',
      'Welding equipment',
      'Fabrication & mechanical tools',
      'Mechanical spares',
      'Industrial safety equipment',
      'Gardening & DIY',
      'Mixed or bulk order',
    ],
    groups: [
      {
        title: 'Tools & equipment',
        icon: 'drill',
        items: [
          'Power tools: drills, grinders, sanders and cutters',
          'Hand tools: hammers, spanners, pliers and screwdrivers',
          'Measuring instruments: tape measures, levels and callipers',
          'Workshop equipment and consumables',
        ],
      },
      {
        title: 'Hardware & building components',
        icon: 'nut',
        items: [
          'Fasteners: bolts, nuts, screws and washers',
          'Fittings and building accessories',
          'Electrical and plumbing hardware',
          'Paint accessories and consumables',
        ],
      },
      {
        title: 'Industrial & workshop supplies',
        icon: 'flame',
        items: [
          'Welding equipment and accessories',
          'Fabrication tools',
          'Mechanical tools and spares',
          'Industrial safety equipment',
        ],
      },
      {
        title: 'Domestic & DIY',
        icon: 'house',
        items: [
          'Gardening tools',
          'Household repair tools',
          'Small electrical fittings',
          'DIY accessories',
        ],
      },
    ],
    segments: [
      {
        title: 'Construction contractors',
        text: 'Tools, fixings and consumables for active sites.',
      },
      { title: 'Workshops & fabricators', text: 'Welding, cutting and mechanical supplies.' },
      {
        title: 'Institutions & corporates',
        text: 'Procurement against formal requests for quotation.',
      },
      { title: 'Households & DIY', text: 'Repair, garden and home-improvement essentials.' },
    ],
    benefits: [
      {
        title: 'One supplier, a broad range',
        text: 'Consolidate tools, hardware, consumables and PPE into a single quotation.',
      },
      {
        title: 'Quality-focused sourcing',
        text: 'Durable products chosen for site and workshop conditions, not the lowest shelf price.',
      },
      {
        title: 'Competitive pricing',
        text: 'Supplier relationships built since 2019 keep quotations competitive.',
      },
      {
        title: 'Responsive service',
        text: 'Clear answers on availability and lead times before you commit.',
      },
    ],
  },
  {
    slug: 'construction-engineering',
    number: '02',
    verb: 'Build',
    name: 'Construction & Engineering',
    shortName: 'Construction & Engineering',
    href: '/solutions/construction-engineering',
    summary:
      'Construction support, renovations and project management, with cost, quality, safety and engineering coordination across the project life cycle.',
    intro: [
      'Our construction and engineering division supports projects from early planning through to handover. The focus is on the discipline of project management: planning, cost control, reporting and governance.',
      'Specialist services such as quantity surveying, cost engineering, engineering management, health and safety, and quality management are delivered in association with professional partners, so each project is resourced to its actual needs.',
    ],
    metaTitle: 'Construction & Engineering Services, Harare',
    metaDescription:
      'Construction support, renovations, project management, cost control and engineering coordination in Harare, Zimbabwe, with specialist services delivered in association with professional partners.',
    enquiryCategories: [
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
    groups: [
      {
        title: 'Project support services',
        icon: 'clipboard-check',
        items: [
          'Project design, implementation and operation',
          'Project reporting and administration',
          'Project guideline and manual development',
          'Planning and scheduling',
          'Construction support, renovations and building maintenance',
        ],
      },
      {
        title: 'Project governance, audits & reviews',
        icon: 'scale',
        items: [
          'Project governance structures, principles and protocols',
          'Governance mandates, responsibilities and authorities',
          'Project audits and phase-stage (gate) reviews',
          'Project risk reviews and project plan reviews',
          'Facilitation of technical, HAZOP and financial reviews',
        ],
      },
      {
        title: 'Cost engineering & quantity surveying',
        icon: 'calculator',
        inAssociation: true,
        items: [
          'Cost estimation and cost baselines',
          'Cash flow management',
          'Payment certification and change control',
          'Re-measurement and certification',
        ],
      },
      {
        title: 'Engineering management',
        icon: 'pencil-ruler',
        inAssociation: true,
        items: [
          'Coordination and integration of engineering disciplines',
          'Architectural, civil and structural',
          'Mechanical and electrical',
          'Instrumentation and steel fixing',
        ],
      },
      {
        title: 'Health, safety & environment',
        icon: 'hard-hat',
        inAssociation: true,
        items: [
          'Safety management',
          'Safety agent function',
          'Environmental control and management of project sites',
        ],
      },
      {
        title: 'Quality management',
        icon: 'shield-check',
        inAssociation: true,
        items: [
          'Establishing quality parameters',
          'Review and approval of contractor quality control plans',
          'Inspection and handover management',
        ],
      },
    ],
    segments: [
      {
        title: 'Property owners & developers',
        text: 'Planning, cost control and site coordination.',
      },
      { title: 'Institutions & NGOs', text: 'Renovations, maintenance and minor works.' },
      {
        title: 'Organisations without in-house project teams',
        text: 'Project management capacity when a project requires it.',
      },
      { title: 'Contractors', text: 'Supplementary project controls and reporting.' },
    ],
    benefits: [
      {
        title: 'Project management first',
        text: 'Planning, reporting and governance are treated as the core of delivery, not an afterthought.',
      },
      {
        title: 'Resourced to the project',
        text: 'A core team supplemented by selected specialists, so you pay for the capacity the work needs.',
      },
      {
        title: 'Cost visibility',
        text: 'Baselines, cash flow tracking and change control keep budgets under review.',
      },
      {
        title: 'Supply under one roof',
        text: 'Hardware and consumables can be sourced through our supply division.',
      },
    ],
  },
  {
    slug: 'technology-security',
    number: '03',
    verb: 'Innovate',
    name: 'Technology & Security Solutions',
    shortName: 'Technology & Security',
    href: '/solutions/technology-security',
    summary:
      'Software development, computer applications, computer security systems installation and technology consultancy for growing organisations.',
    intro: [
      'Our technology division applies the same practical approach to software and computer systems: understand the operational problem first, then build or install what solves it.',
      'We develop software and computer applications, install computer security systems, and advise organisations on the technology and computer systems that support their work.',
    ],
    metaTitle: 'Software Development & Computer Security, Zimbabwe',
    metaDescription:
      'Software development, computer applications, computer security systems installation and technology consultancy from Global Balance Investments in Harare, Zimbabwe.',
    enquiryCategories: [
      'Software development',
      'Computer applications',
      'Computer security systems installation',
      'Technology & computer systems consultancy',
    ],
    groups: [
      {
        title: 'Software development',
        icon: 'code',
        items: [
          'Software built around your organisation’s processes',
          'Requirements definition with the people who will use it',
          'Ongoing changes as your operations evolve',
        ],
      },
      {
        title: 'Computer applications',
        icon: 'app-window',
        items: [
          'Applications for day-to-day business tasks',
          'Setup and configuration of computer applications',
          'User guidance on new applications',
        ],
      },
      {
        title: 'Computer security systems installation',
        icon: 'shield',
        items: [
          'Installation of computer security systems',
          'Configuration for your users and devices',
          'Review of your existing computer security setup',
        ],
      },
      {
        title: 'Technology consultancy',
        icon: 'lightbulb',
        items: [
          'Advice on technology and computer systems',
          'Assessment of current systems and needs',
          'Practical recommendations and implementation support',
        ],
      },
    ],
    segments: [
      {
        title: 'Small & medium enterprises',
        text: 'Practical software and secure computer systems.',
      },
      {
        title: 'Corporate organisations',
        text: 'Applications and security for teams and departments.',
      },
      { title: 'Institutions', text: 'Computer systems advice and security installation.' },
      {
        title: 'Project-based organisations',
        text: 'Tools for reporting, tracking and administration.',
      },
    ],
    benefits: [
      {
        title: 'Business problem first',
        text: 'We start with how your organisation works, then choose the technology.',
      },
      {
        title: 'Security as standard',
        text: 'Computer security is considered alongside every system we deliver.',
      },
      {
        title: 'Local and accessible',
        text: 'A Harare-based team you can meet, call and hold to account.',
      },
      {
        title: 'Joined-up capability',
        text: 'One company for supplies, projects and the systems that run them.',
      },
    ],
  },
];

/** Illustrative applications. Presented as examples, not as delivered projects. */
export const technologyApplications: string[] = [
  'Business software',
  'Digital transformation',
  'Process automation',
  'Systems integration',
  'Computer infrastructure security',
];

export function getDivision(slug: DivisionSlug): Division {
  const division = divisions.find((d) => d.slug === slug);
  if (!division) throw new Error(`Unknown division: ${slug}`);
  return division;
}
