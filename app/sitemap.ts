import type { MetadataRoute } from 'next';
import {
  BLOG_POSTS,
  INDUSTRY_SLUGS,
  LOCATION_SLUGS,
  PUBLIC_CONFIG,
  SERVICE_SLUGS,
} from '@/lib/data';

function formatBlogDate(dateStr: string): Date {
  const parsed = new Date(dateStr);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed;
  }
  return new Date('2026-08-01T00:00:00.000Z');
}

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultDate = new Date('2026-08-01T00:00:00.000Z');
  const base = PUBLIC_CONFIG.baseUrl;

  const staticPaths = [
    '/',
    '/services',
    '/industries',
    '/locations',
    '/portfolio',
    '/process',
    '/pricing',
    '/about',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms',
  ];

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path}`,
    lastModified: defaultDate,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1.0 : 0.8,
  }));

  for (const slug of SERVICE_SLUGS) {
    entries.push({
      url: `${base}/services/${slug}`,
      lastModified: defaultDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  for (const slug of INDUSTRY_SLUGS) {
    entries.push({
      url: `${base}/industries/${slug}`,
      lastModified: defaultDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  for (const slug of LOCATION_SLUGS) {
    entries.push({
      url: `${base}/locations/${slug}`,
      lastModified: defaultDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  for (const post of BLOG_POSTS) {
    entries.push({
      url: `${base}/blog/${post.slug}`,
      lastModified: formatBlogDate(post.date),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  return entries;
}
