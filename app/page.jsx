import HomeClient from '@/components/HomeClient';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'The Tattoo House | Bundaberg Tattoo & Piercing Studio',
  description:
    'Bundaberg appointment-only tattoo & piercing studio at 75 Bourbong St QLD, plus mobile services Australia-wide. Rated 4.9/5 across 425 reviews.',
  path: '/',
});

export default function HomePage() {
  return <HomeClient />;
}
