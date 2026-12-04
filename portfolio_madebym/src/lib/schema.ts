import { dict, type Lang } from '../i18n';
import { href } from '../i18n/routes';
import { PRICES } from './prices';
import { SITE } from './site';

/**
 * Strukturirani podatki (schema.org, JSON-LD). Samo dejstva, ki so že na
 * strani: ime, oblikovalec, kraj, e-pošta, telefon, profili, cena.
 *
 * NAMERNO MANJKA ulica s hišno številko (PostalAddress.streetAddress): Miha je
 * ni podal in si je ni dovoljeno izmisliti. Google zato studia ne bo prikazal
 * kot lokalnega podjetja z zemljevidom; ko Miha poda naslov (ZEPT-vrzel v
 * Footer.astro), se doda tu in v nogi hkrati.
 */
const ORIGIN = 'https://www.madebymstudio.com';
const abs = (path: string) => new URL(path, ORIGIN).href;

// En @id za studio v vseh jezikih in na vseh straneh: iskalnik ve, da je isti.
const STUDIO_ID = `${ORIGIN}/#studio`;
const PERSON_ID = `${ORIGIN}/#miha`;

function person(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Miha Pavlic',
    jobTitle: dict[lang].schema.jobTitle,
  };
}

/** Studio: domača stran in stran o spletnih straneh (oba jezika). */
export function studio(lang: Lang) {
  const t = dict[lang];
  return {
    '@type': 'ProfessionalService',
    '@id': STUDIO_ID,
    name: 'madebyM',
    url: abs(href('home', lang)),
    description: t.meta.home.description,
    image: abs('/og/home.jpg'),
    logo: abs('/apple-touch-icon.png'),
    email: SITE.email,
    telephone: SITE.phoneIntl,
    address: { '@type': 'PostalAddress', addressLocality: 'Novo mesto', addressCountry: 'SI' },
    founder: person(lang),
    sameAs: [SITE.instagram, SITE.tiktok],
  };
}

/** Storitev izdelave spletnih strani z dejansko ceno (src/lib/prices.ts). */
export function websiteService(lang: Lang) {
  const t = dict[lang];
  const label = t.services.websites.prices[0]?.label;
  return {
    '@type': 'Service',
    name: t.schema.websiteService,
    serviceType: t.schema.websiteService,
    url: abs(href('websites', lang)),
    description: t.meta.websites.description,
    provider: { '@id': STUDIO_ID },
    areaServed: { '@type': 'City', name: 'Novo mesto' },
    offers: {
      '@type': 'Offer',
      name: label,
      price: String(PRICES.website),
      priceCurrency: 'EUR',
    },
  };
}

/** Študija primera. `client` samo pri pravem naročilu (ZVPot: koncept ni naročilo).
 *  Slika je og:image študije (absolutni naslov brez zgoščene vrednosti). */
export function caseStudy(
  lang: Lang,
  c: { title: string; description: string; url: string; image: string; client?: string; year: number | null },
) {
  const t = dict[lang];
  return {
    '@type': 'CreativeWork',
    name: c.title,
    description: c.description,
    url: abs(c.url),
    image: abs(c.image),
    inLanguage: t.htmlLang,
    genre: t.schema.caseGenre,
    creator: person(lang),
    publisher: { '@id': STUDIO_ID },
    // Naročniki so športniki, ki so na plakatih: delo je »o« njih.
    ...(c.client ? { about: { '@type': 'Person', name: c.client } } : {}),
    ...(c.year ? { dateCreated: String(c.year) } : {}),
  };
}

/** Ovije vozlišča v en dokument; Base.astro ga vgradi kot application/ld+json. */
export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
