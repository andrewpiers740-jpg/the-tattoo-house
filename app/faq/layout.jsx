import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'FAQs & Preparation | The Tattoo House Bundaberg QLD',
  description:
    'Answers on deposits, 18+ Queensland ID laws, tattoo & piercing prep, mobile bookings Australia-wide, rescheduling, and gift vouchers.',
  path: '/faq/',
});

export default function FaqLayout({ children }) {
  return children;
}
