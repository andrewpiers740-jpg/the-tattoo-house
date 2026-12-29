import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Book Tattoo or Piercing | The Tattoo House Bundaberg',
  description:
    'Reserve an appointment-only tattoo or piercing session in Bundaberg QLD or mobile Australia-wide. $300 AUD deposit locks confirmed dates.',
  path: '/booking/',
});

export default function BookingLayout({ children }) {
  return children;
}
