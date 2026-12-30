import { ARTISTS, ALL_DETAILED_SERVICES } from '@/src/config/site';
import { BLOG_POSTS } from '@/src/data/blogPosts';
import { SITE_URL } from '@/lib/seo';
import { CONTENT_UPDATED } from '@/src/data/pageFaqs';

export const dynamic = 'force-static';

export default async function sitemap() {
  // The date content was last edited. A build-time stamp would mark every page as changed on each deploy.

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/tattoo-near-me/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/piercing-studio-near-me/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/body-piercing-and-tattoo-near-me/', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/tattoo-artists-near-me/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/tattoo-studios-near-me/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/book-tattoo-studio-near-me/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/mobile-tattoo-artist/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/tattoo-aftercare/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/your-first-tattoo/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/preparing-for-a-tattoo/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/refund-policy/', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/flash-tattoo/', priority: 0.75, changeFrequency: 'weekly' },
    { path: '/mobile-tattoo-artist-near-me/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/faq-how-much-do-tattoos-cost/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/tattoo-voucher/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about-the-tattoo-house/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/contact-tattoo-shop-bundaberg/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/tattoo-ideas-and-meanings/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/privacy/', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/terms/', priority: 0.4, changeFrequency: 'yearly' },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency,
    priority,
  }));

  const artistRoutes = ARTISTS.map((artist) => ({
    url: `${SITE_URL}/artists/${artist.slug}/`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const serviceRoutes = ALL_DETAILED_SERVICES.map((serv) => ({
    url: `${SITE_URL}/services/${serv.slug}/`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: CONTENT_UPDATED,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...artistRoutes, ...serviceRoutes, ...blogRoutes];
}
