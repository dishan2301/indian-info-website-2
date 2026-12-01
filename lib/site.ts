import type { Metadata } from 'next';

export const SITE_NAME = 'Indian Infotech';
export const SITE_ENV = process.env.VERCEL_ENV === 'preview' ? 'beta' : process.env.NEXT_PUBLIC_SITE_ENV || 'production';
export const IS_BETA = SITE_ENV === 'beta';
const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://indianinfotech.org').replace(/\/$/, '');
// The public beta is an explicit exception. Vercel branch previews remain blocked.
export const PUBLIC_BETA_HOST = 'indian-info-website-2-beta.vercel.app';
export const IS_PUBLIC_BETA = process.env.VERCEL_ENV === 'production' && configuredSiteUrl === `https://${PUBLIC_BETA_HOST}`;
export const SITE_URL = IS_BETA && !process.env.NEXT_PUBLIC_SITE_URL && process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : configuredSiteUrl;
export const IS_INDEXABLE = SITE_ENV === 'production' || IS_PUBLIC_BETA;
export const DEFAULT_OG_IMAGE = '/og.png';

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_URL}/`).toString();
}

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  keywords,
  type = 'website',
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  keywords?: readonly string[];
  type?: 'website' | 'article';
  noIndex?: boolean;
}): Metadata {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const robots = noIndex || !IS_INDEXABLE
    ? { index: false, follow: !noIndex }
    : { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' as const, 'max-snippet': -1, 'max-video-preview': -1 } };
  const socialImages = image ? [{ url: image, alt: fullTitle }] : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: keywords ? [...new Set(keywords.map((keyword) => keyword.trim()).filter(Boolean))] : undefined,
    alternates: { canonical: path },
    robots,
    openGraph: { title: fullTitle, description, url: absoluteUrl(path), siteName: SITE_NAME, locale: 'en_IN', type, images: socialImages },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: fullTitle, description, images: image ? [image] : undefined },
  };
}
