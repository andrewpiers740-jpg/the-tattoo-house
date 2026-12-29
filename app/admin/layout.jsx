import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Admin Reply Portal | The Tattoo House',
  description: 'Private staff administration portal for The Tattoo House.',
  path: '/admin/',
  noIndex: true,
});

export default function AdminLayout({ children }) {
  return children;
}
