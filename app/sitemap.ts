import type { MetadataRoute } from 'next';
import { routes } from '@/data/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://portfolio.local';

  return [
    { url: baseUrl, lastModified: new Date() },
    ...routes.map((route) => ({ url: `${baseUrl}${route.href}`, lastModified: new Date() })),
  ];
}
