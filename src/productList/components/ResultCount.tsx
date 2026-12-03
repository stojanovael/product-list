type ResultCountProps = { visibleCount: number; totalCount: number };

export const ResultCount = ({ visibleCount, totalCount }: ResultCountProps) => {
  return (
    <p aria-live="polite">{`Showing ${visibleCount} of ${totalCount} products`}</p>
  );
};
