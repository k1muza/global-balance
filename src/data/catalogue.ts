/**
 * Product catalogue: families and categories from the company's product
 * overview. Examples illustrate each category; they are not stock lists.
 * Each category name is also a quotation category, so a quote link always
 * carries the exact item context.
 */

export type FamilyId =
  'tools-equipment' | 'hardware-building' | 'industrial-workshop' | 'domestic-diy';

export interface CatalogueCategory {
  name: string;
  description: string;
  examples: string[];
}

export interface CatalogueFamily {
  id: FamilyId;
  name: string;
  description: string;
  icon: 'tools' | 'bolt' | 'flame' | 'home';
  categories: CatalogueCategory[];
}

export const catalogue: CatalogueFamily[] = [
  {
    id: 'tools-equipment',
    name: 'Tools & equipment',
    description: 'Power, hand and measuring tools for construction, maintenance and workshop use.',
    icon: 'tools',
    categories: [
      {
        name: 'Power tools',
        description: 'Corded and cordless tools for drilling, cutting, grinding and finishing.',
        examples: ['Drills', 'Angle grinders', 'Sanders', 'Cutters'],
      },
      {
        name: 'Hand tools',
        description: 'Everyday tools for trades, maintenance crews and workshops.',
        examples: ['Hammers', 'Spanners', 'Pliers', 'Screwdrivers'],
      },
      {
        name: 'Measuring tools',
        description: 'Instruments for setting out, levelling and accurate measurement.',
        examples: ['Tape measures', 'Spirit levels', 'Callipers'],
      },
      {
        name: 'Workshop equipment',
        description: 'Equipment that keeps a workshop organised and productive.',
        examples: ['Workbench equipment', 'Tool storage', 'Clamps'],
      },
      {
        name: 'Consumables',
        description: 'Recurring items for cutting, grinding, sanding and general use.',
        examples: ['Cutting discs', 'Grinding discs', 'Abrasives'],
      },
    ],
  },
  {
    id: 'hardware-building',
    name: 'Hardware & building components',
    description:
      'Fixings, fittings and building accessories for new work, repairs and maintenance.',
    icon: 'bolt',
    categories: [
      {
        name: 'Fasteners',
        description: 'Fixings for structural, joinery and general assembly work.',
        examples: ['Bolts', 'Nuts', 'Screws', 'Washers'],
      },
      {
        name: 'Fittings',
        description: 'Fittings for doors, frames, fixtures and general building work.',
        examples: ['Hinges', 'Brackets', 'General fittings'],
      },
      {
        name: 'Building accessories',
        description: 'Accessories that complete construction and renovation work.',
        examples: ['Site accessories', 'Finishing accessories'],
      },
      {
        name: 'Electrical hardware',
        description: 'Hardware for electrical installation and maintenance.',
        examples: ['Electrical fittings', 'Accessories', 'Installation hardware'],
      },
      {
        name: 'Plumbing hardware',
        description: 'Hardware for water supply, drainage and plumbing repairs.',
        examples: ['Plumbing fittings', 'Connectors', 'Repair hardware'],
      },
      {
        name: 'Paint accessories',
        description: 'Tools and consumables for surface preparation and painting.',
        examples: ['Brushes', 'Rollers', 'Preparation consumables'],
      },
    ],
  },
  {
    id: 'industrial-workshop',
    name: 'Industrial & workshop supplies',
    description: 'Welding, fabrication and safety supplies for workshops, plants and sites.',
    icon: 'flame',
    categories: [
      {
        name: 'Welding equipment',
        description: 'Welding equipment and the accessories that go with it.',
        examples: ['Welding equipment', 'Welding accessories'],
      },
      {
        name: 'Fabrication tools',
        description: 'Tools for cutting, shaping and assembling metalwork.',
        examples: ['Cutting tools', 'Shaping tools', 'Assembly tools'],
      },
      {
        name: 'Mechanical tools',
        description: 'Tools for mechanical maintenance and repair.',
        examples: ['Maintenance tools', 'Repair tools'],
      },
      {
        name: 'Mechanical spares',
        description: 'Spares sourced to your specification to keep equipment running.',
        examples: ['Sourced to specification'],
      },
      {
        name: 'Industrial safety equipment',
        description: 'Personal protective equipment (PPE) for sites and workshops.',
        examples: ['Hard hats', 'Gloves', 'Eye protection', 'Safety footwear'],
      },
    ],
  },
  {
    id: 'domestic-diy',
    name: 'Domestic & DIY',
    description: 'Home, garden and repair essentials for households.',
    icon: 'home',
    categories: [
      {
        name: 'Gardening tools',
        description: 'Tools for gardens, yards and grounds maintenance.',
        examples: ['Spades', 'Rakes', 'Garden hand tools'],
      },
      {
        name: 'Household repair tools',
        description: 'Tools for everyday repairs around the home.',
        examples: ['Repair kits', 'General household tools'],
      },
      {
        name: 'Household electrical fittings',
        description: 'Small electrical fittings for household use.',
        examples: ['Small fittings', 'Household electrical accessories'],
      },
      {
        name: 'DIY accessories',
        description: 'Accessories for home-improvement projects.',
        examples: ['Home-improvement accessories'],
      },
    ],
  },
];

export const catalogueQuoteCategories = catalogue.flatMap((f) => f.categories.map((c) => c.name));

/**
 * Search synonyms: common trade terms mapped to words that appear in the
 * catalogue. Keep this list short and literal.
 */
export const searchSynonyms: Record<string, string> = {
  ppe: 'safety',
  fixings: 'fasteners',
  fixing: 'fasteners',
  helmets: 'hard hats',
  boots: 'safety footwear',
  welder: 'welding',
  levels: 'spirit levels',
};
