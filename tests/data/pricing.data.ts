export interface QuantityPrice {
  quantity: string;
  minPrice: number;
  maxPrice: number;
}

export interface AddonPrices {
  matteLamination: number;
  glossLamination: number;
  roundedCorners: number;
}

export interface ProductPricing {
  name: string;
  defaultQuantity: string;
  defaultSize: string;
  quantities: QuantityPrice[];
  addonPrices: AddonPrices;
}

export const classicBusinessCardsPricing: ProductPricing = {
  name: 'Classic Business Cards',
  defaultQuantity: '500',
  defaultSize: '85 × 55 mm',
  quantities: [
    { quantity: '50', minPrice: 14, maxPrice: 17 },
    { quantity: '100', minPrice: 15, maxPrice: 18 },
    { quantity: '250', minPrice: 17, maxPrice: 20 },
    { quantity: '500', minPrice: 20, maxPrice: 25 },
    { quantity: '1.000', minPrice: 23, maxPrice: 35 },
    { quantity: '2.500', minPrice: 30, maxPrice: 50 },
    { quantity: '5.000', minPrice: 52, maxPrice: 75 },
    { quantity: '10.000', minPrice: 70, maxPrice: 120 },
  ],
  addonPrices: {
    matteLamination: 10,
    glossLamination: 11,
    roundedCorners: 10,
  },
};

export function getPriceRangeForQuantity(quantity: string): QuantityPrice | undefined {
  return classicBusinessCardsPricing.quantities.find(q => q.quantity === quantity);
}
