import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { LocaleConfig } from '../data/locales.data';
import { getLocalizedStrings, buildMultiLocalePattern, urlPatterns } from '../data/product.data';

/** Page Object for HelloPrint product and cart pages */
export class HelloPrintPage extends BasePage {
  private readonly locale: LocaleConfig;
  private readonly strings: ReturnType<typeof getLocalizedStrings>;

  constructor(page: Page, locale: LocaleConfig) {
    super(page, locale.baseUrl);
    this.locale = locale;
    this.strings = getLocalizedStrings(locale.code);
  }

  // Locators - Product Page

  get productTitle(): Locator {
    return this.page.locator('h1, h2').filter({
      hasText: new RegExp(this.locale.expectedTexts.productTitle, 'i'),
    });
  }

  get orderButton(): Locator {
    return this.page.locator(`button:has-text("${this.strings.orderButton}")`);
  }

  get totalPrice(): Locator {
    return this.page.locator(`text=/${buildMultiLocalePattern('totalPrice').source}/`);
  }

  // Locators - Cart Page

  get cartTitle(): Locator {
    return this.page.locator('h1, h2').filter({
      hasText: buildMultiLocalePattern('cartTitle'),
    });
  }

  get cartProductName(): Locator {
    return this.page.locator('h2, h3').filter({
      hasText: new RegExp(this.locale.expectedTexts.productTitle, 'i'),
    });
  }

  get cartProductDetails(): Locator {
    return this.page.locator('[class*="product-details"], [class*="cart-item"]');
  }

  get cartQuantity(): Locator {
    return this.page.locator('text=/Quantity|Quantité/').locator('..').locator('text=/500/');
  }

  get cartPrice(): Locator {
    return this.page.locator('[class*="price"], text=/€[0-9]+[,.]?[0-9]*/');
  }

  get continueButton(): Locator {
    return this.page.locator(`button:has-text("${this.strings.continueButton}")`);
  }

  get deliveryInfo(): Locator {
    return this.page.locator(`text=/${buildMultiLocalePattern('delivery').source}|working days|jours/i`).first();
  }

  get productDetailsSection(): Locator {
    return this.page.locator(`text=/${buildMultiLocalePattern('productDetails').source}/i`);
  }

  get totalSection(): Locator {
    return this.page.locator('text=/Total|Sous-total/i').first();
  }

  // Locators - Checkout Page

  get loginForm(): Locator {
    return this.page.locator(`text=/${buildMultiLocalePattern('login').source}|Email/i`).first();
  }

  // Navigation

  async navigateToHome(): Promise<void> {
    await this.navigate(this.locale.paths.home);
  }

  async navigateToBusinessCards(): Promise<void> {
    await this.navigate(this.locale.businessCardsPath);
  }

  async navigateToProductPage(): Promise<void> {
    await this.navigate(this.locale.productPath);
  }

  async navigateToClassicBusinessCards(): Promise<void> {
    await this.navigate(this.locale.paths.classicBusinessCards);
  }

  async selectClassicBusinessCards(): Promise<void> {
    const classicCardsLink = this.page
      .locator(`a:has-text("${this.locale.expectedTexts.productTitle}")`)
      .first();
    await this.safeClick(classicCardsLink);
    await this.waitForPageLoad();
  }

  // Product Configuration

  /** Generic option selector - works with any option group */
  async selectOption(params: { group: string; value: string }): Promise<void> {
    const { group, value } = params;
    // Try direct button click first
    const button = this.page.locator(`button:has-text("${value}")`).first();
    if (await button.isVisible({ timeout: 2000 }).catch(() => false)) {
      await button.click();
      return;
    }
    // Fallback to finding option in group
    const groupEl = this.page.locator(`text=${group}`).locator('..').locator('..');
    const option = groupEl.locator(`button:has-text("${value}")`).first();
    if (await option.isVisible({ timeout: 2000 }).catch(() => false)) {
      await option.click();
    }
  }

  private async selectFromOptions(options: string[]): Promise<void> {
    for (const option of options) {
      const button = this.page.locator(`button:has-text("${option}")`).first();
      if (await button.isVisible()) {
        await button.click();
        return;
      }
    }
  }

  async selectSize(): Promise<void> {
    await this.selectFromOptions(this.strings.size);
  }

  async selectMaterialType(): Promise<void> {
    await this.selectFromOptions(this.strings.materialType);
  }

  async selectPaperType(): Promise<void> {
    await this.selectFromOptions(this.strings.paperType);
  }

  async selectPrinting(): Promise<void> {
    await this.selectFromOptions(this.strings.printing);
  }

  async selectCorners(): Promise<void> {
    await this.selectFromOptions(this.strings.corners);
  }

  async selectMattFinishing(): Promise<void> {
    await this.scrollBy(0, 400);
    const matteLocator = this.page.locator(
      `button:has-text("${this.strings.matteLamination}"), img[alt*="Matte lamination"], img[alt*="mat"]`
    ).first();
    await this.safeClick(matteLocator);
    await this.page.waitForTimeout(500);
  }

  async selectRoundedCorners(): Promise<void> {
    await this.scrollBy(0, 600);
    await this.selectOption({ group: 'Corners', value: this.strings.roundedCorners });
  }

  async selectQuantity(quantity: string = '500'): Promise<void> {
    const quantityButton = this.page.locator(`button:has-text("${quantity}")`).first();
    if (await quantityButton.isVisible()) {
      await quantityButton.click();
    }
  }

