import Image from 'next/image';
import type { ReactNode } from 'react';
import { divisions, type DivisionSlug } from '../data/divisions';
import type { SitePhoto } from '../data/images';
import { routes, trail, type RouteKey } from '../data/routes';
import { altPhone, primaryPhone } from '../data/site';
import { Icon } from './Icon';
import { SiteLink } from './SiteLink';

export function Breadcrumbs({ page }: { page: RouteKey }) {
  const chain = trail(page);
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
        {chain.map((key, index) => {
          const last = index === chain.length - 1;
          return (
            <li key={key} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="font-semibold text-navy-900">
                  {routes[key].name}
                </span>
              ) : (
                <>
                  <SiteLink
                    href={routes[key].path}
                    className="inline-flex min-h-6 items-center underline-offset-4 hover:text-navy-900 hover:underline"
                  >
                    {routes[key].name}
                  </SiteLink>
                  <span aria-hidden="true" className="text-navy-200">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Responsive photo with a fixed aspect frame and an optional credit. */
export function Photo({
  photo,
  sizes,
  className = '',
  aspect = 'aspect-[4/3]',
  priority = false,
  showCredit = true,
}: {
  photo: SitePhoto;
  sizes: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
  showCredit?: boolean;
}) {
  return (
    <figure className={className}>
      <div className={`relative overflow-hidden bg-navy-100 ${aspect}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          quality={70}
          loading={priority ? 'eager' : 'lazy'}
          {...(priority ? { fetchPriority: 'high' as const } : {})}
          className="object-cover"
          style={{ objectPosition: photo.position ?? '50% 50%' }}
        />
      </div>
      {showCredit && <figcaption className="photo-credit mt-2">{photo.credit}</figcaption>}
    </figure>
  );
}

/** Text-led page introduction with breadcrumbs and an optional photo. */
export function PageIntro({
  page,
  eyebrow,
  title,
  children,
  actions,
  photo,
  numeral,
}: {
  page: RouteKey;
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  photo?: SitePhoto;
  /** Outlined division numeral shown beside the eyebrow (decorative). */
  numeral?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <span
        aria-hidden="true"
        className="absolute top-0 right-[-4rem] hidden h-full w-48 -skew-x-[24deg] bg-navy-50 lg:block"
      />
      <div className="container-site relative pt-6 pb-10 sm:pb-12 lg:pt-8 lg:pb-16">
        <Breadcrumbs page={page} />
        <div
          className={`mt-8 grid gap-8 lg:mt-10 lg:items-center lg:gap-14 ${photo ? 'lg:grid-cols-12' : ''}`}
        >
          <div className={photo ? 'lg:col-span-7' : 'max-w-3xl'}>
            {numeral ? (
              <div className="flex items-end gap-4">
                <span aria-hidden="true" className="numeral text-[3.25rem] sm:text-[4.25rem]">
                  {numeral}
                </span>
                <p className="eyebrow pb-1">{eyebrow}</p>
              </div>
            ) : (
              <p className="eyebrow">{eyebrow}</p>
            )}
            <h1 className="h-page mt-4">{title}</h1>
            {children && <div className="lead measure mt-5 space-y-4">{children}</div>}
            {actions && (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
            )}
          </div>
          {photo && (
            <div className="relative lg:col-span-5">
              <span
                aria-hidden="true"
                className="absolute -top-3 -left-3 hidden h-24 w-3 bg-green-600 lg:block"
              />
              <Photo
                photo={photo}
                sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
                aspect="aspect-[16/10] lg:aspect-[4/3]"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  children,
  id,
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className={`h-section ${eyebrow ? 'mt-3' : ''}`}>
        {title}
      </h2>
      {children && <div className="lead measure mt-4 space-y-4">{children}</div>}
    </div>
  );
}

/** The shared enquiry band: branded, without worksite photography. */
export function EnquiryBand({
  title = 'What can we help you source, build or develop?',
  text = 'Send an item list, a project scope or a brief description of what you need.',
  quoteHref = '/request-quote',
  quoteLabel = 'Request a quote',
}: {
  title?: string;
  text?: string;
  quoteHref?: string;
  quoteLabel?: string;
}) {
  return (
    <section
      className="on-dark relative overflow-hidden bg-navy-900 text-white"
      aria-labelledby="enquiry-band-title"
    >
      <span
        aria-hidden="true"
        className="absolute top-0 right-[8%] hidden h-full w-40 -skew-x-[24deg] bg-navy-800 md:block"
      />
      <span
        aria-hidden="true"
        className="absolute top-0 right-[calc(8%+10.5rem)] hidden h-full w-6 -skew-x-[24deg] bg-green-600 md:block"
      />
      <div className="container-site relative py-12 sm:py-14 lg:py-20">
        <div className="max-w-2xl">
          <h2 id="enquiry-band-title" className="h-section text-white">
            {title}
          </h2>
          <p className="lead mt-4">{text}</p>
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <SiteLink href={quoteHref} className="btn btn-primary">
            {quoteLabel}
            <Icon name="arrowRight" className="size-4" />
          </SiteLink>
          <a href={`tel:${primaryPhone.tel}`} className="btn btn-outline-light">
            <Icon name="phone" className="size-4" />
            Call {primaryPhone.display}
          </a>
        </div>
        <p className="mt-5 text-sm text-navy-100">
          Alternative line:{' '}
          <a
            href={`tel:${altPhone.tel}`}
            className="font-semibold text-white underline underline-offset-4 hover:text-green-400"
          >
            {altPhone.display}
          </a>
        </p>
      </div>
    </section>
  );
}

/** Links to the other two divisions, for cross-division context. */
export function RelatedDivisions({
  current,
  title = 'Other divisions',
}: {
  current: DivisionSlug;
  title?: string;
}) {
  return (
    <section
      className="section-tight border-t border-line bg-white"
      aria-labelledby="related-divisions"
    >
      <div className="container-site">
        <h2 id="related-divisions" className="font-display text-xl font-bold text-navy-900">
          {title}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {divisions
            .filter((d) => d.slug !== current)
            .map((d) => (
              <li key={d.slug}>
                <SiteLink
                  href={d.href}
                  className="group flex h-full items-start justify-between gap-6 border border-line p-6 transition-colors hover:border-navy-800"
                >
                  <span>
                    <span className="font-display text-xs font-bold tracking-[0.12em] text-green-700 uppercase">
                      {d.label}
                    </span>
                    <span className="mt-1 block font-display text-lg font-bold text-navy-900 group-hover:text-green-800">
                      {d.name}
                    </span>
                    <span className="mt-2 block text-muted">{d.summary}</span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className="mt-6 size-5 text-navy-800 transition-transform group-hover:translate-x-1"
                  />
                </SiteLink>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
