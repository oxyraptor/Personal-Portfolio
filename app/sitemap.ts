import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { routes } from '@/data/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  const baseUrl = new URL(siteUrl);
  return [
    { url: baseUrl.toString(), lastModified: new Date() },
    ...routes.map((route) => ({
      url: new URL(route.href, baseUrl).toString(),
      lastModified: new Date(),
    })),
    ...projects.map((project) => ({
      url: new URL(`/projects/${project.slug}`, baseUrl).toString(),
      lastModified: new Date(),
    })),
  ];
}