  async configureProduct(options: {
    quantity: string;
    size: string;
    materialType: string;
    paperType: string;
    printing: string;
    corners: string;
  }): Promise<void> {
    // Select all configured options
    await this.selectOption({ group: 'Size', value: options.size });
    await this.selectOption({ group: 'Material', value: options.materialType });
    await this.selectOption({ group: 'Paper', value: options.paperType });
    await this.selectOption({ group: 'Printing', value: options.printing });
    await this.selectOption({ group: 'Corners', value: options.corners });
    await this.scrollBy(0, 500);
    await this.selectQuantity(options.quantity);
    await this.page.waitForTimeout(1000);
  }

  /** Extract numeric price from price display */
  async extractTotalPrice(): Promise<number> {
    const priceElement = this.page.locator('text=/€[0-9]+[,.]?[0-9]*/').first();
    await expect(priceElement).toBeVisible({ timeout: 5000 });
    const priceText = await priceElement.textContent();
    const cleanPrice = priceText?.replace('€', '').replace(',', '.').trim() || '0';
    return parseFloat(cleanPrice);
  }

  // Cart Actions

  async addToCart(): Promise<void> {
    await this.scrollBy(0, 300);
    await this.safeClick(this.orderButton);
    await this.page.waitForURL(urlPatterns.cart);
  }

  async proceedToCheckout(): Promise<void> {
    await this.safeClick(this.continueButton);
    await this.page.waitForURL(urlPatterns.checkout);
  }

  // Verifications

  async verifyCartProductName(): Promise<void> {
    await expect(this.cartProductName).toBeVisible();
  }

  async verifyCartQuantity(quantity: string = '500'): Promise<void> {
    const quantityDisplay = this.page.locator(`text=/${quantity}/`).first();
    await expect(quantityDisplay).toBeVisible();
  }

  async verifyProductDetailsVisible(): Promise<void> {
    await expect(this.productDetailsSection).toBeVisible();
  }

  async verifyPriceDisplayed(): Promise<Locator> {
    const priceElement = this.page.locator('text=/€[0-9]+[,.]?[0-9]*/').first();
    await expect(priceElement).toBeVisible();
    return priceElement;
  }

  async verifyTotalSection(): Promise<void> {
    await expect(this.totalSection).toBeVisible();
  }

  async getNumericPrice(): Promise<number> {
    const priceElement = await this.verifyPriceDisplayed();
    const priceText = await priceElement.textContent();
    return parseFloat(priceText?.replace('€', '').replace(',', '.') || '0');
  }

  async verifyDeliveryInfo(): Promise<void> {
    await expect(this.deliveryInfo).toBeVisible();
  }

  async verifyCheckoutPage(): Promise<void> {
    await this.verifyUrlContains(urlPatterns.checkout);
    await expect(this.loginForm).toBeVisible();
  }

  async verifyCartPage(): Promise<void> {
    await expect(this.cartTitle).toBeVisible({ timeout: 10000 });
  }

  async verifyTotalPriceVisible(): Promise<void> {
    const priceElement = this.page.locator('text=/€[0-9]+[,.]?[0-9]*/').first();
    await expect(priceElement).toBeVisible({ timeout: 5000 });
  }

  async verifyDeliverySection(): Promise<void> {
    await expect(this.deliveryInfo).toBeVisible({ timeout: 5000 });
  }

  async verifyPriceInRange(params: { minPrice: number; maxPrice: number }): Promise<void> {
    const price = await this.extractTotalPrice();
    expect(price).toBeGreaterThanOrEqual(params.minPrice);
    expect(price).toBeLessThanOrEqual(params.maxPrice);
  }

  async verifyProductTitleVisible(): Promise<void> {
    await expect(this.productTitle).toBeVisible();
  }

  async verifySearchResultsVisible(): Promise<void> {
    await expect(this.page.locator(`text=/${this.strings.pages}/i`).first()).toBeVisible({ timeout: 5000 });
    await expect(this.page.locator(`text=/${this.strings.products}/i`).first()).toBeVisible({ timeout: 5000 });
  }

  async verifyCartHasProduct(): Promise<void> {
    await expect(this.page.locator(`text=/${this.locale.expectedTexts.productTitle}/i`)).toBeVisible();
  }

  async verifyCartShowsQuantity(quantity: string): Promise<void> {
    await expect(this.page.locator(`text=/${quantity}/`)).toBeVisible();
  }

  async verifyCheckoutPageLoaded(): Promise<void> {
    await expect(this.page.locator('text=/Login|Connexion|Se connecter|Email/i').first()).toBeVisible();
  }

  async verifyPriceDisplayedInEuros(): Promise<void> {
    const priceElements = this.page.locator('text=/€[0-9]+[,.]?[0-9]*/');
    expect(await priceElements.count()).toBeGreaterThan(0);
    expect(await priceElements.first().textContent()).toMatch(/€/);
  }

  async verifyProductConfigurationInCart(): Promise<void> {
    const patterns = [
      buildMultiLocalePattern('size'),
      buildMultiLocalePattern('materialType'),
      buildMultiLocalePattern('paperType'),
      buildMultiLocalePattern('printing'),
      buildMultiLocalePattern('corners'),
    ];

    for (const pattern of patterns) {
      const element = this.page.locator(`text=/${pattern.source}/i`).first();
      await expect(element).toBeVisible();
    }
  }
}
