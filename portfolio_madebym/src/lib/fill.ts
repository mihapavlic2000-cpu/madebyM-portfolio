/** Zapolni predlogo: fill('{i} od {n}', { i: 2, n: 9 }) → '2 od 9'.
 *  Namenoma v svoji datoteki: skripte v brskalniku jo uvozijo, ne da bi s sabo
 *  potegnile celoten slovar besedil. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}
