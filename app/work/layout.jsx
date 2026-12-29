import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Selected Portfolio Work | The Tattoo House Bundaberg',
  description:
    'Browse custom tattoos and sterile body piercings by Sami Grace Atkins, Mikaela Atkins & Shannon Cooney at The Tattoo House Bundaberg QLD.',
  path: '/work/',
});

export default function WorkLayout({ children }) {
  return children;
}
