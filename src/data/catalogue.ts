/**
 * Product-category catalogue. This lists the categories the company
 * supplies; it is not an inventory. No prices, SKUs, stock levels or
 * manufacturer relationships are published.
 */
import type { IconName } from './icons';

export interface CatalogueItem {
  slug: string;
  name: string;
  description: string;
  examples: string[];
  icon: IconName;
  /** The value pre-selected in the quote form's category field. */
  enquiryCategory: string;
}

export interface CatalogueGroup {
  slug: string;
  name: string;
  code: string;
  description: string;
  items: CatalogueItem[];
}

export const catalogue: CatalogueGroup[] = [
  {
    slug: 'tools-equipment',
    name: 'Tools & Equipment',
    code: 'A',
    description: 'Powered and manual tools for construction, maintenance and workshop use.',
    items: [
      {
        slug: 'power-tools',
        name: 'Power tools',
        description: 'Corded and cordless tools for drilling, cutting, grinding and finishing.',
        examples: ['Drills', 'Angle grinders', 'Sanders', 'Cutters'],
        icon: 'drill',
        enquiryCategory: 'Power tools',
      },
      {
        slug: 'hand-tools',
        name: 'Hand tools',
        description: 'Everyday tools for trades, maintenance crews and workshops.',
        examples: ['Hammers', 'Spanners', 'Pliers', 'Screwdrivers'],
        icon: 'hammer',
        enquiryCategory: 'Hand tools',
      },
      {
        slug: 'measuring-tools',
        name: 'Measuring tools',
        description: 'Instruments for setting out, levelling and precise measurement.',
        examples: ['Tape measures', 'Spirit levels', 'Callipers'],
        icon: 'ruler',
        enquiryCategory: 'Measuring tools',
      },
      {
        slug: 'workshop-equipment',
        name: 'Workshop equipment',
        description: 'Equipment that keeps a workshop productive and organised.',
        examples: ['Workbench equipment', 'Tool storage', 'Clamping'],
        icon: 'toolbox',
        enquiryCategory: 'Workshop equipment & consumables',
      },
      {
        slug: 'consumables',
        name: 'Consumables',
        description: 'Recurring items for cutting, grinding, sanding and general use.',
        examples: ['Cutting discs', 'Grinding discs', 'Abrasives'],
        icon: 'cog',
        enquiryCategory: 'Workshop equipment & consumables',
      },
    ],
  },
  {
    slug: 'hardware-building',
    name: 'Hardware & Building Components',
    code: 'B',
    description: 'Fixings, fittings and building accessories for new work and maintenance.',
    items: [
      {
        slug: 'fasteners',
        name: 'Fasteners',
        description: 'Fixings for structural, joinery and general assembly work.',
        examples: ['Bolts', 'Nuts', 'Screws', 'Washers'],
        icon: 'nut',
        enquiryCategory: 'Fasteners & fittings',
      },
      {
        slug: 'fittings',
        name: 'Fittings',
        description: 'Fittings for doors, frames, fixtures and general building work.',
        examples: ['Hinges', 'Brackets', 'General fittings'],
        icon: 'wrench',
        enquiryCategory: 'Fasteners & fittings',
      },
      {
        slug: 'building-accessories',
        name: 'Building accessories',
        description: 'Accessories that complete construction and renovation work.',
        examples: ['Site accessories', 'Finishing accessories'],
        icon: 'building',
        enquiryCategory: 'Fasteners & fittings',
      },
      {
        slug: 'electrical-hardware',
        name: 'Electrical hardware',
        description: 'Hardware for electrical installation and maintenance.',
        examples: ['Fittings', 'Accessories', 'Installation hardware'],
        icon: 'plug',
        enquiryCategory: 'Electrical hardware',
      },
      {
        slug: 'plumbing-hardware',
        name: 'Plumbing hardware',
        description: 'Hardware for water supply, drainage and plumbing repairs.',
        examples: ['Fittings', 'Connectors', 'Repair hardware'],
        icon: 'droplet',
        enquiryCategory: 'Plumbing hardware',
      },
      {
        slug: 'paint-accessories',
        name: 'Paint accessories',
        description: 'Tools and consumables for surface preparation and painting.',
        examples: ['Brushes', 'Rollers', 'Preparation consumables'],
        icon: 'paintbrush',
        enquiryCategory: 'Paint accessories',
      },
    ],
  },
  {
    slug: 'industrial-workshop',
    name: 'Industrial & Workshop Supplies',
    code: 'C',
    description: 'Supplies for fabrication, maintenance and safe industrial operations.',
    items: [
      {
        slug: 'welding-equipment',
        name: 'Welding equipment',
        description: 'Welding equipment and the accessories that go with it.',
        examples: ['Welding equipment', 'Welding accessories'],
        icon: 'flame',
        enquiryCategory: 'Welding equipment',
      },
      {
        slug: 'fabrication-tools',
        name: 'Fabrication tools',
        description: 'Tools for cutting, shaping and assembling metalwork.',
        examples: ['Cutting tools', 'Shaping tools', 'Assembly tools'],
        icon: 'construction',
        enquiryCategory: 'Fabrication & mechanical tools',
      },
      {
        slug: 'mechanical-tools',
        name: 'Mechanical tools',
        description: 'Tools for mechanical maintenance and repair.',
        examples: ['Maintenance tools', 'Repair tools'],
        icon: 'wrench',
        enquiryCategory: 'Fabrication & mechanical tools',
      },
      {
        slug: 'mechanical-spares',
        name: 'Mechanical spares',
        description: 'Spares sourced to keep equipment running.',
        examples: ['Sourced to your specification'],
        icon: 'cog',
        enquiryCategory: 'Mechanical spares',
      },
      {
        slug: 'industrial-safety',
        name: 'Industrial safety equipment',
        description: 'Personal protective equipment for sites and workshops.',
        examples: ['Hard hats', 'Gloves', 'Eye protection', 'Safety footwear'],
        icon: 'hard-hat',
        enquiryCategory: 'Industrial safety equipment',
      },
    ],
  },
  {
    slug: 'domestic-diy',
    name: 'Domestic & DIY',
    code: 'D',
    description: 'Home, garden and repair essentials for households.',
    items: [
      {
        slug: 'gardening-tools',
        name: 'Gardening tools',
        description: 'Tools for gardens, yards and grounds maintenance.',
        examples: ['Spades', 'Rakes', 'Garden hand tools'],
        icon: 'shovel',
        enquiryCategory: 'Gardening & DIY',
      },
      {
        slug: 'household-repair-tools',
        name: 'Household repair tools',
        description: 'Tools for everyday repairs around the home.',
        examples: ['Repair kits', 'General household tools'],
        icon: 'hammer',
        enquiryCategory: 'Gardening & DIY',
      },
      {
        slug: 'electrical-fittings',
        name: 'Electrical fittings',
        description: 'Small electrical fittings for household use.',
        examples: ['Small fittings', 'Household electrical accessories'],
        icon: 'plug',
        enquiryCategory: 'Electrical hardware',
      },
      {
        slug: 'diy-accessories',
        name: 'DIY accessories',
        description: 'Accessories for home-improvement projects.',
        examples: ['Home-improvement accessories'],
        icon: 'store',
        enquiryCategory: 'Gardening & DIY',
      },
    ],
  },
];
