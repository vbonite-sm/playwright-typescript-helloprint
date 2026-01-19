import { test } from '../fixtures/test-fixtures';
import { SearchPage } from '../pages/SearchPage';
import { locales } from '../data/locales.data';

// Locale-specific test data
const searchTestData = {
  'en-ie': { searchTerm: 'business', productTerm: 'business cards', urlPart: 'business' },
  'fr-fr': { searchTerm: 'cartes', productTerm: 'cartes de visite', urlPart: 'carte' },
};

for (const locale of locales) {
  const data = searchTestData[locale.code as keyof typeof searchTestData];

  test.describe(`Product Search - ${locale.name}`, () => {
    let searchPage: SearchPage;

    test.beforeEach(async ({ page }) => {
      searchPage = new SearchPage(page, locale);
      await searchPage.navigate('/');
    });

    test('should show autocomplete suggestions when typing', async () => {
      // Act
      await searchPage.searchFor(data.searchTerm);
      
      // Assert
      await searchPage.verifyAutocompleteHasResults();
    });

    test('should navigate to product page from search result', async () => {
      // Act
      await searchPage.searchFor(data.productTerm);
      await searchPage.clickSearchResult(0);
      
      // Assert
      await searchPage.verifyNavigatedToProductPage(data.urlPart);
    });

    test('should show no results for gibberish search', async () => {
      // Act
      await searchPage.searchFor('xyz123notaproduct789');
      
      // Assert
      await searchPage.verifyNoResults();
    });
  });
}
