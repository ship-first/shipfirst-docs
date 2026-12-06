# SellFirst docs

The public documentation for SellFirst, at **https://docs.shipfirst.top**. Built with
[Fumadocs](https://fumadocs.dev) on Next.js as a **static export**: `pnpm build` writes the
whole site to `out/` as plain files, and Cloudflare serves them. Nothing runs on a server.

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static site in out/
pnpm types:check
pnpm lint
```

## Writing pages

Pages are MDX files in `content/docs/`. The sidebar order is set in each folder's `meta.json`.

| Page | File | Copied from (app repo) |
| --- | --- | --- |
| Introduction | `content/docs/index.mdx` | |
| Getting started | `content/docs/getting-started.mdx` | |
| Payments overview | `content/docs/payments/index.mdx` | |
| Stripe | `content/docs/payments/stripe.mdx` | `setup/Stripe.md` |
| Dodo Payments | `content/docs/payments/dodo-payments.mdx` | `setup/DodoPayments.md` |
| Email | `content/docs/email.mdx` | `setup/Email.md` |
| Analytics | `content/docs/analytics.mdx` | `setup/PostHogAnalytics.md` |
| Blog | `content/docs/blog.mdx` | `setup/Sanity.md` |

The app repo's `setup/*.md` guides are the source for these pages. When a guide changes,
update its page here by hand (the two are not synced automatically).

MDX tips:

- Quote `description` in the frontmatter if it contains a colon.
- In prose, escape `{`, `}` and a `<` before a letter (`\{`, `\}`, `\<`). Inside `inline code`
  and code blocks no escaping is needed.
- Link to other pages with absolute docs paths, such as `/docs/payments/stripe#step-6-add-the-webhook-endpoint`.
- Components available without imports: `<Callout>`, `<Cards>` / `<Card>`.

## Static export rules

`next.config.mjs` sets `output: 'export'`, so:

- No middleware (`proxy.ts`), no `rewrites()`, no server-only route handlers. Every route handler
  must prerender (`revalidate = false`, and `generateStaticParams` for dynamic segments).
- Search is static: `app/api/search/route.ts` exports `staticGET`, and the search dialog uses
  `type: 'static'` (`app/layout.tsx`). The browser downloads the index once and searches locally.
- Markdown for AI tools is prebuilt: `/llms.txt` (index), `/llms-full.txt` (everything) and
  `/llms.mdx/docs/<page>.md` (one page). The **Copy Markdown** and **Open in** buttons link to
  the `/llms.mdx/...` files.
- OG images are prebuilt per page under `/og/docs/<page>/image.png`.

## Deploy to Cloudflare

Cloudflare Pages, connected to this GitHub repo:

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** →
   pick this repo.
2. Build settings: framework preset **None**, build command `pnpm build`, build output
   directory `out`. If the build uses an old Node version, add the environment variable
   `NODE_VERSION` = `22`.
3. Deploy. Every push to `main` deploys again; other branches get preview URLs.
4. **Custom domains** → **Set up a custom domain** → `docs.shipfirst.top`. With the
   `shipfirst.top` DNS on Cloudflare, the record is added for you, and HTTPS is automatic.

Cloudflare serves `/docs/stripe` from `docs/stripe.html` and shows `404.html` for unknown URLs.

Site settings (name, URL, GitHub repo) are in `src/lib/shared.ts`; branding colors and fonts in
`src/app/global.css` and `src/app/layout.tsx`.
