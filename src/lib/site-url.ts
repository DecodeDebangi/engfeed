// The public address of the site, for robots.txt and the sitemap. Set SITE_URL to override;
// on Vercel it falls back to the production domain, and locally to localhost.
export function siteUrl(): string {
  const url =
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    'http://localhost:3000';
  return url.replace(/\/$/, '');
}
