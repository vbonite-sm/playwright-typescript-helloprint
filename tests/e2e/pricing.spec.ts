import { test, expect } from '../fixtures/test-fixtures';
import { HelloPrintPage } from '../pages/HelloPrintPage';
import { locales } from '../data/locales.data';
import { classicBusinessCardsPricing } from '../data/pricing.data';

for (const locale of locales) {
  test.describe(`Dynamic Price Calculation - ${locale.name}`, () => {
    let productPage: HelloPrintPage;

    test.beforeEach(async ({ page }) => {
      productPage = new HelloPrintPage(page, locale);
      await productPage.navigateToClassicBusinessCards();
    });

    test('should update price when quantity changes', async () => {
      // Test multiple quantities from pricing data
      const testQuantities = classicBusinessCardsPricing.quantities.filter(
        q => ['50', '500', '1.000', '10.000'].includes(q.quantity)
      );

      for (const { quantity, minPrice, maxPrice } of testQuantities) {
        await productPage.selectQuantity(quantity);
        await productPage.verifyPriceInRange({ minPrice, maxPrice });
      }
    });

    test('should add finishing addon price', async () => {
      // Arrange
      await productPage.selectQuantity('1.000');
      const basePrice = await productPage.extractTotalPrice();

      // Act
      await productPage.selectMattFinishing();

      // Assert
      const withAddon = await productPage.extractTotalPrice();
      const diff = withAddon - basePrice;
      const expectedAddon = classicBusinessCardsPricing.addonPrices.matteLamination;
      expect(diff).toBeGreaterThanOrEqual(expectedAddon - 2);
      expect(diff).toBeLessThanOrEqual(expectedAddon + 2);
    });

    test('should add rounded corners price', async () => {
      // Arrange
      await productPage.selectQuantity('500');
      const basePrice = await productPage.extractTotalPrice();

      // Act
      await productPage.selectRoundedCorners();

      // Assert
      expect(await productPage.extractTotalPrice()).toBeGreaterThan(basePrice);
    });

    test('should maintain price consistency with cart', async ({ page }) => {
      // Arrange
      await productPage.selectQuantity('500');
      const productPrice = await productPage.extractTotalPrice();

      // Act
      await productPage.addToCart();

      // Assert
      const cartText = await page.locator('text=/€[0-9]+[,.]?[0-9]*/').first().textContent();
      const cartPrice = parseFloat(cartText?.replace('€', '').replace(',', '.').trim() || '0');
      expect(Math.abs(cartPrice - productPrice)).toBeLessThanOrEqual(1);
    });

    test('should display prices in Euros', async () => {
      await productPage.verifyPriceDisplayedInEuros();
    });
  });
}
