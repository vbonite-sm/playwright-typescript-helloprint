import { LocalizedStrings } from './types';

export const en: LocalizedStrings = {
  // Default product configuration values
  productConfig: {
    quantity: '100',
    size: '85 × 55',
    materialType: 'Matt',
    paperType: '400 gsm',
    printing: 'Double-sided',
    corners: 'Straight',
  },

  // Product options
  size: ['Standard', '85 × 55', '85 x 55'],
  materialType: ['Matt', 'Glossy', 'Uncoated'],
  paperType: ['400 gsm', '400gsm', '400gsm silk'],
  printing: ['Double-sided', 'Double sided', 'Both sides'],
  corners: ['Straight', 'Straight corners', 'Square'],
  roundedCorners: 'Rounded Corners',
  straightCorners: 'Straight corners',
  matt: 'Matt',
  glossy: 'Glossy',
  doubleSided: 'Double-sided printing',
  singleSided: 'Single-sided printing',
  finishing: 'Finishing',
  noFinishing: 'No finishing',

  // Buttons & actions
  orderButton: 'Order with my own design',
  continueButton: 'Continue',

  // Cart & checkout
  cartTitle: 'Your cart overview',
  totalPrice: 'Total price',
  delivery: 'Delivery',
  productDetails: 'Product details',
  login: 'Login',
  estimatedDelivery: 'Estimated delivery date',
  workingDays: 'working days',

  // Search
  searchPlaceholder: 'Find a product',
  pages: 'Pages',
  products: 'Products',
  noResults: 'No results',

  // Add-ons
  matteLamination: 'Double-sided Matte lamination',
  glossLamination: 'Double-sided Gloss lamination',
};
