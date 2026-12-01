import type { MetadataRoute } from 'next';
import { IS_INDEXABLE, SITE_URL } from '@/lib/site';

export default function robots(): MetadataRoute.Robots {
  if (!IS_INDEXABLE) return { rules: { userAgent: '*', disallow: '/' } };
  const disallow = ['/api/', '/admin/', '/dashboard/', '/search?*', '/compare?*'];
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow },
      { userAgent: 'GPTBot', allow: '/' }, { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Claude-Web', allow: '/' }, { userAgent: 'Google-Extended', allow: '/' }, { userAgent: 'Applebot', allow: '/' },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
