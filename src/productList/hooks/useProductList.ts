import { useMemo, useState } from 'react';

import { DEFAULT_FILTERS } from '../../shared/constants';
import type { FilterValues, Product, SortDirection } from '../../shared/types';
import { filterProducts } from '../utils/filterProducts';
import { getCategories } from '../utils/getCategories';
import { sortProducts } from '../utils/sortProducts';

const NEXT_SORT: Record<SortDirection, SortDirection> = {
  none: 'asc',
  asc: 'desc',
  desc: 'asc',
};

export const useProductList = (products: Product[]) => {
  const [filters, setFilters] = useState<FilterValues>(DEFAULT_FILTERS);
  const [sortDirection, setSortDirection] = useState<SortDirection>('none');

  const categories = useMemo(() => getCategories(products), [products]);
  const visibleProducts = useMemo(
    () => sortProducts(filterProducts(products, filters), sortDirection),
    [products, filters, sortDirection],
  );

  const hasActiveFilters =
    filters.query.trim() !== DEFAULT_FILTERS.query ||
    filters.category !== DEFAULT_FILTERS.category ||
    filters.inStockOnly !== DEFAULT_FILTERS.inStockOnly;

  const handleQueryChange = (query: string): void => {
    setFilters((current) => ({ ...current, query }));
  };

  const handleCategoryChange = (category: string): void => {
    setFilters((current) => ({ ...current, category }));
  };

  const handleInStockOnlyChange = (inStockOnly: boolean): void => {
    setFilters((current) => ({ ...current, inStockOnly }));
  };

  const handleSortToggle = (): void => {
    setSortDirection((current) => NEXT_SORT[current]);
  };

  const handleClearFilters = (): void => {
    setFilters(DEFAULT_FILTERS);
  };

  return {
    filters,
    categories,
    visibleProducts,
    hasActiveFilters,
    sortDirection,
    handleQueryChange,
    handleCategoryChange,
    handleInStockOnlyChange,
    handleSortToggle,
    handleClearFilters,
  };
};
