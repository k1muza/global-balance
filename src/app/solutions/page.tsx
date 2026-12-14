import { EnquiryBand, PageIntro, Photo } from '../../components/Blocks';
import { Icon } from '../../components/Icon';
import { SiteLink } from '../../components/SiteLink';
import { divisions, quoteHref } from '../../data/divisions';
import { photos } from '../../data/images';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('solutions');

const divisionPhotos = {
  'hardware-industrial': photos.toolWall,
  'construction-engineering': photos.structureProgress,
  'technology-security': photos.softwarePlanning,
} as const;

const details = {
  'hardware-industrial': {
    intro:
      'Send a bill of materials, a single item or a recurring consumables order. We quote for tools, fixings, fittings, welding and safety supplies for contractors, workshops, institutions and households.',
    secondary: { href: '/products', label: 'Browse the product catalogue' },
  },
  'construction-engineering': {
    intro:
      'We help plan and coordinate building work, from minor renovations to projects that need scheduling, reporting and cost control. Specialist disciplines are provided in association with professional partners.',
    secondary: { href: '/experience', label: 'See how we support projects' },
  },
  'technology-security': {
    intro:
      'We develop software and computer applications, install computer security systems and advise organisations on their computer systems. Tell us what you need and who will use it.',
    secondary: undefined,
  },
} as const;

export default function SolutionsPage() {
  return (
    <>
      <PageSchema page="solutions" />
      <PageIntro
        page="solutions"
        eyebrow="Solutions"
        title="Three divisions for supplies, projects and technology."
      >
        <p>
          Choose a division for product categories, service details and the right quotation form.
        </p>
      </PageIntro>

      <nav aria-label="Divisions" className="border-b border-line bg-white">
        <div className="container-site">
          <ul className="grid gap-px bg-line sm:grid-cols-3">
            {divisions.map((d) => (
              <li key={d.slug} className="bg-white">
                <a
                  href={`#${d.slug}`}
                  className="group flex min-h-16 items-center justify-between gap-3 px-1 py-4 sm:px-5"
                >
                  <span>
                    <span className="block font-display text-xs font-bold tracking-[0.12em] text-green-700 uppercase">
                      {d.label}
                    </span>
                    <span className="block font-display font-bold text-navy-900 group-hover:text-green-800">
                      {d.name}
                    </span>
                  </span>
                  <Icon name="chevronDown" className="size-5 text-navy-800" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="bg-white">
        {divisions.map((d, index) => {
          const info = details[d.slug];
          return (
            <section
              key={d.slug}
              id={d.slug}
              aria-labelledby={`${d.slug}-title`}
              className={`section ${index > 0 ? 'border-t border-line' : ''}`}
            >
              <div className="container-site grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-16">
                <Photo
                  photo={divisionPhotos[d.slug]}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  aspect="aspect-[16/10]"
                  className={`lg:col-span-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                />
                <div className="lg:col-span-6">
                  <div className="flex items-end gap-3">
                    <span aria-hidden="true" className="numeral text-[2.75rem]">
                      0{index + 1}
                    </span>
                    <p className="eyebrow pb-0.5">{d.label}</p>
                  </div>
                  <h2 id={`${d.slug}-title`} className="h-section mt-3">
                    <SiteLink href={d.href} className="hover:text-green-800 hover:underline">
                      {d.name}
                    </SiteLink>
                  </h2>
                  <p className="lead mt-4">{info.intro}</p>
                  <ul className="check-list mt-6 space-y-2">
                    {d.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <SiteLink href={d.href} className="btn btn-secondary">
                      {d.name}
                      <Icon name="arrowRight" className="size-4" />
                    </SiteLink>
                    <SiteLink href={quoteHref(d.slug)} className="link sm:ml-3">
                      Request a quote<span className="sr-only"> for {d.name.toLowerCase()}</span>
                    </SiteLink>
                  </div>
                  {info.secondary && (
                    <p className="mt-5">
                      <SiteLink href={info.secondary.href} className="link">
                        {info.secondary.label}
                      </SiteLink>
                    </p>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section
        className="section-tight border-t border-line bg-paper"
        aria-labelledby="combined-title"
      >
        <div className="container-site grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <h2 id="combined-title" className="font-display text-2xl font-extrabold">
              When a project needs more than one division
            </h2>
            <p className="mt-3 text-lg text-muted">
              For a renovation, ask about project support and sourcing the required tools, fittings
              or materials together. One enquiry can cover supplies, building work and technology.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <SiteLink href="/request-quote?division=not-sure" className="btn btn-primary">
              Send one combined enquiry
            </SiteLink>
          </div>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
