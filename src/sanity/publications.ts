import { cache } from 'react';
import type { PortableTextBlock } from 'next-sanity';
import { client } from './lib/client';

export const CATEGORIES = ['Article', 'Policy Brief', 'Report', 'Newsletter'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Cover {
  url: string;
  alt?: string;
  /** Point of the picture to keep in view when it is cropped, from 0 to 1 */
  focus?: { x: number; y: number };
}

export interface Publication {
  _id: string;
  title: string;
  slug: string;
  category: Category;
  author?: string;
  publishedAt: string;
  excerpt?: string;
  tags?: string[];
  cover?: Cover | null;
}

export interface PublicationWithContent extends Publication {
  content?: PortableTextBlock[];
}

const FIELDS = `
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  excerpt,
  tags,
  "cover": select(defined(cover.asset) => {
    "url": cover.asset->url,
    "alt": cover.alt,
    "focus": cover.hotspot{x, y}
  })`;

export const getPublications = () =>
  client.fetch<Publication[]>(
    `*[_type == "publication" && defined(slug.current)] | order(publishedAt desc) {${FIELDS}}`,
  );

/** Just what the sitemap needs. */
export const getPublicationDates = () =>
  client.fetch<{ slug: string; updatedAt: string }[]>(
    `*[_type == "publication" && defined(slug.current)] | order(publishedAt desc) {"slug": slug.current, "updatedAt": _updatedAt}`,
  );

/** Cached per request, so the page and its metadata share one fetch. */
export const getPublication = cache((slug: string) =>
  client.fetch<PublicationWithContent | null>(
    `*[_type == "publication" && slug.current == $slug][0] {${FIELDS}, content}`,
    { slug },
  ),
);

/** Sanity's image service crops, resizes and picks the best format. */
export function coverUrl(cover: Cover, width: number, height: number): string {
  const params = new URLSearchParams({ w: String(width), h: String(height), fit: 'crop', auto: 'format' });
  if (cover.focus) {
    params.set('crop', 'focalpoint');
    params.set('fp-x', String(cover.focus.x));
    params.set('fp-y', String(cover.focus.y));
  }
  return `${cover.url}?${params}`;
}
