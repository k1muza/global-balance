import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('products');

export default function ProductsPage() {
  return <PageContent page="products" />;
}
