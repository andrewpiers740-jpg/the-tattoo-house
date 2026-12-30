import { SITE } from '@/src/config/site';

export const SITE_URL = `https://${SITE.domain}`;

/**
 * Normalizes a relative path to ensure a single leading and trailing slash.
 * Query strings and hashes are stripped so canonicals never duplicate.
 */
export function normalizePath(path = '/') {
  const withoutQuery = String(path).split('?')[0].split('#')[0].trim();
  if (!withoutQuery || withoutQuery === '/') return '/';
  const cleaned = withoutQuery.replace(/^\/+|\/+$/g, '');
  return `/${cleaned}/`;
}

export function canonicalUrl(path = '/') {
  const normalized = normalizePath(path);
  return `${SITE_URL}${normalized}`;
}

/**
 * Builds consistent Next.js App Router metadata with a strict
 * self-referencing canonical URL, synced OG/Twitter tags, and robots flags.
 */
export function buildMetadata({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  noIndex = false,
}) {
  const url = canonicalUrl(path);
  const ogImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image.startsWith('/') ? image : `/${image}`}`
    : `${SITE_URL}/images/og-studio.jpg`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE.name,
      locale: 'en_AU',
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
