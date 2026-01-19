export type { LocaleKey, LocalizedStrings, ProductConfigStrings } from './types';
export { en } from './en';
export { fr } from './fr';

import { LocaleKey, LocalizedStrings } from './types';
import { en } from './en';
import { fr } from './fr';

const i18n: Record<LocaleKey, LocalizedStrings> = { en, fr };

export function getLocalizedStrings(localeCode: string): LocalizedStrings {
  const key = localeCode.split('-')[0] as LocaleKey;
  return i18n[key] || i18n.en;
}

export function buildMultiLocalePattern(key: keyof LocalizedStrings): RegExp {
  const enValue = en[key];
  const frValue = fr[key];

  const enPattern = Array.isArray(enValue) ? enValue.join('|') : enValue;
  const frPattern = Array.isArray(frValue) ? frValue.join('|') : frValue;

  return new RegExp(`${enPattern}|${frPattern}`, 'i');
}
