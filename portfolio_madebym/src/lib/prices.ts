/**
 * Cene: EDINI vir številk. Slovenski in angleški slovar ju samo oblikujeta
 * (»500 €« proti »€500«), meta opisi, cenik, pogosta vprašanja in opomba pod
 * obrazcem pa berejo od tu. Sprememba cene je torej ena številka v eni datoteki.
 *
 * Nič izmišljenega: vsaka vrednost je tista, ki jo je navedel Miha.
 * null = cena še ni znana; stran izriše očitno prazno polje, nikoli verjetne.
 */
export const PRICES = {
  graphic: 20, // posamezna grafika (Miha, 3. 12. 2026)
  matchdayPack: 80, // Matchday paket, 5 grafik, »od 80 €« (Miha, 3. 12. 2026)
  website: 500, // osnovna spletna stran; »se lahko spreminja glede na potrebe stranke« (Miha, 4. 12. 2026)
} as const;

const FORMAT = {
  // sl-SI postavi nedeljiv presledek pred €, zato se »500 €« nikoli ne prelomi.
  sl: new Intl.NumberFormat('sl-SI', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }),
};

/** Znesek v evrih v obliki jezika strani: eur(500, 'sl') → '500 €', eur(500, 'en') → '€500'. */
export const eur = (n: number, lang: keyof typeof FORMAT): string => FORMAT[lang].format(n);
