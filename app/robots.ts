import type { MetadataRoute } from 'next';
import { PUBLIC_CONFIG } from '@/lib/data';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${PUBLIC_CONFIG.baseUrl}/sitemap.xml`,
  };
}
