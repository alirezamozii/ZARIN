import type { MetadataRoute } from 'next';

const SITE_URL = process.env.APP_URL || 'https://zarmidas.ir';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' as const },
    { path: '/features', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/pricing', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/demo', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/guide', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/guide/gold-invoice-calculation', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/guide/gold-credit-installments', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/guide/scale-label-printer-setup', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/guide/moadian-security-permissions', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/faq', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.75, changeFrequency: 'monthly' as const },
    { path: '/auth', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/privacy', priority: 0.5, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.5, changeFrequency: 'yearly' as const },
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
