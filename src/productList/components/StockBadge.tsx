import { badge } from './StockBadge.css';

type StockBadgeProps = { isInStock: boolean };

export const StockBadge = ({ isInStock }: StockBadgeProps) => {
  return (
    <span className={badge({ isInStock })}>
      {isInStock ? 'In stock' : 'Out of stock'}
    </span>
  );
};
