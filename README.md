# hooks.socialbu.com

Free public hook library for SocialBu: 200+ proven opening lines for social posts.

## Stack
- Nuxt (static generation)
- TailwindCSS
- SEO: `@nuxtjs/sitemap`, `@nuxtjs/robots`

## Local dev
```bash
npm install
npm run dev
```

## Generate static site
```bash
npm run generate
```
Output: `.output/public`

## Hook dataset
Hooks live in `src/data/hooks.json`.

To rebuild the dataset from the internal SocialBu hook library (optional):
```bash
node scripts/build-hooks.mjs
```

## SEO notes
- Indexable category pages under `/p/...`
- Canonical tags set per page
- Sitemap auto-generated at `/sitemap.xml`
- Robots at `/robots.txt`

## Deploy
Recommended: Cloudflare Pages / Vercel / Netlify.

- Build command: `npm run generate`
- Output directory: `.output/public`
- Set env (optional): `NUXT_PUBLIC_SITE_URL=https://hooks.socialbu.com`

## Brand assets
Logos + OG image pulled from `https://socialbu.com/...` to ensure consistent branding.
