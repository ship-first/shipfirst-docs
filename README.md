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

The site is for buyers. **Setup guides**: `index`, `getting-started`, `payments/` (overview,
`stripe`, `dodo-payments`), `email`, `analytics`, `blog`. Short, steps only: what you need, steps,
test it, go live (payments), problems. **Feature pages**: `waitlist`, `dashboard`, `seo`: what the
feature does, its options, test it, problems. **Modelence**: `modelence/` (overview, `authentication`,
`roles`, `type-safe-api`, `database`, `backend`, `config`, `hosting`), what the framework gives the
buyer compared with a plain React or Next.js boilerplate. No file-by-file internals.

Architecture docs for AI coding agents are not on this site: they ship in the app repo
(`AGENTS.md` and `agent-docs/`).

The app repo's `setup/*.md` files are the long reference versions. These pages are shorter and are
not synced automatically: when the app changes, update the matching page here by hand.

MDX tips:

- Quote `description` in the frontmatter if it contains a colon.
- In prose, escape `{`, `}` and a `<` before a letter (`\{`, `\}`, `\<`). Inside `inline code`
  and code blocks no escaping is needed.
- Sidebar group headings take a lucide icon: `"---[Rocket]Setup guides---"` in `meta.json`.
- Link to other pages with absolute docs paths, such as `/docs/payments/stripe#add-the-webhook`.
- Components available without imports: `<Callout>`, `<Cards>`/`<Card>`, `<Steps>`/`<Step>`,
  `<Accordions>`/`<Accordion>`, `<Tabs>`/`<Tab>`, `<Accent>`, `<Red>` (registered in `src/components/mdx.tsx`).
- Highlight words sparingly: `<mark>words</mark>` for a blue background, `<Accent>words</Accent>`
  for blue text, `<Red>words</Red>` for red text (`mark` is styled in `src/app/global.css`, the others in `src/components/mdx.tsx`).

## Static export rules

`next.config.mjs` sets `output: 'export'`, so:

- No middleware (`proxy.ts`), no `rewrites()`, no server-only route handlers. Every route handler
  must prerender (`revalidate = false`, and `generateStaticParams` for dynamic segments).
- Search is static: `app/api/search/route.ts` exports `staticGET`, and the search dialog uses
  `type: 'static'` (`app/layout.tsx`). The browser downloads the index once and searches locally.
- Markdown for AI tools is prebuilt: `/llms.txt` (index), `/llms-full.txt` (everything) and
  `/llms.mdx/docs/<page>.md` (one page). The **Copy Markdown** and **Open in** buttons link to
  the `/llms.mdx/...` files.
- Images are served as plain files (`images: { unoptimized: true }`): there is no server to resize
  them. Put them in `public/` and link from the site root, `![alt](/folder/file.png)`.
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
