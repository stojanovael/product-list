import { ALL_CATEGORIES } from '../../shared/constants';
import type { FilterValues, Product } from '../../shared/types';

export const filterProducts = (
  products: Product[],
  { query, category, inStockOnly }: FilterValues,
) => {
  const trimmedQuery = query.trim();

  return products.filter((product) => {
    const matchesName = product.name.includes(trimmedQuery);
    const matchesCategory =
      category === ALL_CATEGORIES || product.category === category;
    const matchesStock = !inStockOnly || product.inStock;

    return matchesName && matchesCategory && matchesStock;
  });
};
