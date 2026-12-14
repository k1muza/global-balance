import Image from 'next/image';
import logo from '../assets/brand/logo-lockup.png';
import { divisions } from '../data/divisions';
import { addressLines, company } from '../data/site';
import { Icon } from './Icon';
import { SiteLink } from './SiteLink';

const companyLinks = [
  { href: '/about', label: 'About us' },
  { href: '/solutions', label: 'Solutions overview' },
  { href: '/products', label: 'Product catalogue' },
  { href: '/experience', label: 'Experience' },
  { href: '/contact', label: 'Contact' },
  { href: '/request-quote', label: 'Request a quote' },
];

export function Footer() {
  return (
    <footer data-site-footer className="border-t border-line bg-paper text-ink">
      <div className="container-site grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-4">
          <SiteLink href="/" className="inline-block" aria-label={`${company.name}, home`}>
            <Image
              src={logo}
              alt=""
              width={200}
              height={52}
              sizes="200px"
              className="h-auto w-[200px]"
            />
          </SiteLink>
          <p className="mt-5 max-w-sm leading-relaxed text-muted">
            Hardware and industrial supplies, construction support and technology services from
            Waterfalls, Harare.
          </p>
          <p className="mt-4 max-w-sm font-display text-[0.95rem] leading-snug font-semibold text-navy-800">
            {company.tagline}
          </p>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold tracking-[0.12em] text-navy-900 uppercase">
            Divisions
          </h2>
          <ul className="mt-4 space-y-1">
            {divisions.map((d) => (
              <li key={d.slug}>
                <SiteLink
                  href={d.href}
                  className="inline-flex min-h-10 items-center text-ink hover:text-green-800 hover:underline"
                >
                  {d.name}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-display text-sm font-bold tracking-[0.12em] text-navy-900 uppercase">
            Company
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-1">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <SiteLink
                  href={link.href}
                  className="inline-flex min-h-10 items-center text-ink hover:text-green-800 hover:underline"
                >
                  {link.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold tracking-[0.12em] text-navy-900 uppercase">
            Contact
          </h2>
          <address className="mt-4 space-y-3 not-italic">
            <p className="flex gap-3 leading-relaxed">
              <Icon name="pin" className="mt-1 size-4 text-green-700" />
              <span>
                {addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            {company.phones.map((phone) => (
              <p key={phone.tel}>
                <a
                  href={`tel:${phone.tel}`}
                  className="inline-flex min-h-10 items-center gap-3 font-semibold text-navy-900 hover:text-green-800"
                >
                  <Icon name="phone" className="size-4 text-green-700" />
                  {phone.display}
                </a>
              </p>
            ))}
            <p>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex min-h-10 items-center gap-3 font-semibold break-all text-navy-900 hover:text-green-800"
              >
                <Icon name="mail" className="size-4 text-green-700" />
                {company.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="bg-navy-900 text-navy-100">
        <div className="container-site flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. Registered in Zimbabwe.
          </p>
          <p className="flex items-center gap-5">
            <span className="font-display font-bold text-white">{company.motto}</span>
            <SiteLink
              href="/privacy"
              className="inline-flex min-h-10 items-center text-white underline underline-offset-4 hover:text-green-400"
            >
              Privacy policy
            </SiteLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
