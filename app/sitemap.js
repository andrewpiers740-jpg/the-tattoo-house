import { BLOG_POSTS, ALL_DETAILED_SERVICES, SITE } from '@/src/config/site';

export default async function sitemap() {
  const baseUrl = process.env.APP_URL || 'https://thetattoohouse.com';

  const staticRoutes = [
    '',
    '/work/',
    '/tattoo-services/',
    '/piercing-services/',
    '/services/',
    '/artists/',
    '/studio-mobile/',
    '/aftercare-guide/',
    '/flash-days/',
    '/tour-dates/',
    '/faq/',
    '/gift-cards/',
    '/about/',
    '/contact/',
    '/blog/',
    '/privacy/',
    '/terms/',
    '/booking/'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes = ALL_DETAILED_SERVICES.map((serv) => ({
    url: `${baseUrl}/services/${serv.slug}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}/`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
