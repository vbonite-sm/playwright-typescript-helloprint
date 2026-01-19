export type LocaleKey = 'en' | 'fr';

export interface ProductConfigStrings {
  quantity: string;
  size: string;
  materialType: string;
  paperType: string;
  printing: string;
  corners: string;
}

export interface LocalizedStrings {
  // Default product configuration values
  productConfig: ProductConfigStrings;

  // Product options
  size: string[];
  materialType: string[];
  paperType: string[];
  printing: string[];
  corners: string[];
  roundedCorners: string;
  straightCorners: string;
  matt: string;
  glossy: string;
  doubleSided: string;
  singleSided: string;
  finishing: string;
  noFinishing: string;

  // Buttons & actions
  orderButton: string;
  continueButton: string;

  // Cart & checkout
  cartTitle: string;
  totalPrice: string;
  delivery: string;
  productDetails: string;
  login: string;
  estimatedDelivery: string;
  workingDays: string;

  // Search
  searchPlaceholder: string;
  pages: string;
  products: string;
  noResults: string;

  // Add-ons
  matteLamination: string;
  glossLamination: string;
}
