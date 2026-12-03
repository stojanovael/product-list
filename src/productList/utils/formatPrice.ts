const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export const formatPrice = (value: number): string => {
  return Number.isFinite(value) ? priceFormatter.format(value) : '—';
};
