import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact Us | The Tattoo House Bundaberg & Mobile AU',
  description:
    'Contact The Tattoo House at 75 Bourbong St, Bundaberg QLD 4670. Call 0489 980 653, message on WhatsApp, or send a booking enquiry online.',
  path: '/contact/',
});

export default function ContactLayout({ children }) {
  return children;
}
