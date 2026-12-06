import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'SellFirst';
// Where the docs site is hosted (Cloudflare), used for absolute URLs (OG images, metadata)
export const siteUrl = 'https://docs.shipfirst.top';
// The product's landing page
export const productUrl = 'https://shipfirst.top';

export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

// The GitHub repo of this docs site ("Edit on GitHub" and the nav GitHub link)
export const gitConfig = {
  user: 'ship-first',
  repo: 'shipfirst-docs',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
