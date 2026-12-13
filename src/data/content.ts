/** Shared marketing content used on more than one page. */
import type { IconName } from './icons';

export const industries: { title: string; text: string; icon: IconName }[] = [
  {
    title: 'Construction & infrastructure',
    text: 'Tools, fixings and consumables for sites, plus project management and cost control for building works.',
    icon: 'construction',
  },
  {
    title: 'Manufacturing & industrial operations',
    text: 'Maintenance tools, mechanical spares and industrial safety equipment to keep operations running.',
    icon: 'factory',
  },
  {
    title: 'Engineering & fabrication',
    text: 'Welding equipment, fabrication tools and workshop consumables for metalwork and engineering shops.',
    icon: 'flame',
  },
  {
    title: 'Corporate organisations',
    text: 'Consolidated procurement, software and computer applications, and computer security systems.',
    icon: 'building',
  },
  {
    title: 'Institutional procurement',
    text: 'Formal quotations against requests for quotation, with clear itemisation for procurement records.',
    icon: 'landmark',
  },
  {
    title: 'Small & medium enterprises',
    text: 'Practical supplies, renovations and technology support sized for growing businesses.',
    icon: 'store',
  },
  {
    title: 'Residential & domestic customers',
    text: 'Household repair tools, gardening tools, electrical fittings and DIY accessories.',
    icon: 'house',
  },
];

export const strengths: { title: string; text: string }[] = [
  {
    title: 'Quality-focused supply',
    text: 'Durable products that meet the needs of sites, workshops and homes.',
  },
  {
    title: 'Competitive pricing',
    text: 'Quotations kept competitive through established supplier relationships.',
  },
  {
    title: 'Responsive service',
    text: 'Prompt, tailored answers on availability, pricing and lead times.',
  },
  {
    title: 'Industry knowledge',
    text: 'Product knowledge built through supplying the construction and industrial sectors since 2019.',
  },
  {
    title: 'Multidisciplinary capability',
    text: 'Supplies, project support and technology from a single accountable company.',
  },
  {
    title: 'Supplier relationships',
    text: 'Partnerships that widen the range of products we can source.',
  },
  {
    title: 'Professional project support',
    text: 'Planning, reporting, cost and governance disciplines applied to your project.',
  },
  {
    title: 'Commitment to innovation',
    text: 'Adapting to evolving technology and market trends, including our own technology division.',
  },
];

export const coreValues: { title: string; text: string }[] = [
  { title: 'Integrity', text: 'We uphold honesty and transparency in all operations.' },
  {
    title: 'Quality',
    text: 'We supply reliable and durable products, and deliver work that meets industry needs.',
  },
  { title: 'Customer focus', text: 'We ensure responsive service and tailored solutions.' },
  {
    title: 'Innovation',
    text: 'We continuously adapt to evolving technological and market trends.',
  },
  {
    title: 'Professionalism',
    text: 'We conduct business with knowledge, respect and consistency.',
  },
  {
    title: 'Safety & responsibility',
    text: 'We encourage responsible use of tools and equipment, and safe working on site.',
  },
  { title: 'Teamwork', text: 'We value collaboration within our workforce and with our partners.' },
];

export const strategicObjectives: string[] = [
  'Expand our product range and improve supply availability.',
  'Strengthen business partnerships and distribution channels.',
  'Provide responsive customer service and technical support.',
  'Promote continuous learning and staff capacity development.',
  'Grow our presence in the hardware, construction and technology segments.',
];

export const vision =
  'To be one of Zimbabwe’s leading providers of quality tools, hardware, construction support and technology solutions, recognised for excellence, reliability and innovation.';

export const mission =
  'To supply high-quality tools, hardware and construction products, and to deliver dependable project and technology services, at competitive prices while providing exceptional service, promoting innovation and supporting sustainable growth in the construction, industrial and business sectors.';

/** Documented project delivery approach (company profile, “Our approach to projects”). */
export const projectPhases: { name: string; text: string }[] = [
  {
    name: 'Initiation',
    text: 'Confirm the need, objectives, stakeholders and the governance that will guide the project.',
  },
  {
    name: 'Concept',
    text: 'Explore options and outline the scope, constraints and an early view of cost.',
  },
  {
    name: 'Pre-feasibility',
    text: 'Narrow the options, test key assumptions and identify the principal risks.',
  },
  {
    name: 'Feasibility',
    text: 'Develop the preferred option with cost estimates, a schedule and a risk register.',
  },
  {
    name: 'Implementation',
    text: 'Deliver the works with planning, cost control, quality and safety management.',
  },
  {
    name: 'Close-out',
    text: 'Inspect, hand over, settle final accounts and record lessons learned.',
  },
];
