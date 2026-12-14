import { Suspense } from 'react';
import { Breadcrumbs } from '../../components/Blocks';
import { Icon } from '../../components/Icon';
import { QuoteForm, QuoteFormFallback, QuoteFormNote } from '../../components/QuoteForm';
import { SiteLink } from '../../components/SiteLink';
import { altPhone, company, primaryPhone } from '../../data/site';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('quote');

const tips = [
  'Item names, sizes and quantities',
  'Site location and required timing',
  'Drawings, photos or a bill of quantities (attach them to your email)',
  'Any procurement or tender reference',
];

export default function RequestQuotePage() {
  return (
    <>
      <PageSchema page="quote" />
      <section className="border-b border-line bg-paper">
        <div className="container-site pt-6 pb-8 lg:pt-8 lg:pb-12">
          <Breadcrumbs page="quote" />
          <h1 className="h-page mt-8">Request a quote</h1>
          <p className="lead measure mt-4">
            Tell us what you need. We’ll prepare an email that you can review and send.
          </p>
          <ul
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            aria-label="Contact us directly"
          >
            <li>
              <a href={`mailto:${company.email}`} className="btn btn-secondary w-full sm:w-auto">
                <Icon name="mail" className="size-4" />
                Email us directly
              </a>
            </li>
            <li>
              <a href={`tel:${primaryPhone.tel}`} className="btn btn-secondary w-full sm:w-auto">
                <Icon name="phone" className="size-4" />
                Call {primaryPhone.display}
              </a>
            </li>
            <li className="flex items-center sm:ml-2">
              <span className="text-[0.95rem] text-muted">
                Alternative line:{' '}
                <a href={`tel:${altPhone.tel}`} className="link whitespace-nowrap">
                  {altPhone.display}
                </a>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section-tight bg-white">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <QuoteFormNote />
            <Suspense fallback={<QuoteFormFallback />}>
              <QuoteForm />
            </Suspense>
          </div>
          <aside className="space-y-6 lg:col-span-4" aria-label="Quotation help">
            <div className="border border-line p-6">
              <h2 className="font-display text-lg font-bold">What helps us quote</h2>
              <ul className="check-list mt-4 space-y-2.5 text-[0.95rem]">
                {tips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-paper p-6">
              <h2 className="font-display text-lg font-bold">How this form works</h2>
              <p className="mt-3 text-[0.95rem] text-muted">
                The form prepares an email draft on your device. You can open it in your email app
                or copy it, and we only receive it when you send it to {company.email}.
              </p>
              <SiteLink href="/privacy" className="link mt-4 inline-block text-[0.95rem]">
                Privacy policy
              </SiteLink>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
