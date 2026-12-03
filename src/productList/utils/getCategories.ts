import type { Product } from '../../shared/types';

export const getCategories = (products: Product[]): string[] => {
  return [...new Set(products.map((product) => product.category))];
};
