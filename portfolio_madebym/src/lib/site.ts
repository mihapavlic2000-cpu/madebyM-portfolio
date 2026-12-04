/**
 * Podatki, ki jih stran uporablja na več mestih (noga, obrazec, zasebnost).
 * Ena vrednost na enem mestu: e-pošta, ki je v nogi drugačna kot v pravilniku
 * o zasebnosti, je napaka, ki je v konzoli ne vidi nihče.
 *
 * Nič izmišljenega: vsaka vrednost je tista, ki jo je Miha navedel.
 */
export const SITE = {
  email: 'madebymp.studio@gmail.com',
  // Miha, 4. 12. 2026: »številka je 070607468«. Prikaz v slovenski obliki,
  // povezava v mednarodni (deluje tudi s tujih telefonov).
  phone: '070 607 468',
  // Angleška stran: obiskovalec je lahko v tujini, zato s klicno kodo.
  phoneIntl: '+386 70 607 468',
  phoneHref: 'tel:+38670607468',
  instagram: 'https://www.instagram.com/made.bymp/',
  // Neposredno sporočilo (DM): odpre pogovor, ne profila.
  instagramDm: 'https://ig.me/m/made.bymp',
  tiktok: 'https://www.tiktok.com/@madebym70',
  // Formspree: pošlje obrazec na e-pošto zgoraj. Naslov je javen po zasnovi
  // (stoji v oznaki obrazca); pravi gate je filter neželene pošte v Formspree.
  formspree: 'https://formspree.io/f/xpqgnljz',
} as const;

/** Telefonska številka v obliki jezika strani (povezava je v obeh ista). */
export const phoneFor = (lang: string): string => (lang === 'en' ? SITE.phoneIntl : SITE.phone);
