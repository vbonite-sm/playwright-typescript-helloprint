import { LocalizedStrings } from './types';

export const fr: LocalizedStrings = {
  // Default product configuration values
  productConfig: {
    quantity: '100',
    size: '85 × 55',
    materialType: 'Mat',
    paperType: '400 g/m²',
    printing: 'Recto-verso',
    corners: 'Droits',
  },

  // Product options
  size: ['Standard', '85 × 55', '85 x 55'],
  materialType: ['Mat', 'Brillant', 'Non couché'],
  paperType: ['400 g/m²', '400gsm', '400g'],
  printing: ['Recto-verso', 'Recto verso', 'Les deux côtés'],
  corners: ['Droits', 'Coins droits', 'Carrés'],
  roundedCorners: 'Coins arrondis',
  straightCorners: 'Coins droits',
  matt: 'Mat',
  glossy: 'Brillant',
  doubleSided: 'Recto-verso',
  singleSided: 'Recto seul',
  finishing: 'Finition',
  noFinishing: 'Sans finition',

  // Buttons & actions
  orderButton: 'Commander avec mon design',
  continueButton: 'Continuer',

  // Cart & checkout
  cartTitle: 'Aperçu de votre panier',
  totalPrice: 'Prix total',
  delivery: 'Livraison',
  productDetails: 'Détails du produit',
  login: 'Se connecter',
  estimatedDelivery: 'Date de livraison estimée',
  workingDays: 'jours ouvrés',

  // Search
  searchPlaceholder: 'Trouver un produit',
  pages: 'Catégories',
  products: 'Produits',
  noResults: 'Aucun résultat',

  // Add-ons
  matteLamination: 'Pelliculage mat recto-verso',
  glossLamination: 'Pelliculage brillant recto-verso',
};
