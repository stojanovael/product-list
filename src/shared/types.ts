export type ProductId = number;

export type Product = {
  id: ProductId;
  name: string;
  category: string;
  price: number;
  inStock: boolean;
};

export type SortDirection = 'none' | 'asc' | 'desc';

export type FilterValues = {
  query: string;
  category: string;
  inStockOnly: boolean;
};
