import { test, expect, locales } from '../fixtures/test-fixtures';
import { HelloPrintPage } from '../pages/HelloPrintPage';
import { defaultProductConfig, cartVerificationPatterns, urlPatterns, buildMultiLocalePattern } from '../data/product.data';

/**
 * HelloPrint Checkout Flow Tests
 * Tests the complete checkout flow for Classic Business Cards
 */

for (const locale of locales) {
  test.describe(`HelloPrint Checkout Flow - ${locale.name}`, () => {
    let helloPrintPage: HelloPrintPage;

    test.beforeEach(async ({ page }) => {
      helloPrintPage = new HelloPrintPage(page, locale);
    });

    test('should complete end-to-end checkout flow for Classic Business Cards', async ({ page }) => {
      // Arrange
      await test.step('Navigate to product page', async () => {
        await helloPrintPage.navigateToBusinessCards();
        await expect(page).toHaveURL(new RegExp(locale.businessCardsPath));
      });

      // Act
      await test.step('Select Classic Business Cards', async () => {
        await helloPrintPage.selectClassicBusinessCards();
      });

      await test.step('Configure product options', async () => {
        await helloPrintPage.configureProduct({
          quantity: defaultProductConfig.quantity,
          size: defaultProductConfig.size,
          materialType: defaultProductConfig.materialType,
          paperType: defaultProductConfig.paperType,
          printing: defaultProductConfig.printing,
          corners: defaultProductConfig.corners,
        });
      });

      await test.step('Add product to cart', async () => {
        await helloPrintPage.addToCart();
      });

      // Assert
      await test.step('Verify navigation to cart page', async () => {
        await expect(page).toHaveURL(urlPatterns.cart);
      });

      await test.step('Verify product name in cart', async () => {
        await helloPrintPage.verifyCartProductName();
      });

      await test.step('Verify quantity in cart', async () => {
        await helloPrintPage.verifyCartQuantity(defaultProductConfig.quantity);
      });

      await test.step('Verify product details are visible', async () => {
        await helloPrintPage.verifyProductDetailsVisible();
      });

      await test.step('Verify price is displayed correctly', async () => {
        const priceElement = await helloPrintPage.verifyPriceDisplayed();
        const priceText = await priceElement.textContent();
        expect(priceText).toMatch(cartVerificationPatterns.price);

        const numericPrice = await helloPrintPage.getNumericPrice();
        expect(numericPrice).toBeGreaterThan(0);
      });

      await test.step('Verify total section exists', async () => {
        await helloPrintPage.verifyTotalSection();
      });

      await test.step('Proceed to checkout', async () => {
        await helloPrintPage.proceedToCheckout();
      });

      await test.step('Verify checkout page loaded', async () => {
        await helloPrintPage.verifyCheckoutPage();
      });
    });

    test('should display correct product configuration in cart', async ({ page }) => {
      // Arrange
      await test.step('Navigate to business cards category', async () => {
        await helloPrintPage.navigateToBusinessCards();
      });

      await test.step('Select Classic Business Cards', async () => {
        await helloPrintPage.selectClassicBusinessCards();
      });

      // Act
      await test.step('Scroll and select quantity', async () => {
        await page.evaluate(() => window.scrollBy(0, 800));
        await helloPrintPage.selectQuantity(defaultProductConfig.quantity);
      });

      await test.step('Add to cart', async () => {
        await helloPrintPage.addToCart();
      });

      // Assert
      await test.step('Verify product configuration in cart', async () => {
        await expect(page.locator('text=/500/')).toBeVisible();
        await expect(page.locator(`text=/${buildMultiLocalePattern('size').source}/i`).first()).toBeVisible();
        await expect(page.locator(`text=/${buildMultiLocalePattern('materialType').source}/i`).first()).toBeVisible();
        await expect(page.locator(`text=/${buildMultiLocalePattern('paperType').source}/i`).first()).toBeVisible();
        await expect(page.locator(`text=/${buildMultiLocalePattern('printing').source}/i`).first()).toBeVisible();
        await expect(page.locator(`text=/${buildMultiLocalePattern('corners').source}/i`).first()).toBeVisible();
      });
    });

    test('should show delivery options and estimated dates', async ({ page }) => {
      // Arrange
      await test.step('Navigate to product', async () => {
        await helloPrintPage.navigateToBusinessCards();
        await helloPrintPage.selectClassicBusinessCards();
      });

      // Act
      await test.step('Configure quantity and add to cart', async () => {
        await page.evaluate(() => window.scrollBy(0, 800));
        await helloPrintPage.selectQuantity(defaultProductConfig.quantity);
        await page.evaluate(() => window.scrollBy(0, 300));
        await helloPrintPage.addToCart();
      });

      // Assert
      await test.step('Verify delivery information is displayed', async () => {
        await helloPrintPage.verifyDeliveryInfo();
      });
    });
  });
}

/**
 * Cross-locale consistency tests
 */
test.describe('Cross-locale checkout consistency', () => {
  test('should have consistent product options across locales', async ({ page }) => {
    const englishLocale = locales[0];
    const frenchLocale = locales[1];

    await test.step('Verify English locale products', async () => {
      const englishPage = new HelloPrintPage(page, englishLocale);
      await englishPage.navigateToBusinessCards();

      const enProductLink = page.locator('a:has-text("Classic Business Cards")').first();
      await expect(enProductLink).toBeVisible();
    });

    await test.step('Verify French locale products', async () => {
      const frenchPage = new HelloPrintPage(page, frenchLocale);
      await frenchPage.navigateToBusinessCards();

      const frProductLink = page.locator('a:has-text("Carte de visite classique")').first();
      await expect(frProductLink).toBeVisible();
    });
  });
});
