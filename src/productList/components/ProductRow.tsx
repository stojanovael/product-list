import type { Product } from '../../shared/types';
import { formatPrice } from '../utils/formatPrice';
import * as styles from './ProductRow.css';
import { StockBadge } from './StockBadge';

type ProductRowProps = { product: Product };

export const ProductRow = ({ product }: ProductRowProps) => {
  return (
    <tr className={styles.row({ isInStock: product.inStock })}>
      <th className={styles.nameCell} data-testid="product-name">
        {product.name}
      </th>
      <td className={styles.cell}>{product.category}</td>
      <td className={styles.priceCell}>{formatPrice(product.price)}</td>
      <td className={styles.cell}>
        <StockBadge isInStock={product.inStock} />
      </td>
    </tr>
  );
};
