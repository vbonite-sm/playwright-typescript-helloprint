// Re-export i18n from separate folder
export { getLocalizedStrings, buildMultiLocalePattern } from './i18n';
export type { LocaleKey, LocalizedStrings, ProductConfigStrings } from './i18n';

export interface ProductOptions {
  quantity: string;
  size: string;
  materialType: string;
  paperType: string;
  printing: string;
  corners: string;
}

import { getLocalizedStrings } from './i18n';

// Get product config from i18n for a specific locale
export const getProductConfig = (localeCode: string): ProductOptions => {
  const strings = getLocalizedStrings(localeCode);
  return strings.productConfig;
};

export const defaultProductConfig: ProductOptions = {
  quantity: '500',
  size: '85 × 55 mm',
  materialType: 'Matt',
  paperType: '400gsm silk',
  printing: 'Double sided',
  corners: 'Straight corners',
};

export const availableQuantities = ['100', '250', '500', '1000', '2500'] as const;

export const cartVerificationPatterns = {
  price: /€[0-9]+[,.]?[0-9]*/,
  quantity: /500/,
  size: /85.*55|Standard/i,
  material: /Matt|Mat/i,
  paper: /400.*gsm|400gsm|400.*g/i,
  printing: /Double.*sided|Recto.*verso/i,
  corners: /Straight|Droits/i,
};

export const urlPatterns = {
  cart: /basket|panier|cart/,
  checkout: /authentication|connexion|login|checkout/,
  product: /businesscards|carte-de-visite/,
};
