import { Breadcrumbs } from '../../components/Blocks';
import { addressLines, company } from '../../data/site';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('privacy');

export default function PrivacyPage() {
  return (
    <>
      <PageSchema page="privacy" />
      <section className="border-b border-line bg-paper">
        <div className="container-site pt-6 pb-10 lg:pt-8 lg:pb-12">
          <Breadcrumbs page="privacy" />
          <h1 className="h-page mt-8">Privacy policy</h1>
          <p className="mt-3 text-muted">Last updated 14 December 2026</p>
        </div>
      </section>
      <section className="section-tight bg-white">
        <div className="container-site">
          <div className="max-w-[68ch] space-y-4 text-lg leading-relaxed [&_a]:font-semibold [&_a]:text-navy-800 [&_a]:underline [&_a]:decoration-green-600 [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
            <p>
              This policy explains how {company.legalName} (“we”, “us”) handles personal information
              in connection with this website. We aim to collect only what we need to respond to
              your enquiries.
            </p>
            <h2>The quotation form</h2>
            <p>
              The quotation form prepares a draft on your device. We receive the information you
              include when you send us an email or contact us by phone. The website does not store
              or transmit what you type into the form.
            </p>
            <h2>Cookies and tracking</h2>
            <p>This website does not use analytics, advertising cookies or tracking scripts.</p>
            <h2>How we use information you send us</h2>
            <ul>
              <li>To respond to enquiries and prepare quotations.</li>
              <li>To supply products and deliver services you request.</li>
              <li>To keep business and accounting records.</li>
            </ul>
            <p>
              If a supplier or professional partner is needed to fulfil your request, for example to
              source a product or provide a specialist service, the relevant details of your
              requirement may be shared with them for that purpose.
            </p>
            <h2>Your rights</h2>
            <p>
              You may ask to see, correct or delete personal information we hold about you, subject
              to our legal obligations, including those under Zimbabwe’s Cyber and Data Protection
              Act [Chapter 12:07].
            </p>
            <h2>External links</h2>
            <p>
              The map link on our contact page opens Google Maps, which is operated by Google under
              its own privacy policy.
            </p>
            <h2>Contact</h2>
            <p>
              For privacy questions, email <a href={`mailto:${company.email}`}>{company.email}</a>{' '}
              or write to us at {addressLines.join(', ')}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
