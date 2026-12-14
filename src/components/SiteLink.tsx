import Link from 'next/link';
import type { ComponentProps } from 'react';

/**
 * Internal link without viewport prefetching. Visitors on metered or slow
 * mobile connections only download a page when they choose to open it.
 */
export function SiteLink(props: ComponentProps<typeof Link>) {
  return <Link prefetch={false} {...props} />;
}
