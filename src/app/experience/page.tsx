import { EnquiryBand, PageIntro, Photo, SectionHeading } from '../../components/Blocks';
import { Icon } from '../../components/Icon';
import { SiteLink } from '../../components/SiteLink';
import { quoteHref } from '../../data/divisions';
import { photos } from '../../data/images';
import { stages } from '../../data/stages';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('experience');

const RENOVATION = quoteHref('construction-engineering', 'Renovations & building maintenance');

const capabilities = [
  [
    'Project coordination',
    'Reporting, administration, planning and scheduling that keep everyone involved informed.',
  ],
  [
    'Cost control',
    'Cost baselines, cash flow management, payment certification and change control.',
  ],
  [
    'Quality management',
    'Quality parameters, review of contractor quality plans, inspection and handover.',
  ],
  [
    'Health and safety',
    'Safety management, the safety agent function and environmental control of sites.',
  ],
  [
    'Engineering management',
    'Coordination of architectural, civil, structural, mechanical and electrical disciplines.',
  ],
  [
    'Governance and reviews',
    'Clear responsibilities, project audits, risk reviews and reviews before each stage proceeds.',
  ],
];

export default function ExperiencePage() {
  return (
    <>
      <PageSchema page="experience" />
      <PageIntro
        page="experience"
        eyebrow="Experience"
        title="How we support construction projects"
        photo={photos.structureProgress}
        actions={
          <>
            <SiteLink href={RENOVATION} className="btn btn-primary">
              Request a minor works quote
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
            <SiteLink
              href={quoteHref('construction-engineering', 'Project management')}
              className="btn btn-secondary"
            >
              Ask about project management
            </SiteLink>
          </>
        }
      >
        <p>
          We help define the scope, plan the work and coordinate delivery and handover. Ask about
          project management or a quotation for minor works.
        </p>
      </PageIntro>

      <section className="section bg-white" aria-labelledby="minor-works-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="minor-works-title"
              eyebrow="Minor works"
              title="Minor renovations and maintenance"
            >
              <p>
                Ask for a quotation for tiling, painting, electrical fittings or door replacement.
                Share the site location and an outline of the work.
              </p>
            </SectionHeading>
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {['Tiling', 'Painting', 'Electrical fittings', 'Door replacement'].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 border border-line px-4 py-3 font-display font-bold text-navy-900"
                >
                  <Icon name="check" className="size-5 text-green-700" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-muted">
              Quotations for minor works combine materials and labour, so supply and workmanship are
              priced together.
            </p>
            <SiteLink href={RENOVATION} className="link-arrow mt-6">
              Request a renovation quote
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
          </div>
          <Photo
            photo={photos.electricalWorks}
            sizes="(min-width: 1024px) 45vw, 100vw"
            aspect="aspect-[4/3]"
            className="lg:col-span-6"
          />
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="stages-title">
        <div className="container-site">
          <SectionHeading
            id="stages-title"
            eyebrow="Project stages"
            title="Six stages from first idea to handover"
          >
            <p>
              Each stage is reviewed before the next proceeds, so decisions on scope, cost and risk
              are made with the right information.
            </p>
          </SectionHeading>
          <ol className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {stages.map((stage, index) => (
              <li key={stage.name} className="bg-white p-6 sm:p-7">
                <span className="font-display text-sm font-bold text-green-700">
                  Stage {index + 1}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold">{stage.name}</h3>
                <p className="mt-2 text-muted">{stage.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="capabilities-title">
        <div className="container-site">
          <SectionHeading
            id="capabilities-title"
            eyebrow="Project controls"
            title="What we apply at each stage"
          >
            <p>
              Quantity surveying, cost engineering, engineering management, health and safety, and
              quality management are offered in association with professional partners. The scope
              and specialist involvement are agreed for each project.
            </p>
          </SectionHeading>
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map(([term, text]) => (
              <div key={term} className="border-t-2 border-navy-800 pt-4">
                <dt className="font-display text-lg font-bold text-navy-900">{term}</dt>
                <dd className="mt-2 text-muted">{text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-4 border-t border-line pt-8 md:grid-cols-2">
            <p className="text-muted">
              Need tools or materials for the work?{' '}
              <SiteLink href="/solutions/hardware-industrial" className="link">
                Hardware and industrial supplies
              </SiteLink>
            </p>
            <p className="text-muted">
              Need software or computer security?{' '}
              <SiteLink href="/solutions/technology-security" className="link">
                Technology and security solutions
              </SiteLink>
            </p>
          </div>
        </div>
      </section>

      <EnquiryBand
        title="Planning building work? Tell us what is involved."
        text="Share the site location, an outline of the work and your timing, and we’ll prepare a quotation or discuss project support."
        quoteHref={quoteHref('construction-engineering')}
      />
    </>
  );
}
