import { useEffect } from 'react';
import { BRAND_IDENTITY, SITE_URL } from '../data/seoConfig';

interface SeoHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  ogImage?: string;
  ogImageAlt?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Dynamic document head metadata & canonical manager unifying
 * WoodSide by Priyali and Woodside Habitat across SPA routes.
 */
export function SeoHead({
  title = BRAND_IDENTITY.homeTitle,
  description = BRAND_IDENTITY.homeDescription,
  keywords = 'WoodSide by Priyali, Woodside Habitat, Woodside, modular kitchens Gurugram, wooden furniture Sector 104 Dwarka Expressway, luxury home furnishings Gurgaon, factory-direct furniture outlet Gurugram',
  canonicalPath = '/',
  ogImage = `${SITE_URL}/media/luxury-modular-kitchen.jpg`,
  ogImageAlt = 'WoodSide by Priyali (Woodside Habitat) — Modular Kitchens & Wooden Furniture Showroom Sector 104 Gurugram',
}: SeoHeadProps) {
  useEffect(() => {
    const cleanPath = canonicalPath === '/' ? '/' : canonicalPath.replace(/\/+$/, '');
    const canonicalUrl = `${SITE_URL}${cleanPath}`;
    const absoluteImg = ogImage.startsWith('http')
      ? ogImage
      : `${SITE_URL}/${ogImage.replace(/^\.?\//, '')}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'keywords', keywords);
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', BRAND_IDENTITY.siteName);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteImg);
    upsertMeta('property', 'og:image:alt', ogImageAlt);
    upsertMeta('property', 'og:locale', 'en_IN');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', absoluteImg);
  }, [title, description, keywords, canonicalPath, ogImage, ogImageAlt]);

  return null;
}
