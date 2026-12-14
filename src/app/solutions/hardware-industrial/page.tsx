import {
  EnquiryBand,
  PageIntro,
  Photo,
  RelatedDivisions,
  SectionHeading,
} from '../../../components/Blocks';
import { Icon } from '../../../components/Icon';
import { SiteLink } from '../../../components/SiteLink';
import { catalogue } from '../../../data/catalogue';
import { quoteHref } from '../../../data/divisions';
import { photos } from '../../../data/images';
import { routes } from '../../../data/routes';
import { company } from '../../../data/site';
import { PageSchema, pageMetadata, serviceSchema } from '../../../lib/seo';

export const metadata = pageMetadata('hardware');

const familyIcon = { tools: 'tools', bolt: 'bolt', flame: 'flame', home: 'home' } as const;

const ordering = [
  {
    title: 'Send your list',
    text: 'A bill of materials, a photo of the item or a description with sizes and quantities.',
  },
  {
    title: 'We confirm sourcing',
    text: 'We check availability, suitable alternatives and lead times with our suppliers.',
  },
  {
    title: 'Receive a quotation',
    text: 'An itemised quotation for your approval or procurement process.',
  },
  {
    title: 'Collection or delivery',
    text: 'Collection or delivery arrangements are agreed with you when you order.',
  },
];

const customers = [
  ['Construction contractors', 'Tools, fixings and consumables for active sites.'],
  ['Workshops and fabricators', 'Welding, cutting and mechanical supplies.'],
  ['Institutions and companies', 'Supply against formal requests for quotation.'],
  ['Households', 'Repair, garden and home-improvement essentials.'],
];

export default function HardwarePage() {
  return (
    <>
      <PageSchema
        page="hardware"
        extra={[
          serviceSchema({
            name: 'Hardware & Industrial Supplies',
            description: routes.hardware.description,
            services: catalogue.map((f) => f.name),
          }),
        ]}
      />
      <PageIntro
        page="hardware"
        numeral="01"
        eyebrow="Supply"
        title="Tools, hardware and industrial supplies in Harare"
        photo={photos.toolWall}
        actions={
          <>
            <SiteLink
              href={quoteHref('hardware-industrial', 'Mixed or bulk order')}
              className="btn btn-primary"
            >
              Send your list for a quote
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
            <SiteLink href="/products" className="btn btn-secondary">
              View product catalogue
            </SiteLink>
          </>
        }
      >
        <p>
          Power and hand tools, fasteners, electrical and plumbing hardware, welding equipment and
          safety supplies for sites, workshops and homes. Send one list and receive one itemised
          quotation.
        </p>
      </PageIntro>

      <section className="section bg-white" aria-labelledby="families-title">
        <div className="container-site">
          <SectionHeading
            id="families-title"
            eyebrow="What we supply"
            title="Four product families"
          >
            <p>
              Supply is where {company.name} began in {company.foundingYear}. Choose a family to see
              its categories and examples in the catalogue, or request a quote for a specific
              category.
            </p>
          </SectionHeading>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {catalogue.map((family) => (
              <li
                key={family.id}
                className="grid gap-5 py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="flex gap-4 lg:col-span-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center bg-navy-50 text-navy-800">
                    <Icon name={familyIcon[family.icon]} className="size-6" />
                  </span>
                  <div>
                    <h3 className="h-card">
                      <SiteLink
                        href={`/products?category=${family.id}`}
                        className="hover:text-green-800 hover:underline"
                      >
                        {family.name}
                      </SiteLink>
                    </h3>
                    <p className="mt-1.5 text-muted">{family.description}</p>
                  </div>
                </div>
                <ul className="flex flex-wrap gap-2 lg:col-span-5">
                  {family.categories.map((c) => (
                    <li key={c.name}>
                      <SiteLink
                        href={quoteHref('hardware-industrial', c.name)}
                        className="inline-flex min-h-10 items-center border border-line bg-paper px-3 text-[0.95rem] text-ink hover:border-navy-800 hover:text-navy-900"
                      >
                        {c.name}
                        <span className="sr-only"> (request a quote)</span>
                      </SiteLink>
                    </li>
                  ))}
                </ul>
                <div className="lg:col-span-3 lg:text-right">
                  <SiteLink href={`/products?category=${family.id}`} className="link-arrow">
                    View in catalogue<span className="sr-only">: {family.name.toLowerCase()}</span>
                    <Icon name="arrowRight" className="size-4" />
                  </SiteLink>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted">
            Select a category name to open the quotation form with that category already chosen.
          </p>
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="ordering-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Ordering</p>
            <h2 id="ordering-title" className="h-section mt-3">
              Send a list or ask about one item
            </h2>
            <p className="lead mt-4">
              Tell us the sizes and quantities you need. We’ll confirm availability, options and
              lead time in your quotation.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <SiteLink
                href={quoteHref('hardware-industrial', 'Mixed or bulk order')}
                className="btn btn-primary"
              >
                Request a bulk or mixed quote
              </SiteLink>
              <SiteLink href={quoteHref('hardware-industrial')} className="btn btn-secondary">
                Ask about one item
              </SiteLink>
            </div>
            <Photo
              photo={photos.welding}
              sizes="(min-width: 1024px) 38vw, 100vw"
              aspect="aspect-[16/9]"
              className="mt-10"
            />
          </div>
          <div className="lg:col-span-7">
            <ol className="grid gap-4 sm:grid-cols-2">
              {ordering.map((step, index) => (
                <li key={step.title} className="border border-line bg-white p-6">
                  <span className="font-display text-sm font-bold text-green-700">
                    Step {index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-l-4 border-green-600 bg-white px-5 py-4 text-[0.95rem]">
              We do not publish prices or stock levels online, as they change with supply
              conditions. Each quotation confirms price, availability and lead time.
            </p>
            <h3 className="mt-10 font-display text-xl font-bold">Who we supply</h3>
            <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {customers.map(([term, text]) => (
                <div key={term} className="border-t-2 border-navy-800 pt-3">
                  <dt className="font-display font-bold text-navy-900">{term}</dt>
                  <dd className="mt-1 text-muted">{text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <RelatedDivisions
        current="hardware-industrial"
        title="Need building work or technology as well?"
      />

      <EnquiryBand
        title="Send us your list of tools, hardware or consumables."
        text="Combine tools, fixings, consumables and safety equipment in one request and receive one itemised quotation."
        quoteHref={quoteHref('hardware-industrial', 'Mixed or bulk order')}
        quoteLabel="Send your list"
      />
    </>
  );
}
