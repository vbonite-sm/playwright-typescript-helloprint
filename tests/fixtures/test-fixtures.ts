import { test as base, Page } from '@playwright/test';
import { HelloPrintPage } from '../pages/HelloPrintPage';
import { LocaleConfig, locales, getDefaultLocale } from '../data/locales.data';

export interface HelloPrintFixtures {
  helloPrintPage: HelloPrintPage;
  localeConfig: LocaleConfig;
}

export const test = base.extend<HelloPrintFixtures>({
  localeConfig: async ({}, use) => {
    await use(getDefaultLocale());
  },

  helloPrintPage: async ({ page, localeConfig }, use) => {
    const helloPrintPage = new HelloPrintPage(page, localeConfig);
    await use(helloPrintPage);
  },
});

export const createLocaleTest = (locale: LocaleConfig) => {
  return base.extend<HelloPrintFixtures>({
    localeConfig: async ({}, use) => {
      await use(locale);
    },
    helloPrintPage: async ({ page, localeConfig }, use) => {
      const helloPrintPage = new HelloPrintPage(page, localeConfig);
      await use(helloPrintPage);
    },
  });
};

export { locales };

/**
 * Re-export expect for convenience
 */
export { expect } from '@playwright/test';
