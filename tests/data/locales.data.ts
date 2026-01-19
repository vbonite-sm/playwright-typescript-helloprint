export interface LocaleExpectedTexts {
  productTitle: string;
  addToCartButton: string;
  cartTitle: string;
  quantity: string;
  size: string;
  total: string;
  continue: string;
  delivery: string;
  productDetails: string;
}

export interface LocalePaths {
  home: string;
  businessCards: string;
  classicBusinessCards: string;
  cart: string;
}

export interface LocaleConfig {
  name: string;
  code: string;
  baseUrl: string;
  productPath: string;
  businessCardsPath: string;
  paths: LocalePaths;
  expectedTexts: LocaleExpectedTexts;
}

export const locales: LocaleConfig[] = [
  {
    name: 'English (Ireland)',
    code: 'en-ie',
    baseUrl: 'https://www.helloprint.com/en-ie',
    productPath: '/standardbusinesscards',
    businessCardsPath: '/businesscards-printing',
    paths: {
      home: '/',
      businessCards: '/businesscards-printing',
      classicBusinessCards: '/standardbusinesscards',
      cart: '/basket',
    },
    expectedTexts: {
      productTitle: 'Classic Business Cards',
      addToCartButton: 'Order with my own design',
      cartTitle: 'Your cart overview',
      quantity: 'Quantity',
      size: 'Size',
      total: 'Total',
      continue: 'Continue',
      delivery: 'Delivery',
      productDetails: 'Product details',
    },
  },
  {
    name: 'French (France)',
    code: 'fr-fr',
    baseUrl: 'https://www.helloprint.com/fr-fr',
    productPath: '/carte-de-visite-classique',
    businessCardsPath: '/impression-carte-de-visite',
    paths: {
      home: '/',
      businessCards: '/impression-carte-de-visite',
      classicBusinessCards: '/carte-de-visite-classique',
      cart: '/panier',
    },
    expectedTexts: {
      productTitle: 'Carte de visite classique',
      addToCartButton: 'Commander avec mon design',
      cartTitle: 'Aperçu de votre panier',
      quantity: 'Quantité',
      size: 'Format',
      total: 'Total',
      continue: 'Continuer',
      delivery: 'Livraison',
      productDetails: 'Détails du produit',
    },
  },
];

export const getLocaleByCode = (code: string): LocaleConfig | undefined => {
  return locales.find((locale) => locale.code === code);
};

export const getDefaultLocale = (): LocaleConfig => {
  return locales[0];
};
