import { site } from './site';

export interface SeoInput {
  title: string;
  description?: string;
  noindex?: boolean;
  ogImage?: string;
}

export interface SeoResult {
  title: string;
  fullTitle: string;
  description: string;
  canonical: string;
  ogImage: string;
  noindex: boolean;
}

export function absoluteUrl(pathname: string): string {
  const base = site.url.replace(/\/$/, '');
  if (!pathname || pathname === '/') return `${base}/`;
  return `${base}${pathname.startsWith('/') ? pathname : `/${pathname}`}`;
}

export function buildSeo(input: SeoInput, pathname: string): SeoResult {
  const description = input.description ?? site.description;
  const fullTitle = pathname === '/' ? input.title : `${input.title}｜${site.name}`;

  return {
    title: input.title,
    fullTitle,
    description,
    canonical: absoluteUrl(pathname),
    ogImage: input.ogImage ?? '/og/og-default.png',
    noindex: input.noindex ?? false,
  };
}
