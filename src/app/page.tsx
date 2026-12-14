import Image from 'next/image';
import { EnquiryBand, SectionHeading } from '../components/Blocks';
import { Icon, type IconName } from '../components/Icon';
import { SiteLink } from '../components/SiteLink';
import { catalogue } from '../data/catalogue';
import { divisions } from '../data/divisions';
import { photos, type SitePhoto } from '../data/images';
import { company, primaryPhone } from '../data/site';
import { PageSchema, pageMetadata } from '../lib/seo';

export const metadata = pageMetadata('home');

const divisionIcons: Record<string, IconName> = {
  'hardware-industrial': 'tools',
  'construction-engineering': 'helmet',
  'technology-security': 'code',
};

const divisionActions: Record<string, { href: string; label: string }[]> = {
  'hardware-industrial': [
    { href: '/solutions/hardware-industrial', label: 'Browse hardware supplies' },
    { href: '/products', label: 'View product catalogue' },
  ],
  'construction-engineering': [
    { href: '/solutions/construction-engineering', label: 'Explore construction services' },
  ],
  'technology-security': [
    { href: '/solutions/technology-security', label: 'Explore technology services' },
  ],
};

function HeroTile({
  photo,
  label,
  className,
  sizes,
}: {
  photo: SitePhoto;
  label: string;
  className: string;
  sizes: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-navy-800 ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        quality={70}
        loading="eager"
        className="object-cover"
        style={{ objectPosition: photo.position }}
      />
      <span className="absolute bottom-0 left-0 inline-flex items-center gap-2 bg-navy-950/90 px-3 py-1.5 font-display text-xs font-bold tracking-[0.12em] text-white uppercase sm:text-sm">
        <span aria-hidden="true" className="slash" />
        {label}
      </span>
    </div>
  );
}

const steps = [
  {
    title: 'Send your list or brief',
    text: 'Share item names and quantities, a scope of works or a short description of the software or system you need.',
  },
  {
    title: 'We confirm the details',
    text: 'We check specifications, options, availability and anything else needed to price your request accurately.',
  },
  {
    title: 'Receive your quotation',
    text: 'You receive a written quotation for your approval or procurement process, with the next steps set out.',
  },
];

