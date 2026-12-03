import { describe, expect, it } from 'vitest';

import { ALL_CATEGORIES, DEFAULT_FILTERS } from '../../shared/constants';
import { PRODUCTS } from '../../shared/data';
import type { FilterValues, Product } from '../../shared/types';
import { filterProducts } from './filterProducts';

const namesOf = (products: Product[]) =>
  products.map((product) => product.name);

const ALL_NAMES = namesOf(PRODUCTS);

const run = (filters: Partial<FilterValues>) =>
  namesOf(filterProducts(PRODUCTS, { ...DEFAULT_FILTERS, ...filters }));

describe('filterProducts', () => {
  it('returns every product when no filter is set', () => {
    expect(run({})).toEqual(ALL_NAMES);
  });

  it('filters by name, case sensitively', () => {
    expect(run({ query: 'Mouse' })).toEqual(['Wireless Mouse']);
    expect(run({ query: 'mouse' })).toEqual([]);
  });

  it('trims spaces around the search text', () => {
    expect(run({ query: '  Mouse  ' })).toEqual(['Wireless Mouse']);
  });

  it('filters by category, or keeps all for "All categories"', () => {
    expect(run({ category: 'Displays' })).toEqual(['4K Monitor']);
    expect(run({ category: ALL_CATEGORIES })).toEqual(ALL_NAMES);
  });

  it('keeps only in-stock products when "In stock only" is on', () => {
    expect(run({ inStockOnly: true })).toEqual([
      'Wireless Mouse',
      '4K Monitor',
      'USB C Hub',
    ]);
  });

  it('keeps a product only if it matches all filters', () => {
    expect(
      run({ query: 'USB', category: 'Accessories', inStockOnly: true }),
    ).toEqual(['USB C Hub']);
    expect(run({ query: 'Keyboard', inStockOnly: true })).toEqual([]);
  });
});
