import type { FilterValues } from './types';

export const ALL_CATEGORIES = '';

export const DEFAULT_FILTERS: FilterValues = {
  query: '',
  category: ALL_CATEGORIES,
  inStockOnly: false,
};
