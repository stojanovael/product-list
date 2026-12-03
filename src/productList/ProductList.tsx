import { PRODUCTS } from '../shared/data';
import type { Product } from '../shared/types';
import { button } from '../styles/shared.css';

import { EmptyState } from './components/EmptyState';
import { ProductFilters } from './components/ProductFilters';
import { ProductTable } from './components/ProductTable';
import { ResultCount } from './components/ResultCount';
import { useProductList } from './hooks/useProductList';
import * as styles from './ProductList.css';

type ProductListProps = { products?: Product[] };

export const ProductList = ({ products = PRODUCTS }: ProductListProps) => {
  const {
    filters,
    categories,
    visibleProducts,
    hasActiveFilters,
    sortDirection,
    handleQueryChange,
    handleCategoryChange,
    handleInStockOnlyChange,
    handleClearFilters,
    handleSortToggle,
  } = useProductList(products);

  return (
    <section className={styles.root}>
      <h1>Products</h1>

      <ProductFilters
        filters={filters}
        categories={categories}
        onQueryChange={handleQueryChange}
        onCategoryChange={handleCategoryChange}
        onInStockOnlyChange={handleInStockOnlyChange}
      />

      <div className={styles.summary}>
        <ResultCount
          visibleCount={visibleProducts.length}
          totalCount={products.length}
        />
        {hasActiveFilters ? (
          <button type="button" className={button} onClick={handleClearFilters}>
            Clear filters
          </button>
        ) : null}
      </div>

      {visibleProducts.length === 0 ? (
        <EmptyState />
      ) : (
        <ProductTable
          products={visibleProducts}
          sortDirection={sortDirection}
          onSortToggle={handleSortToggle}
        />
      )}
    </section>
  );
};
