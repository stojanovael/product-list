import * as styles from './EmptyState.css';

export const EmptyState = () => {
  return (
    <div className={styles.root}>
      <p>No products match your filters. Try changing or clearing them.</p>
    </div>
  );
};
