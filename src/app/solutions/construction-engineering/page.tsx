import {
  EnquiryBand,
  PageIntro,
  Photo,
  RelatedDivisions,
  SectionHeading,
} from '../../../components/Blocks';
import { Icon, type IconName } from '../../../components/Icon';
import { SiteLink } from '../../../components/SiteLink';
import { quoteHref } from '../../../data/divisions';
import { photos } from '../../../data/images';
import { routes } from '../../../data/routes';
import { stages } from '../../../data/stages';
import { PageSchema, pageMetadata, serviceSchema } from '../../../lib/seo';

export const metadata = pageMetadata('construction');

interface Service {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  items: string[];
  partner?: boolean;
  cta: { label: string; href: string };
}

const services: Service[] = [
  {
    id: 'renovations',
    icon: 'home',
    title: 'Renovations and building maintenance',
    text: 'Itemised quotations for minor renovation and maintenance works that combine materials and labour, so supply and workmanship come from one company.',
    items: [
      'Tiling',
      'Painting',
      'Electrical fittings',
      'Door replacement',
      'General building maintenance and construction support',
    ],
    cta: {
      label: 'Request a renovation quote',
      href: quoteHref('construction-engineering', 'Renovations & building maintenance'),
    },
  },
  {
    id: 'project-management',
    icon: 'clipboard',
    title: 'Project management',
    text: 'Planning, reporting and governance for organisations that need project capacity for a building project without a permanent in-house team.',
    items: [
      'Project design, implementation and operation',
      'Planning, scheduling, reporting and administration',
      'Project guidelines and manuals',
      'Governance structures, mandates and responsibilities',
      'Project audits, risk reviews and reviews before each project stage proceeds',
      'Facilitation of technical, financial, and hazard and operability (HAZOP) reviews',
    ],
    cta: {
      label: 'Discuss project management',
      href: quoteHref('construction-engineering', 'Project management'),
    },
  },
  {
    id: 'specialist-support',
    icon: 'ruler',
    title: 'Specialist engineering support',
    text: 'Quantity surveying, cost engineering, engineering management, health and safety, and quality management are offered in association with professional partners. The scope and specialist involvement are agreed for each project.',
    items: [
      'Cost estimation, cost baselines and quantity surveying',
      'Cash flow, payment certification, re-measurement and change control',
      'Coordination of architectural, civil, structural, mechanical and electrical disciplines',
      'Safety management, the safety agent function and environmental control of sites',
      'Quality parameters, contractor quality plan reviews, inspection and handover',
    ],
    partner: true,
    cta: {
      label: 'Ask about specialist support',
      href: quoteHref('construction-engineering', 'Construction & engineering consultancy'),
    },
  },
];

const sitePhotos = [
  photos.craneScaffold,
  photos.reinforcementMesh,
  photos.masonryWorks,
  photos.surveyTeam,
];

const clients = [
  ['Property owners and developers', 'Planning, cost control and site coordination.'],
  ['Institutions and NGOs', 'Renovations, maintenance and minor works.'],
  [
    'Organisations without project teams',
    'Project management capacity for the duration of a project.',
  ],
  ['Contractors', 'Additional project controls and reporting.'],
];

