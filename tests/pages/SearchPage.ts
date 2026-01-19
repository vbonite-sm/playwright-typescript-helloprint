import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { getLocalizedStrings } from '../data/product.data';
import { LocaleConfig } from '../data/locales.data';

export class SearchPage extends BasePage {
  private strings;
  private locale: LocaleConfig;

  constructor(page: Page, locale: LocaleConfig) {
    super(page, locale.baseUrl);
    this.locale = locale;
    const localeKey = locale.code.split('-')[0];
    this.strings = getLocalizedStrings(localeKey);
  }

  // Locators
  private get searchInput() {
    return this.page.getByPlaceholder(this.strings.searchPlaceholder);
  }

  private get searchDropdown() {
    return this.page.locator('.aa-Panel, .search-dropdown, [data-testid="search-dropdown"]');
  }

  private get autocompleteResults() {
    return this.page.locator('.aa-Item, .search-result-item');
  }

  private get pagesSection() {
    return this.page.locator(`text=${this.strings.pages}`);
  }

  private get productsSection() {
    return this.page.locator(`text=${this.strings.products}`);
  }

  private get noResultsMessage() {
    return this.page.locator(`text=${this.strings.noResults}`);
  }

  // Actions
  async searchFor(term: string): Promise<void> {
    await this.searchInput.click();
    await this.searchInput.fill(term);
    await this.page.waitForTimeout(500); // Wait for autocomplete
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
  }

  async clickSearchResult(index: number = 0): Promise<void> {
    const results = this.autocompleteResults;
    await results.nth(index).click();
  }

  async pressEnterOnSearch(): Promise<void> {
    await this.searchInput.press('Enter');
  }

  // Verifications
  async verifyAutocompleteDropdownVisible(): Promise<void> {
    await expect(this.searchDropdown).toBeVisible({ timeout: 10000 });
  }

  async verifyAutocompleteHasResults(): Promise<void> {
    const results = this.autocompleteResults;
    await expect(results.first()).toBeVisible({ timeout: 10000 });
    const count = await results.count();
    expect(count).toBeGreaterThan(0);
  }

  async verifySearchResultsContain(text: string): Promise<void> {
    const resultsText = await this.autocompleteResults.allTextContents();
    const hasMatch = resultsText.some(result => 
      result.toLowerCase().includes(text.toLowerCase())
    );
    expect(hasMatch).toBeTruthy();
  }

  async verifyPagesSectionVisible(): Promise<void> {
    await expect(this.pagesSection).toBeVisible();
  }

  async verifyProductsSectionVisible(): Promise<void> {
    await expect(this.productsSection).toBeVisible();
  }

  async verifyNoResults(): Promise<void> {
    await expect(this.noResultsMessage).toBeVisible();
  }

  async verifyNavigatedToProductPage(expectedUrlPart: string): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    expect(this.page.url()).toContain(expectedUrlPart);
  }

  async getAutocompleteResultsCount(): Promise<number> {
    return await this.autocompleteResults.count();
  }
}
