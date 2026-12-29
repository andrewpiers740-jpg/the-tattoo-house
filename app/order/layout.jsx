import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Order Payment Details | The Tattoo House',
  description: 'Private order payment instructions for The Tattoo House clients.',
  path: '/order/',
  noIndex: true,
});

export default function OrderLayout({ children }) {
  return children;
}