export default function ConstructionPage() {
  return (
    <>
      <PageSchema
        page="construction"
        extra={[
          serviceSchema({
            name: 'Construction & Engineering',
            description: routes.construction.description,
            services: [
              'Renovations and building maintenance',
              'Construction support',
              'Project management',
              'Quantity surveying (in association with partners)',
            ],
          }),
        ]}
      />
      <PageIntro
        page="construction"
        numeral="02"
        eyebrow="Build"
        title="Renovations, construction support and project management in Harare"
        photo={photos.siteSlabPour}
        actions={
          <>
            <SiteLink
              href={quoteHref('construction-engineering', 'Renovations & building maintenance')}
              className="btn btn-primary"
            >
              Request a renovation quote
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
            <SiteLink
              href={quoteHref('construction-engineering', 'Project management')}
              className="btn btn-secondary"
            >
              Discuss project management
            </SiteLink>
          </>
        }
      >
        <p>
          We help plan and coordinate building work, from minor renovations to projects that require
          scheduling, reporting and cost control.
        </p>
      </PageIntro>

      <section className="section bg-white" aria-labelledby="services-title">
        <div className="container-site">
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title="How we can help with your building work"
          />
          <nav aria-label="Construction services" className="mt-8 flex flex-wrap gap-2">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex min-h-10 items-center border border-line px-4 font-display text-sm font-bold text-navy-800 hover:border-navy-800"
              >
                {s.title}
              </a>
            ))}
          </nav>
          <div className="mt-10 space-y-6">
            {services.map((s) => (
              <article
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="grid gap-6 border border-line p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-5">
                  <span className="inline-flex size-11 items-center justify-center bg-navy-50 text-navy-800">
                    <Icon name={s.icon} className="size-6" />
                  </span>
                  <h3 id={`${s.id}-title`} className="h-card mt-4 text-2xl">
                    {s.title}
                  </h3>
                  {s.partner && (
                    <p className="mt-3 inline-flex items-center gap-2 bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                      In association with professional partners
                    </p>
                  )}
                  <p className="mt-3 text-muted">{s.text}</p>
                  <SiteLink href={s.cta.href} className="link-arrow mt-6">
                    {s.cta.label}
                    <Icon name="arrowRight" className="size-4" />
                  </SiteLink>
                </div>
                <ul className="check-list space-y-2.5 lg:col-span-7 lg:border-l lg:border-line lg:pl-10">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-sm text-muted">
            Where a service is provided in association with partners, the specialist is engaged for
            that project. We do not claim professional registrations or accreditations on their
            behalf.
          </p>
        </div>
      </section>

      <section className="section bg-navy-950 text-white" aria-labelledby="on-site-title">
        <div className="container-site">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow text-green-400">On site</p>
              <h2 id="on-site-title" className="h-section mt-3 text-white">
                Building work from our company profile
              </h2>
            </div>
            <p className="text-navy-100 lg:col-span-5">
              Scaffolding, reinforcement, formwork and setting out: the site stages where planning,
              coordination and the right materials matter most.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {sitePhotos.map((photo) => (
              <li key={photo.alt} className="relative">
                <Photo
                  photo={photo}
                  sizes="(min-width: 1280px) 300px, (min-width: 1024px) 23vw, 50vw"
                  aspect="aspect-[4/5]"
                  showCredit={false}
                />
              </li>
            ))}
          </ul>
          <p className="photo-credit mt-3 text-navy-200">Photos: Global Balance Investments</p>
        </div>
      </section>

      <section
        className="section-tight border-y border-line bg-paper"
        aria-labelledby="stages-title"
      >
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              id="stages-title"
              eyebrow="Project stages"
              title="Six stages from first idea to handover"
            >
              <p>
                Each stage is reviewed before the next proceeds, so decisions on scope, cost and
                risk are made with the right information.
              </p>
            </SectionHeading>
            <SiteLink href="/experience" className="link-arrow shrink-0">
              How we support projects
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
          </div>
          <ol className="mt-8 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
            {stages.map((stage, index) => (
              <li key={stage.name} className="bg-white p-4">
                <span className="font-display text-sm font-bold text-green-700">
                  Stage {index + 1}
                </span>
                <span className="mt-1 block font-display font-bold text-navy-900">
                  {stage.name}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="clients-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="clients-title"
              eyebrow="Who we work with"
              title="Support sized to the project"
            />
            <div className="mt-8 border-l-4 border-green-600 bg-paper p-6">
              <h3 className="font-display text-lg font-bold">Materials for your project</h3>
              <p className="mt-2 text-muted">
                Tools, fittings and consumables for building work can be quoted through our supply
                division at the same time.
              </p>
              <SiteLink href="/solutions/hardware-industrial" className="link mt-4 inline-block">
                Hardware and industrial supplies
              </SiteLink>
            </div>
          </div>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
            {clients.map(([term, text]) => (
              <div key={term} className="border-t-2 border-navy-800 pt-3">
                <dt className="font-display text-lg font-bold text-navy-900">{term}</dt>
                <dd className="mt-1 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <RelatedDivisions current="construction-engineering" />

      <EnquiryBand
        title="Discuss your renovation, construction or project management requirement."
        text="Share the site location, an outline of the work and your timing. We’ll discuss the scope and prepare a quotation."
        quoteHref={quoteHref('construction-engineering')}
      />
    </>
  );
}
