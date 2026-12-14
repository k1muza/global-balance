import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('experience');

export default function ExperiencePage() {
  return <PageContent page="experience" />;
}
