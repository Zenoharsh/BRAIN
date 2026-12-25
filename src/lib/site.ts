/**
 * Public address of the live site, without a trailing slash. Vercel supplies the
 * production domain at build time, so this follows a custom domain once one is
 * connected. Set NEXT_PUBLIC_SITE_URL to override it.
 */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'brain-iota-three.vercel.app';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? `https://${productionHost}`).replace(/\/+$/, '');
