# madebyM — portfolio

Sports graphics and websites by Miha Pavlic, Novo mesto, Slovenia.
Live at [www.madebymstudio.com](https://www.madebymstudio.com/).

Static [Astro](https://astro.build/) site, deployed on Vercel. Slovenian at `/`,
English at `/en`. No framework on the client, no analytics, no cookies.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on port 5500 |
| `npm run build` | Builds `dist/`, then checks the CSP in `vercel.json` against every page |
| `npm run preview:prod` | Serves `dist/` on port 5502 with the headers, redirects and clean URLs of `vercel.json` |
| `npm run check` | Type check (`astro check`) |
| `npm run masters` | Poster sources → WebP masters in `src/assets/work/` (sources are not in the repository) |
| `npm run og` | Share images (1200 × 630) → `public/og/`, rendered with local Chrome |
| `npm run fonts` | Font subsets → `src/assets/fonts/` (needs Python with `fonttools` and `brotli`) |

The outputs of `masters`, `og` and `fonts` are committed, so the Vercel build
needs none of these tools.

## Structure

```
src/
  i18n/        sl.ts (source language), en.ts (same shape, type-checked), routes.ts (every internal path)
  content/     work/ (one file per poster), cases/ (one file per case study)
  views/       pages rendered once per language (Home, WorkIndex, CaseStudy, Websites, Privacy)
  pages/       thin routes: / , /delo, /projekti/*, /spletne-strani, /zasebnost, /en/…
  components/  header, footer, work grid with lightbox, contact form
  lib/         prices.ts (the only place prices live), site.ts (contact details), schema.ts (JSON-LD)
scripts/       check-csp, preview servers, masters, share images, font subsets
public/        favicons, robots.txt, og/
```

## Rules this code relies on

- **Commission or concept.** Every work entry has `kind: client | concept`, and
  the page labels it. A concept is never presented as client work.
- **Nothing invented.** No reviews, ratings, client counts or business data
  that Miha did not provide. An unknown value stays visibly empty.
- **One source per fact.** Prices in `src/lib/prices.ts`, contact details in
  `src/lib/site.ts`, paths in `src/i18n/routes.ts`.
- **Strict CSP.** No inline styles or event handlers. The one inline script is
  allowed by its SHA-256 hash; `npm run build` fails if the hash goes stale.
- **Push to `main` is a live deploy.**
