import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('request-quote');

export default function RequestQuotePage() {
  return <PageContent page="request-quote" />;
}
