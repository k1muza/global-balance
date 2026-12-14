import type { Metadata } from 'next';
import { company, absoluteUrl, organizationId, siteUrl } from '../data/site';
import { divisions } from '../data/divisions';
import { routes, SITE_NAME, trail, type RouteKey } from '../data/routes';

const OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: `${SITE_NAME}: Supply. Build. Innovate.`,
};

export function pageMetadata(key: RouteKey): Metadata {
  const route = routes[key];
  const canonical = absoluteUrl(route.path);
  const fullTitle = route.titleAbsolute ? route.title : `${route.title} | ${SITE_NAME}`;

  return {
    title: route.titleAbsolute ? { absolute: route.title } : route.title,
    description: route.description,
    ...(canonical ? { alternates: { canonical } } : {}),
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: fullTitle,
      description: route.description,
      locale: 'en_GB',
      ...(canonical ? { url: canonical, images: [OG_IMAGE] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: route.description,
      ...(canonical ? { images: [OG_IMAGE.url] } : {}),
    },
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** LocalBusiness node built only from verified company facts. */
export function organizationSchema() {
  const origin = siteUrl();
  return {
    '@type': 'LocalBusiness',
    '@id': organizationId(),
    name: company.legalName,
    alternateName: company.name,
    ...(origin
      ? { url: `${origin}/`, logo: `${origin}/icon-512.png`, image: `${origin}/og-image.jpg` }
      : {}),
    foundingDate: String(company.foundingYear),
    slogan: company.tagline,
    description:
      'Harare company supplying tools, hardware and industrial supplies, supporting renovations and construction projects, and providing software development and computer security systems installation.',
    email: company.email,
    telephone: company.phones[0].tel,
    contactPoint: company.phones.map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.tel,
      email: company.email,
      contactType: 'sales',
      areaServed: 'ZW',
      availableLanguage: ['en'],
    })),
    address: {
      '@type': 'PostalAddress',
      streetAddress: company.address.street,
      addressLocality: `${company.address.locality}, ${company.address.city}`,
      addressRegion: company.address.region,
      addressCountry: company.address.countryCode,
    },
    areaServed: { '@type': 'Country', name: 'Zimbabwe' },
    knowsAbout: divisions.map((d) => d.name),
  };
}

export function breadcrumbSchema(key: RouteKey) {
  const chain = trail(key);
  return {
    '@type': 'BreadcrumbList',
    itemListElement: chain.map((k, index) => {
      const url = absoluteUrl(routes[k].path);
      return {
        '@type': 'ListItem',
        position: index + 1,
        name: routes[k].name,
        ...(url ? { item: url } : {}),
      };
    }),
  };
}

interface ServiceSchemaInput {
  name: string;
  description: string;
  services: string[];
}

export function serviceSchema({ name, description, services }: ServiceSchemaInput) {
  return {
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    provider: { '@id': organizationId() },
    areaServed: { '@type': 'Country', name: 'Zimbabwe' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name,
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service },
      })),
    },
  };
}

/** Builds one @graph per page: WebPage, breadcrumbs and any extra nodes. */
export function PageSchema({
  page,
  extra = [],
  includeOrganization = false,
}: {
  page: RouteKey;
  extra?: object[];
  includeOrganization?: boolean;
}) {
  const route = routes[page];
  const url = absoluteUrl(route.path);
  const graph: object[] = [
    {
      '@type': page === 'contact' ? 'ContactPage' : page === 'about' ? 'AboutPage' : 'WebPage',
      ...(url ? { '@id': `${url}#webpage`, url } : {}),
      name: route.title,
      description: route.description,
      inLanguage: 'en-GB',
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        ...(siteUrl() ? { url: `${siteUrl()}/` } : {}),
      },
      about: { '@id': organizationId() },
    },
    ...(page === 'home' ? [] : [breadcrumbSchema(page)]),
    ...(includeOrganization ? [organizationSchema()] : []),
    ...extra,
  ];
  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />;
}
