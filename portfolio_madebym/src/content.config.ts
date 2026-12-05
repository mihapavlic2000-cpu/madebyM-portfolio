import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Dela: ena datoteka v src/content/work/ = en plakat.
 * Slika je WebP "master" iz src/assets/work/ (glej scripts/prepare-masters.mjs).
 *
 * `kind` je PRAVNA izjava, ne okras: prikazano delo je ali naročilo stranke ali
 * moj lasten koncept. Predstaviti lasten koncept kot naročilo je zavajajoča
 * poslovna praksa (ZVPot). Zato je privzetek `concept` — pozabljeno polje
 * delo skromno označi kot koncept, nikoli ga ne poviša v naročilo.
 *
 * Imena strank v `client` smejo biti samo prava naročila (PRODUCT.md).
 */
const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      // Prikazni naslov pod sliko; večinoma imena klubov, torej enak v vseh jezikih.
      title: z.string(),
      client: z.string().optional(),
      kind: z.enum(['client', 'concept']).default('concept'),
      tags: z.array(z.enum(['matchday', 'athlete', 'rebrand', 'web'])).default([]),
      image: image(),
      // Opis slike za bralnik zaslona. Napisan po OGLEDU slike, ne po imenu datoteke.
      alt: z.object({
        sl: z.string().min(30),
        en: z.string().min(30).optional(),
      }),
      // Na domači strani v mreži »Izbrano delo«. Tudi plakat iz pahljače, če
      // je označen: Miha je 4. 12. 2026 želel Cuberja in Kosija tudi v mreži.
      featured: z.boolean().default(false),
      order: z.number().default(1000),
      // Mesto v pahljači na vrhu domače strani.
      hero: z.enum(['left', 'center', 'right']).optional(),
      // Druga slika SAMO za pahljačo (npr. 4:5 različica pokončnega plakata),
      // ker so karte v pahljači vedno 4:5. Alt ostane isti: vsebina je ista.
      heroImage: image().optional(),
      // post = 4:5 (1080 × 1350), story = 9:16 (1080 × 1920). Pokončen plakat
      // se v okvirju 4:5 pokaže CEL (ob straneh sivi pas), nikoli obrezan:
      // obrezava bi odrezala napis in grba (Miha je sive pasove potrdil 3. 12. 2026).
      format: z.enum(['post', 'story']).default('post'),
      // Delo je del študije primera: ploščica v mreži dobi povezavo nanjo.
      case: reference('cases').optional(),
    }),
});

const localized = z.object({ sl: z.string(), en: z.string().optional() });
const alt = z.object({ sl: z.string().min(30), en: z.string().min(30).optional() });
const caseText = z.object({
  // Ena vrstica za kartico na /delo.
  summary: z.string(),
  lead: z.string(),
  // Opis za iskalnik (≤ 160 znakov), kadar je uvod daljši; sicer se uporabi uvod.
  description: z.string().max(160).optional(),
  // Dodatni razdelki (npr. Paleta, Pisave pri Man City). Neobvezni: razdelka
  // »Kaj je na plakatih« ni več (Miha, 5. 12. 2026); za IDEJO sledijo GRAFIKE.
  sections: z.array(z.object({ h: z.string(), p: z.array(z.string()) })).default([]),
});

/**
 * Študije primerov: ena datoteka v src/content/cases/ = ena stran /projekti/<id>.
 *
 * NIČ IZMIŠLJENEGA. Besedilo opisuje samo to, kar je na plakatih VIDNO.
 * Leto in ideja (`task`) sta `null`, dokler ju ne poda Miha; stran ju takrat
 * izriše kot očitno prazni polji.
 */
const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      client: z.string().optional(),
      kind: z.enum(['client', 'concept']).default('concept'),
      order: z.number(),
      // Kartica na /delo pokaže sliko tega dela.
      cover: reference('work'),
      // Dela iz mreže, ki sodijo v to študijo (opis slike pride iz vnosa dela).
      works: z.array(reference('work')).default([]),
      // Dodatne slike, ki niso samostojna dela (npr. barvna paleta sistema).
      gallery: z
        .array(z.object({ image: image(), alt, caption: localized }))
        .default([]),
      year: z.number().nullable().default(null),
      task: localized.nullable().default(null),
      text: z.object({ sl: caseText, en: caseText.optional() }),
    }),
});

export const collections = { work, cases };
