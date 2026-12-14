import { Breadcrumbs } from '../../components/Blocks';
import { Icon } from '../../components/Icon';
import { SiteLink } from '../../components/SiteLink';
import { divisions, quoteHref } from '../../data/divisions';
import { addressLines, company } from '../../data/site';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('contact');

export default function ContactPage() {
  return (
    <>
      <PageSchema page="contact" includeOrganization />
      <section className="border-b border-line bg-paper">
        <div className="container-site pt-6 pb-10 lg:pt-8 lg:pb-14">
          <Breadcrumbs page="contact" />
          <h1 className="h-page mt-8">Contact our Harare team</h1>
          <p className="lead measure mt-4">
            Call or email about supplies, construction work or technology services. For a quotation,
            share a list or a brief description of what you need.
          </p>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {company.phones.map((phone) => (
              <li key={phone.tel}>
                <a
                  href={`tel:${phone.tel}`}
                  className="group flex h-full items-center gap-4 border border-line bg-white p-5 hover:border-navy-800"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center bg-green-700 text-white">
                    <Icon name="phone" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm text-muted">{phone.label}</span>
                    <span className="block font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                      {phone.display}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${company.email}`}
                className="group flex h-full items-center gap-4 border border-line bg-white p-5 hover:border-navy-800"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center bg-navy-800 text-white">
                  <Icon name="mail" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted">Email</span>
                  <span className="block font-display text-lg font-bold break-all text-navy-900 group-hover:text-green-800">
                    {company.email}
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-tight bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="h-section">Head office</h2>
            <address className="mt-5 text-lg leading-relaxed not-italic">
              <span className="block font-display font-bold text-navy-900">
                {company.legalName}
              </span>
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={company.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-arrow mt-6"
            >
              <Icon name="pin" className="size-4" />
              Find the Waterfalls area on Google Maps
              <span className="sr-only">(opens in a new tab)</span>
              <Icon name="external" className="size-4" />
            </a>
            <p className="mt-4 text-muted">Please call to confirm the address before visiting.</p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="h-section">Start a quotation</h2>
            <p className="mt-3 text-lg text-muted">
              Choose a division to open the quotation form with your enquiry already categorised.
            </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {divisions.map((d) => (
                <li key={d.slug}>
                  <SiteLink
                    href={quoteHref(d.slug)}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span>
                      <span className="block font-display text-xs font-bold tracking-[0.12em] text-green-700 uppercase">
                        {d.label}
                      </span>
                      <span className="block font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                        {d.name} quotation
                      </span>
                    </span>
                    <Icon
                      name="arrowRight"
                      className="size-5 text-navy-800 transition-transform group-hover:translate-x-1"
                    />
                  </SiteLink>
                </li>
              ))}
              <li>
                <SiteLink
                  href="/request-quote?division=not-sure"
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="block font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                    General or combined enquiry
                  </span>
                  <Icon
                    name="arrowRight"
                    className="size-5 text-navy-800 transition-transform group-hover:translate-x-1"
                  />
                </SiteLink>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
