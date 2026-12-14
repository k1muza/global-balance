import { PageContent, pageMetadata } from '../../lib/pages';

export const generateMetadata = () => pageMetadata('contact');

export default function ContactPage() {
  return <PageContent page="contact" />;
}
