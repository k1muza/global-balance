import type { Metadata } from 'next';
import { Icon } from '../components/Icon';
import { SiteLink } from '../components/SiteLink';
import { divisions } from '../data/divisions';

export const metadata: Metadata = {
  title: 'Page not found',
  description: 'The page you were looking for could not be found.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="section bg-paper">
      <div className="container-site">
        <div className="max-w-3xl">
          <p className="eyebrow">Error 404</p>
          <h1 className="h-page mt-4">Page not found</h1>
          <p className="lead mt-4">Check the address or choose a section below.</p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            <li>
              <SiteLink
                href="/"
                className="group flex h-full items-center justify-between gap-4 border border-line bg-white p-5 hover:border-navy-800"
              >
                <span className="font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                  Home page
                </span>
                <Icon name="arrowRight" className="size-5 text-navy-800" />
              </SiteLink>
            </li>
            <li>
              <SiteLink
                href="/products"
                className="group flex h-full items-center justify-between gap-4 border border-line bg-white p-5 hover:border-navy-800"
              >
                <span className="font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                  Product catalogue
                </span>
                <Icon name="arrowRight" className="size-5 text-navy-800" />
              </SiteLink>
            </li>
            {divisions.map((d) => (
              <li key={d.slug}>
                <SiteLink
                  href={d.href}
                  className="group flex h-full items-center justify-between gap-4 border border-line bg-white p-5 hover:border-navy-800"
                >
                  <span className="font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                    {d.name}
                  </span>
                  <Icon name="arrowRight" className="size-5 text-navy-800" />
                </SiteLink>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-muted">
            Still can’t find it?{' '}
            <SiteLink href="/contact" className="link">
              Contact us
            </SiteLink>
          </p>
        </div>
      </div>
    </section>
  );
}
