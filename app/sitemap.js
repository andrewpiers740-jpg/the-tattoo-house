import { ARTISTS, BLOG_POSTS, ALL_DETAILED_SERVICES } from '@/src/config/site';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

export default async function sitemap() {
  const now = new Date().toISOString();

  const staticRoutes = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/tattoo-services/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/piercing-services/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services/', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/artists/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/work/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/booking/', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/studio-mobile/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/aftercare-guide/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/your-first-tattoo/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/preparing-for-your-appointment/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/refund-policy/', priority: 0.6, changeFrequency: 'yearly' },
    { path: '/flash-days/', priority: 0.75, changeFrequency: 'weekly' },
    { path: '/tour-dates/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/faq/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/gift-cards/', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/about/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/contact/', priority: 0.85, changeFrequency: 'monthly' },
    { path: '/blog/', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/privacy/', priority: 0.4, changeFrequency: 'yearly' },
    { path: '/terms/', priority: 0.4, changeFrequency: 'yearly' },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const artistRoutes = ARTISTS.map((artist) => ({
    url: `${SITE_URL}/artists/${artist.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const serviceRoutes = ALL_DETAILED_SERVICES.map((serv) => ({
    url: `${SITE_URL}/services/${serv.slug}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...artistRoutes, ...serviceRoutes, ...blogRoutes];
}