export default function HomePage() {
  return (
    <>
      <PageSchema page="home" includeOrganization />

      <section className="on-dark grid-lines relative overflow-hidden bg-navy-900 text-white">
        {/* Angled split, echoing the slanted banner of the logo. */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 right-[-8rem] hidden w-[44%] -skew-x-[18deg] border-l-[14px] border-green-600 bg-navy-800 lg:block"
        />
        <div className="container-site relative grid gap-10 pt-10 pb-12 sm:pt-14 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-20">
          <div className="lg:col-span-7">
            <p className="eyebrow">Established {company.foundingYear} · Harare, Zimbabwe</p>
            <h1 className="h-display mt-5 text-white">
              Industrial supplies, construction support and technology.
            </h1>
            <p className="lead measure mt-5">
              From Harare, we source tools and hardware, support renovations and construction
              projects, and develop software and install computer security systems for
              organisations.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <SiteLink href="/request-quote" className="btn btn-primary">
                Request a quote
                <Icon name="arrowRight" className="size-4" />
              </SiteLink>
              <a href="#divisions" className="btn btn-outline-light">
                Explore our divisions
              </a>
            </div>
            <p className="mt-6 text-navy-100">
              Prefer to talk?{' '}
              <a
                href={`tel:${primaryPhone.tel}`}
                className="font-semibold text-white underline underline-offset-4 hover:text-green-400"
              >
                Call {primaryPhone.display}
              </a>
            </p>
          </div>

          <div className="lg:col-span-5" aria-label="Our three divisions" role="group">
            <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-2 lg:grid-rows-2">
              <HeroTile
                photo={photos.fasteners}
                label="Supply"
                className="aspect-[3/4] lg:row-span-2 lg:aspect-auto"
                sizes="(min-width: 1024px) 22vw, 33vw"
              />
              <HeroTile
                photo={photos.masonryWorks}
                label="Build"
                className="aspect-[3/4] lg:aspect-[4/3.4]"
                sizes="(min-width: 1024px) 22vw, 33vw"
              />
              <HeroTile
                photo={photos.workstation}
                label="Innovate"
                className="aspect-[3/4] lg:aspect-[4/3.4]"
                sizes="(min-width: 1024px) 22vw, 33vw"
              />
            </div>
            <p className="mt-3 text-xs text-navy-200 lg:text-right">
              Build: company photo. Supply and Innovate: illustrative, Unsplash.
            </p>
          </div>
        </div>
      </section>

      <section id="divisions" className="section bg-white" aria-labelledby="divisions-title">
        <div className="container-site">
          <SectionHeading
            id="divisions-title"
            eyebrow="Three divisions"
            title="Supply. Build. Innovate."
          >
            <p>
              Choose the part of the business that fits your requirement, or send one enquiry that
              covers more than one.
            </p>
          </SectionHeading>
          <ul className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-3">
            {divisions.map((d) => (
              <li
                key={d.slug}
                className="flex flex-col border border-line border-t-4 border-t-navy-800 bg-white p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center bg-navy-50 text-navy-800">
                    <Icon name={divisionIcons[d.slug] ?? 'layers'} className="size-6" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-[0.12em] text-green-700 uppercase">
                    {d.label}
                  </span>
                </div>
                <h3 className="h-card mt-5">
                  <SiteLink href={d.href} className="hover:text-green-800 hover:underline">
                    {d.name}
                  </SiteLink>
                </h3>
                <p className="mt-3 text-muted">{d.summary}</p>
                <ul className="check-list mt-5 space-y-2 text-[0.95rem]">
                  {d.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3 pt-7">
                  {divisionActions[d.slug]?.map((action, index) => (
                    <SiteLink
                      key={action.href}
                      href={action.href}
                      className={index === 0 ? 'link-arrow' : 'link'}
                    >
                      {action.label}
                      {index === 0 && <Icon name="arrowRight" className="size-4" />}
                    </SiteLink>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section-tight border-y border-line bg-paper"
        aria-labelledby="catalogue-title"
      >
        <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="eyebrow">Product catalogue</p>
            <h2 id="catalogue-title" className="h-section mt-3">
              Looking for a specific item?
            </h2>
            <p className="lead mt-4">
              Search our tools, hardware and industrial supply categories, then request a quotation
              for price and availability.
            </p>
            <form action="/products" method="get" role="search" className="mt-6 flex max-w-md">
              <label htmlFor="home-search" className="sr-only">
                Search products and categories
              </label>
              <input
                id="home-search"
                name="q"
                type="search"
                placeholder="Angle grinder, bolts, PPE…"
                className="field-input min-w-0 flex-1"
                maxLength={60}
              />
              <button type="submit" className="btn btn-secondary -ml-px shrink-0 px-4">
                <Icon name="search" className="size-5" />
                <span className="sr-only sm:not-sr-only">Search</span>
              </button>
            </form>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {catalogue.map((family) => (
              <li key={family.id}>
                <SiteLink
                  href={`/products?category=${family.id}`}
                  className="group flex h-full items-center justify-between gap-4 border border-line bg-white px-5 py-4 transition-colors hover:border-navy-800"
                >
                  <span>
                    <span className="block font-display font-bold text-navy-900 group-hover:text-green-800">
                      {family.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">
                      {family.categories.length} categories
                    </span>
                  </span>
                  <Icon name="arrowRight" className="size-5 text-navy-800" />
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="about-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">About us</p>
            <h2 id="about-title" className="h-section mt-3">
              Based in Harare since {company.foundingYear}
            </h2>
            <p className="lead mt-4">
              {company.name} began by supplying tools and hardware. Today, we also support
              construction projects and provide technology services.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
              {[
                ['Established', String(company.foundingYear)],
                ['Head office', 'Waterfalls, Harare'],
                ['Company', 'Registered in Zimbabwe'],
                ['Divisions', 'Supply, Build, Innovate'],
              ].map(([term, value]) => (
                <div key={term} className="bg-white p-4">
                  <dt className="text-sm text-muted">{term}</dt>
                  <dd className="mt-1 font-display font-bold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
            <SiteLink href="/about" className="link-arrow mt-8">
              About {company.name}
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold text-navy-900">
              How a quotation works
            </h2>
            <ol className="mt-6 space-y-px bg-line">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-5 bg-white py-6 first:pt-0">
                  <span
                    aria-hidden="true"
                    className="font-display text-3xl leading-none font-extrabold text-green-600"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold">{step.title}</h3>
                    <p className="mt-1.5 text-muted">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-4 border-l-4 border-green-600 bg-paper px-5 py-4 text-[0.95rem] text-ink">
              Prices, availability and lead times are confirmed in each quotation. We do not publish
              prices online because they change with supply conditions.
            </p>
          </div>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
