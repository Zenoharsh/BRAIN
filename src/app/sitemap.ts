import type { MetadataRoute } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { SITE_URL } from '@/lib/site';
import { getPublicationDates } from '@/sanity/publications';

export const revalidate = 3600; // new articles appear within an hour

const PAGES = [
  '',
  '/about',
  '/research',
  '/grassroots',
  '/bihar-mart',
  '/heritage-tours',
  '/privacy-policy',
  '/terms-of-service',
];

// The year book is a set of static files in public/yearbook-2026
const YEAR_BOOK = [
  '',
  '/january',
  '/february',
  '/march',
  '/april',
  '/may',
  '/june',
  '/july',
  '/august',
  '/september',
  '/october',
  '/november',
  '/december',
  '/map',
  '/numbers',
  '/people',
  '/towards-2027',
  '/sources',
].map((page) => `/yearbook-2026${page}`);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let articles: Awaited<ReturnType<typeof getPublicationDates>> = [];
  try {
    articles = await getPublicationDates();
  } catch (error) {
    // As on the Research page: never fail a deploy, but on the live site keep
    // the last good sitemap instead of dropping every article from it.
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
    console.error('Could not load publications for the sitemap during build:', error);
  }

  return [
    ...[...PAGES, ...YEAR_BOOK].map((path) => ({ url: `${SITE_URL}${path}` })),
    ...articles.map(({ slug, updatedAt }) => ({
      url: `${SITE_URL}/research/${encodeURIComponent(slug)}`,
      lastModified: updatedAt,
    })),
  ];
}
