import type { Lang } from './index';

/**
 * Vsaka notranja povezava gre skozi href() / pageHref(): poti v obeh jezikih
 * so zapisane samo tu. Povezava, sestavljena na roko v komponenti, je prva,
 * ki ob preimenovanju strani tiho postane mrtva.
 *
 * Sidra (#o-meni, #kontakt) so v obeh jezikih ista: so id-ji v skupnih
 * komponentah. Z '/' spredaj, da delujejo tudi s podstrani.
 */
type Key = 'home' | 'work' | 'websites' | 'about' | 'contact' | 'privacy';

const PATHS: Record<Lang, Record<Key, string>> = {
  sl: {
    home: '/',
    work: '/delo',
    websites: '/spletne-strani',
    about: '/#o-meni',
    contact: '/#kontakt',
    privacy: '/zasebnost',
  },
  en: {
    home: '/en',
    work: '/en/work',
    websites: '/en/websites',
    about: '/en#o-meni',
    contact: '/en#kontakt',
    privacy: '/en/privacy',
  },
};

export function href(key: Key, lang: Lang = 'sl'): string {
  return PATHS[lang][key];
}

// Študije primerov: /projekti/<id> in /en/projects/<id> (id = ime datoteke v
// src/content/cases/). /projekti in /en/projects brez imena preusmerita na
// seznam dela (vercel.json).
const CASE_BASE: Record<Lang, string> = { sl: '/projekti/', en: '/en/projects/' };

export function caseHref(id: string, lang: Lang = 'sl'): string {
  return CASE_BASE[lang] + id;
}

/** Stran, ki obstaja v obeh jezikih: iz nje nastanejo hreflang, preklop jezika in sitemap. */
export type Page = { key: 'home' | 'work' | 'websites' | 'privacy' } | { key: 'case'; id: string };

export function pageHref(page: Page, lang: Lang): string {
  return page.key === 'case' ? caseHref(page.id, lang) : href(page.key, lang);
}
