# CDL Career Desk

An English-language editorial website for U.S. trucking recruiters and small carriers. Twelve original guides cover driver checks, records, interviews and onboarding. Reference-inspired charcoal/orange design, self-hosted typography and local licensed photography.

## Development

Node.js 22.23.4 or newer is required.

```sh
npm ci
npm run dev
```

```sh
npm run check
npm run build
node scripts/verify.mjs
```

## Deployment on Vercel

Import this repository as an Astro project. Build command: `npm run build`. Output directory: `dist`. Root directory: repository root. Node.js: 22.x. `SITE_URL` defaults to `https://cdlcareerdesk.com`; set it explicitly for a different production domain.

Connect `cdlcareerdesk.com` to Production. Redirect `www.cdlcareerdesk.com` to the non-www domain so the production address matches canonical URLs and the sitemap. Source changes pushed to main trigger Vercel builds.

## Editorial material

Guides are in `src/content/guides/`. Their source lists and takeaways are validated by the Astro collection schema. The publication is transparent about AI assistance and referral links to CDLscan. Photo sources and licenses are in `src/lib/photos.ts` and on `/photo-credits/`. Font licenses are in `public/fonts/`.

`docs/records-fact-check.md` and `docs/workflow-fact-check.md` record legal distinctions and editorial checks. `docs/reference-review.html` describes the reference site's article pattern. `docs/keyword-map.csv` contains proposed query targets, pending paid keyword research. No keyword volumes have been purchased or asserted.

Search Console and Bing verification for this domain are not configured yet. Obtain tokens from the correct property rather than reusing another site's setup. No analytics or paid API credentials are included.
