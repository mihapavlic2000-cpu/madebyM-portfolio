import { sl } from './sl';
import { en } from './en';

export { fill } from '../lib/fill';

/**
 * Jeziki strani: slovenščina na /, angleščina na /en/ (4. faza, 4. 12. 2026).
 * en.ts ima tip Dict (= oblika sl.ts), zato manjkajoč angleški niz ustavi
 * `npm run check`, ne pa tiho izpiše »undefined« na strani.
 */
export const dict = { sl, en };
export type Lang = keyof typeof dict;
export type Dict = typeof sl;
export const LANGS = ['sl', 'en'] as const satisfies readonly Lang[];
