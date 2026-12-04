import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'work'>;

/** Opis slike v jeziku strani; če prevoda še ni, slovenski (nikoli prazen). */
export const altOf = (w: Work, lang: string): string =>
  (lang === 'en' ? w.data.alt.en : undefined) ?? w.data.alt.sl;

/** Besedilo v jeziku strani; če prevoda še ni, slovensko (nikoli prazno).
 *  `lang` je string, ker angleščina (4. faza) še ni v tipu Lang. */
export const pickLang = <T>(v: { sl: T; en?: T }, lang: string): T => (lang === 'en' ? v.en : undefined) ?? v.sl;

/** Vsa dela po `order`, nato po imenu datoteke (stabilen vrstni red). */
export async function getWork(): Promise<Work[]> {
  const all = await getCollection('work');
  return all.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** Pahljača na vrhu: natanko tri dela z `hero: left | center | right`. */
export async function getHeroTrio(): Promise<{ left: Work; center: Work; right: Work }> {
  const all = await getWork();
  const pick = (pos: 'left' | 'center' | 'right'): Work => {
    const found = all.find((w) => w.data.hero === pos);
    if (!found) throw new Error(`Manjka delo z »hero: ${pos}« v src/content/work/.`);
    return found;
  };
  return { left: pick('left'), center: pick('center'), right: pick('right') };
}

/** Mreža »Izbrano delo«: vsa dela z `featured: true`, tudi plakati iz pahljače
 *  (Miha, 4. 12. 2026: Cuber in Kosi naj bosta tudi v mreži). */
/** Izbrano delo za domačo stran: izmenično naročilo, koncept, naročilo …
 *  (Miha, 4. 12. 2026). Znotraj vsake vrste velja `order`; kar ostane, ko ene
 *  vrste zmanjka, gre na konec. Pet naročil + štirje koncepti = N K N K N K N K N. */
export async function getFeatured(): Promise<Work[]> {
  const featured = (await getWork()).filter((w) => w.data.featured);
  const client = featured.filter((w) => w.data.kind === 'client');
  const concept = featured.filter((w) => w.data.kind !== 'client');
  const out: Work[] = [];
  for (let i = 0; i < Math.max(client.length, concept.length); i++) {
    if (client[i]) out.push(client[i]);
    if (concept[i]) out.push(concept[i]);
  }
  return out;
}

export type Case = CollectionEntry<'cases'>;

/** Študije primerov po `order`. */
export async function getCases(): Promise<Case[]> {
  const all = await getCollection('cases');
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Dela, na katera se sklicuje študija (naslovnica ali seznam), kot polni vnosi. */
export async function resolveWork(ids: { id: string }[]): Promise<Work[]> {
  const all = await getCollection('work');
  return ids.map(({ id }) => {
    const w = all.find((x) => x.id === id);
    if (!w) throw new Error(`Študija se sklicuje na neobstoječe delo »${id}«.`);
    return w;
  });
}
