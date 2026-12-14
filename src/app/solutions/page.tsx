import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('solutions');

export default function SolutionsPage() {
  return <PageContent page="solutions" />;
}
