import { EnquiryBand, PageIntro, SectionHeading } from '../../components/Blocks';
import { Icon } from '../../components/Icon';
import { SiteLink } from '../../components/SiteLink';
import { divisions } from '../../data/divisions';
import { photos } from '../../data/images';
import { company } from '../../data/site';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('about');

const principles = [
  ['Integrity', 'Honest, transparent quotations and dealings.'],
  ['Quality', 'Products and work suited to real working conditions.'],
  ['Customer focus', 'Responses shaped around each customer’s requirements.'],
  [
    'Safety and responsibility',
    'Responsible use of tools and equipment, and safe working on site.',
  ],
];

export default function AboutPage() {
  return (
    <>
      <PageSchema page="about" includeOrganization />
      <PageIntro
        page="about"
        eyebrow="About us"
        title={`A Harare business established in ${company.foundingYear}`}
        photo={photos.harareCity}
      >
        <p>
          {company.legalName} began by supplying tools, hardware and construction materials. Today,
          we also provide construction support, software development and computer security systems
          installation.
        </p>
      </PageIntro>

      <section className="section bg-white" aria-labelledby="story-title">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              id="story-title"
              eyebrow="Our story"
              title="From hardware supply to three divisions"
            />
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink">
              <p>
                {company.name} is a Zimbabwean registered company with its head office in
                Waterfalls, Harare. The business was founded in {company.foundingYear} to supply
                tools, hardware and construction support materials to construction firms, workshops,
                fabricators and households.
              </p>
              <p>
                Alongside supply, the company supports renovations and construction projects, with
                specialist disciplines provided in association with professional partners. It also
                develops software and computer applications, installs computer security systems and
                offers technology consultancy.
              </p>
            </div>
            <div className="mt-10 border-l-4 border-green-600 pl-6">
              <h3 className="font-display text-lg font-bold">Our mission</h3>
              <p className="mt-2 text-lg leading-relaxed text-ink">
                We supply tools and materials, support building projects and provide technology
                services that meet our customers’ requirements.
              </p>
            </div>
          </div>
          <aside className="lg:col-span-5" aria-labelledby="facts-title">
            <h2 id="facts-title" className="sr-only">
              Company facts
            </h2>
            <dl className="divide-y divide-line border-y border-line">
              {[
                ['Registered name', company.legalName],
                ['Established', String(company.foundingYear)],
                [
                  'Head office',
                  `${company.address.street}, ${company.address.locality}, ${company.address.city}`,
                ],
                ['Divisions', 'Supply · Build · Innovate'],
              ].map(([term, value]) => (
                <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 py-4">
                  <dt className="text-muted">{term}</dt>
                  <dd className="font-display font-bold text-navy-900">{value}</dd>
                </div>
              ))}
            </dl>
            <figure className="mt-8 bg-navy-900 p-7 text-white">
              <blockquote className="font-display text-xl leading-snug font-bold">
                {company.tagline}
              </blockquote>
              <figcaption className="mt-3 text-sm text-navy-100">Company tagline</figcaption>
            </figure>
          </aside>
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="divisions-title">
        <div className="container-site">
          <SectionHeading
            id="divisions-title"
            eyebrow="What we do"
            title="Supply. Build. Innovate."
          />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {divisions.map((d) => (
              <li key={d.slug}>
                <SiteLink
                  href={d.href}
                  className="group flex h-full flex-col border border-line bg-white p-7 transition-colors hover:border-navy-800"
                >
                  <span className="font-display text-sm font-bold tracking-[0.12em] text-green-700 uppercase">
                    {d.label}
                  </span>
                  <span className="mt-2 font-display text-xl font-bold text-navy-900 group-hover:text-green-800">
                    {d.name}
                  </span>
                  <span className="mt-3 text-muted">{d.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-display text-sm font-bold text-navy-800">
                    View services <Icon name="arrowRight" className="size-4" />
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="principles-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              id="principles-title"
              eyebrow="How we work"
              title="Principles behind every quotation"
            >
              <p>
                The company is led by a Managing Director, with operations, sales and administration
                supporting all three divisions.
              </p>
            </SectionHeading>
          </div>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:col-span-7">
            {principles.map(([term, text]) => (
              <div key={term} className="border-t-2 border-navy-800 pt-3">
                <dt className="font-display text-lg font-bold text-navy-900">{term}</dt>
                <dd className="mt-1 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <EnquiryBand />
    </>
  );
}
