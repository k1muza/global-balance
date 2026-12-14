import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('privacy');

export default function PrivacyPage() {
  return <PageContent page="privacy" />;
}
