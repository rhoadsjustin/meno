/**
 * A translation catalog has the English catalog's keys, with any string as
 * the value. Every non-English locale file is checked against it with
 * `satisfies Catalog<typeof en>`, so a missing or stray key is a type error
 * rather than a blank label at runtime.
 *
 * Counted strings are the exception, because languages differ in how many
 * plural forms they have: where English has `x_one` / `x_other`, a catalog
 * may leave out `x_one` (Japanese has no singular) and may add `x_zero`,
 * `x_two`, `x_few`, `x_many` (Russian, Arabic). Which forms a language must
 * carry is decided by its plural rule and enforced in
 * `__tests__/catalogs.test.ts`, which types cannot do.
 */
type ExtraForm = 'zero' | 'two' | 'few' | 'many';

type Value<V> = V extends string ? string : Catalog<V>;

export type Catalog<T> = {
  // Everything except the plural forms: required.
  [K in keyof T as K extends `${string}_one` | `${string}_other` ? never : K]: Value<T[K]>;
} & {
  // English's own forms: any may be absent.
  [K in keyof T as K extends `${string}_one` | `${string}_other` ? K : never]?: string;
} & {
  // The forms English lacks.
  [K in keyof T as K extends `${infer Base}_other` ? `${Base}_${ExtraForm}` : never]?: string;
};
