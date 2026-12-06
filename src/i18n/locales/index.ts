/**
 * Every UI language's catalog. Adding a language: its folder here, an entry
 * below, and an entry in locales/languages.json (docs/13 §4 has the full
 * list of places). `satisfies` in each language's index.ts is what makes a
 * missing key a type error.
 */
import en from './en';
import enAndroid from './en/android';
import es from './es';
import esAndroid from './es/android';

export const catalogs = {
  en: { strings: en, android: enAndroid },
  es: { strings: es, android: esAndroid },
} as const;
