import { MetadataRoute } from 'next';
import { products, categories } from '@/lib/mock-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://qxyra.com';

  const staticRoutes = [
    '',
    '/tees',
    '/store',
    '/about',
    '/contact',
    '/search',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : route === '/tees' ? 0.95 : 0.85,
  }));

  const productRoutes = products
    .filter((p) => p.isActive)
    .map((product) => ({
      url: `${baseUrl}/store/${product.slug}`,
      lastModified: new Date(product.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    }));

  const categoryRoutes = categories.map((category) => ({
    url: `${baseUrl}/tees?fit=${category.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes, ...categoryRoutes];
}
