import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('about');

export default function AboutPage() {
  return <PageContent page="about" />;
}
