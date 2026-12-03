import type { Product, SortDirection } from '../../shared/types';

export const sortProducts = (
  products: Product[],
  direction: SortDirection,
): Product[] => {
  if (direction === 'asc') {
    return products.toSorted((a, b) => a.price - b.price);
  }

  if (direction === 'desc') {
    return products.toSorted((a, b) => b.price - a.price);
  }

  return [...products];
};
