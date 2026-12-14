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
import { PageSchema, pageMetadata, serviceSchema } from '../../../lib/seo';

export const metadata = pageMetadata('technology');

const SOFTWARE = quoteHref('technology-security', 'Software development');
const SECURITY = quoteHref('technology-security', 'Computer security systems installation');

const services: { icon: IconName; title: string; prompt: string; href: string; cta: string }[] = [
  {
    icon: 'code',
    title: 'Software development',
    prompt: 'Tell us which workflow or task your software needs to support and who will use it.',
    href: SOFTWARE,
    cta: 'Discuss a software project',
  },
  {
    icon: 'monitor',
    title: 'Computer applications',
    prompt: 'Tell us what application you need and how your team will use it.',
    href: quoteHref('technology-security', 'Computer applications'),
    cta: 'Ask about an application',
  },
  {
    icon: 'shield',
    title: 'Computer security systems installation',
    prompt:
      'Describe your current computer systems, the devices involved and what you need installed.',
    href: SECURITY,
    cta: 'Discuss a security installation',
  },
  {
    icon: 'compass',
    title: 'Technology consultancy',
    prompt: 'Tell us what you want to change and where you need advice on your computer systems.',
    href: quoteHref('technology-security', 'Technology & computer systems consultancy'),
    cta: 'Request technology advice',
  },
];

export default function TechnologyPage() {
  return (
    <>
      <PageSchema
        page="technology"
        extra={[
          serviceSchema({
            name: 'Technology & Security Solutions',
            description: routes.technology.description,
            services: services.map((s) => s.title),
          }),
        ]}
      />
      <PageIntro
        page="technology"
        numeral="03"
        eyebrow="Innovate"
        title="Software development and computer security in Harare"
        photo={photos.softwarePlanning}
        actions={
          <>
            <SiteLink href={SOFTWARE} className="btn btn-primary">
              Discuss a software project
              <Icon name="arrowRight" className="size-4" />
            </SiteLink>
            <SiteLink href={SECURITY} className="btn btn-secondary">
              Discuss computer security installation
            </SiteLink>
          </>
        }
      >
        <p>
          We develop software and computer applications, install computer security systems and
          advise organisations on their computer systems.
        </p>
      </PageIntro>

      <section className="section bg-white" aria-labelledby="services-title">
        <div className="container-site">
          <SectionHeading id="services-title" eyebrow="Services" title="Four technology services">
            <p>
              Each service has its own quotation path, so your enquiry reaches us with the right
              context.
            </p>
          </SectionHeading>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((s) => (
              <li
                key={s.title}
                className="flex flex-col border border-line border-t-4 border-t-navy-800 p-6 sm:p-8"
              >
                <span className="inline-flex size-11 items-center justify-center bg-navy-50 text-navy-800">
                  <Icon name={s.icon} className="size-6" />
                </span>
                <h3 className="h-card mt-5">{s.title}</h3>
                <p className="mt-3 text-muted">{s.prompt}</p>
                <SiteLink href={s.href} className="link-arrow mt-auto pt-6">
                  {s.cta}
                  <Icon name="arrowRight" className="size-4" />
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-line bg-paper" aria-labelledby="brief-title">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              id="brief-title"
              eyebrow="Starting a project"
              title="What to include in your brief"
            >
              <p>
                For software, describe the task, the users and the systems already in use. For
                security installation, describe the environment and your requirements. We’ll discuss
                the scope and what information is needed for a quotation.
              </p>
            </SectionHeading>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="border-t-2 border-navy-800 pt-3">
                <dt className="font-display text-lg font-bold text-navy-900">
                  For software and applications
                </dt>
                <dd className="mt-2">
                  <ul className="check-list space-y-1.5 text-muted">
                    <li>The task or workflow to support</li>
                    <li>Who will use it, and how many people</li>
                    <li>Systems or spreadsheets in use today</li>
                  </ul>
                </dd>
              </div>
              <div className="border-t-2 border-navy-800 pt-3">
                <dt className="font-display text-lg font-bold text-navy-900">
                  For security installation
                </dt>
                <dd className="mt-2">
                  <ul className="check-list space-y-1.5 text-muted">
                    <li>The site and number of computers or devices</li>
                    <li>What is installed at the moment</li>
                    <li>What you need installed and by when</li>
                  </ul>
                </dd>
              </div>
            </dl>
          </div>
          <Photo
            photo={photos.workstation}
            sizes="(min-width: 1024px) 45vw, 100vw"
            aspect="aspect-[16/10]"
            className="lg:col-span-6"
          />
        </div>
      </section>

      <RelatedDivisions current="technology-security" />

      <EnquiryBand
        title="Tell us about your software or security requirement."
        text="A short description of the task, the users and your current systems is enough to start the conversation."
        quoteHref={quoteHref('technology-security')}
      />
    </>
  );
}
