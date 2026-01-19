// Page Objects
export { BasePage } from './pages/BasePage';
export { HelloPrintPage } from './pages/HelloPrintPage';
export { SearchPage } from './pages/SearchPage';

// Test Data
export { locales, getLocaleByCode, getDefaultLocale } from './data/locales.data';
export type { LocaleConfig, LocaleExpectedTexts, LocalePaths } from './data/locales.data';
export {
  defaultProductConfig,
  getProductConfig,
  availableQuantities,
  cartVerificationPatterns,
  urlPatterns,
  getLocalizedStrings,
  buildMultiLocalePattern,
} from './data/product.data';
export type { ProductOptions, LocaleKey, LocalizedStrings, ProductConfigStrings } from './data/product.data';
export {
  classicBusinessCardsPricing,
  getPriceRangeForQuantity,
} from './data/pricing.data';
export type { QuantityPrice, AddonPrices, ProductPricing } from './data/pricing.data';

// Fixtures
export { test, expect, createLocaleTest } from './fixtures/test-fixtures';
export type { HelloPrintFixtures } from './fixtures/test-fixtures';
