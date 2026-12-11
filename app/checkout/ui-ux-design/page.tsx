import type { Metadata } from 'next';
import PaymentPage from '@/components/PaymentPage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Checkout — UI/UX Design',
  description: 'Checkout for the Dedic Infotech UI/UX design course.',
  path: '/checkout/ui-ux-design',
});

export default function Page() {
  return <PaymentPage />;
}
