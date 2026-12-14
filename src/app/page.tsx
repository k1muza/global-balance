import { PageContent, pageMetadata } from '../lib/pages';

export const generateMetadata = () => pageMetadata('home');

export default function HomePage() {
  return <PageContent page="home" />;
}
