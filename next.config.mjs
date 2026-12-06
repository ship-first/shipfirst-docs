import { createMDX } from 'fumadocs-mdx/next';
import { fileURLToPath } from 'node:url';

const withMDX = createMDX();

/**
 * Static export: `pnpm build` writes the whole site to `out/` as plain files, which
 * Cloudflare serves as is. No server runs, so no rewrites, middleware or server-only routes.
 * Every route handler must be prerenderable (`revalidate = false` / `generateStaticParams`).
 *
 * @type {import('next').NextConfig}
 */
const config = {
  output: 'export',
  reactStrictMode: true,
  // No server to resize images: serve them as plain files from out/
  images: { unoptimized: true },
  // This folder is its own project (own lockfile); don't let Next pick a parent folder as root
  turbopack: { root: fileURLToPath(new URL('.', import.meta.url)) },
};

export default withMDX(config);
