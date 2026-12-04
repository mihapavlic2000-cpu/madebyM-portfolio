import { fill } from './fill';

/**
 * Število z besedo v pravi obliki. Slovenščina ima dvojino: 1 grafika,
 * 2 grafiki, 3–4 grafike, 5+ grafik (in 101 grafika, 102 grafiki …).
 * Angleščina potrebuje samo prvo in zadnjo obliko.
 *
 * forms = [ednina, dvojina, 3–4, 5+]; vsaka oblika vsebuje {n}.
 */
export function plural(n: number, forms: readonly string[]): string {
  const m = n % 100;
  const i = forms.length < 4 ? (n === 1 ? 0 : forms.length - 1) : m === 1 ? 0 : m === 2 ? 1 : m === 3 || m === 4 ? 2 : 3;
  return fill(forms[i], { n });
}
