import { test, expect } from '../fixtures/test-fixtures';
import { HelloPrintPage } from '../pages/HelloPrintPage';
import { locales } from '../data/locales.data';
import { getProductConfig } from '../data/product.data';

for (const locale of locales) {
  const config = getProductConfig(locale.code);

  test.describe(`Cart Functionality - ${locale.name}`, () => {
    let productPage: HelloPrintPage;

    test.beforeEach(async ({ page }) => {
      productPage = new HelloPrintPage(page, locale);
      await productPage.navigate(locale.productPath);
    });

    test('should display cart with correct item after add to cart', async () => {
      // Act
      await productPage.configureProduct(config);
      await productPage.addToCart();
      await productPage.proceedToCheckout();
      
      // Assert
      await productPage.verifyCartPage();
    });

    test('should show product details in cart', async () => {
      // Act
      await productPage.configureProduct(config);
      await productPage.addToCart();
      await productPage.proceedToCheckout();
      
      // Assert
      await productPage.verifyTotalPriceVisible();
      await productPage.verifyDeliverySection();
    });

    test('should update cart when adding multiple products', async ({ page }) => {
      // Act - Add first product
      await productPage.configureProduct(config);
      await productPage.addToCart();
      
      // Navigate back and add another
      await productPage.navigate(locale.productPath);
      await productPage.configureProduct({ ...config, quantity: '250' });
      await productPage.addToCart();
      await productPage.proceedToCheckout();
      
      // Assert
      await productPage.verifyCartPage();
      const cartItems = await page.locator('.cart-item, [data-testid="cart-item"], .product-row').count();
      expect(cartItems).toBeGreaterThanOrEqual(1);
    });

    test('should maintain cart contents after page refresh', async ({ page }) => {
      // Act
      await productPage.configureProduct(config);
      await productPage.addToCart();
      await productPage.proceedToCheckout();
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      // Assert
      await productPage.verifyCartPage();
    });
  });
}
