import { Suspense } from 'react';
import { EnquiryBand, PageIntro } from '../../components/Blocks';
import { Catalogue, CatalogueFallback } from '../../components/Catalogue';
import { SiteLink } from '../../components/SiteLink';
import { catalogue } from '../../data/catalogue';
import { quoteHref } from '../../data/divisions';
import { PageSchema, pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('products');

export default function ProductsPage() {
  const catalogueSchema = {
    '@type': 'ItemList',
    name: 'Tools, hardware and industrial supply categories',
    numberOfItems: catalogue.reduce((sum, f) => sum + f.categories.length, 0),
    itemListElement: catalogue
      .flatMap((f) => f.categories)
      .map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
      })),
  };

  return (
    <>
      <PageSchema page="products" extra={[catalogueSchema]} />
      <PageIntro
        page="products"
        eyebrow="Product catalogue"
        title="Tools, hardware and industrial supplies catalogue"
      >
        <p>
          Browse tools, hardware and industrial supplies by category. We confirm price, availability
          and lead time when we quote.{' '}
          <SiteLink href="/solutions/hardware-industrial" className="link">
            How supply works
          </SiteLink>
        </p>
      </PageIntro>

      <Suspense fallback={<CatalogueFallback />}>
        <Catalogue />
      </Suspense>

      <EnquiryBand
        title="Have a full list? Send it in one enquiry."
        text="Combine tools, hardware, consumables and safety equipment in a single request and receive one itemised quotation."
        quoteHref={quoteHref('hardware-industrial', 'Mixed or bulk order')}
        quoteLabel="Send your list"
      />
    </>
  );
}
