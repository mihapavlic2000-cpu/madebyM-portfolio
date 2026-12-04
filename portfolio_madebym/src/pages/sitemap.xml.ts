import type { APIRoute } from 'astro';
import { LANGS } from '../i18n';
import { pageHref, type Page } from '../i18n/routes';
import { getCases } from '../lib/work';

/**
 * sitemap.xml: vsaka stran v obeh jezikih, z oznakami hreflang (iste kot v
 * <head>). Ročno, ne z @astrojs/sitemap: ta ne pozna parov /delo ↔ /en/work
 * in bi naštel tudi 404. Naslovi so taki, kot jih servira Vercel (cleanUrls,
 * brez .html in brez poševnice na koncu).
 *
 * Brez <lastmod>: datum gradnje ni datum spremembe vsebine, napačen lastmod
 * pa iskalnik nauči, da mu ne verjame.
 */
export const GET: APIRoute = async ({ site }) => {
  const abs = (p: string) => new URL(p, site).href;
  const pages: Page[] = [
    { key: 'home' },
    { key: 'work' },
    ...(await getCases()).map((c) => ({ key: 'case' as const, id: c.id })),
    { key: 'websites' },
    { key: 'privacy' },
  ];

  const links = (page: Page) =>
    [...LANGS.map((l) => [l, pageHref(page, l)]), ['x-default', pageHref(page, 'en')]]
      .map(([hl, p]) => `    <xhtml:link rel="alternate" hreflang="${hl}" href="${abs(p)}"/>`)
      .join('\n');

  const urls = pages.flatMap((page) =>
    LANGS.map((l) => `  <url>\n    <loc>${abs(pageHref(page, l))}</loc>\n${links(page)}\n  </url>`),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
