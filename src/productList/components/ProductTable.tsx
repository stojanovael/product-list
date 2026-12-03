import type { Product, SortDirection } from '../../shared/types';
import { ProductRow } from './ProductRow';
import * as styles from './ProductTable.css';

type ProductTableProps = {
  products: Product[];
  sortDirection: SortDirection;
  onSortToggle: () => void;
};

const ICON: Record<SortDirection, string> = {
  none: '↕',
  asc: '↑',
  desc: '↓',
};

export const ProductTable = ({
  products,
  sortDirection,
  onSortToggle,
}: ProductTableProps) => {
  return (
    <div className={styles.root}>
      <table className={styles.table} aria-label="Products">
        <thead>
          <tr>
            <th className={styles.headerCell}>Name</th>
            <th className={styles.headerCell}>Category</th>
            <th className={styles.priceHeader}>
              <button
                className={styles.sortButton}
                type="button"
                onClick={onSortToggle}
              >
                Price{' '}
                <span
                  className={styles.sortIcon({
                    isActive: sortDirection !== 'none',
                  })}
                >
                  {ICON[sortDirection]}
                </span>
              </button>
            </th>
            <th className={styles.headerCell}>Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} product={product} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
