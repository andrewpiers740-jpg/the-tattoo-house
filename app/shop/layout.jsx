import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Tattoo & Aftercare Supplies Shop | The Tattoo House',
  description:
    'Shop tattoo studio supplies, digital gift vouchers & aftercare essentials shipped Australia-wide from The Tattoo House in Bundaberg QLD.',
  path: '/shop/',
});

export default function ShopLayout({ children }) {
  return children;
}
