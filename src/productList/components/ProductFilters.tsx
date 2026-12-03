import { useId } from 'react';

import { Field } from './Field';
import { ALL_CATEGORIES } from '../../shared/constants';
import type { FilterValues } from '../../shared/types';
import { control, select, label } from '../../styles/shared.css';
import * as styles from './ProductFilters.css';

type ProductFiltersProps = {
  filters: FilterValues;
  categories: string[];
  onQueryChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onInStockOnlyChange: (inStockOnly: boolean) => void;
};

export const ProductFilters = ({
  filters,
  categories,
  onQueryChange,
  onCategoryChange,
  onInStockOnlyChange,
}: ProductFiltersProps) => {
  const inStockId = useId();

  return (
    <form
      className={styles.form}
      role="search"
      aria-label="Filter products"
      onSubmit={(event) => event.preventDefault()}
    >
      <Field label="Search by name">
        {(id) => (
          <input
            id={id}
            className={control}
            type="text"
            placeholder="e.g. Mouse"
            autoComplete="off"
            maxLength={100}
            value={filters.query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        )}
      </Field>
      <Field label="Category">
        {(id) => (
          <select
            id={id}
            className={select}
            value={filters.category}
            onChange={(event) => onCategoryChange(event.target.value)}
          >
            <option value={ALL_CATEGORIES}>All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}
      </Field>
      <div className={styles.checkboxField}>
        <input
          id={inStockId}
          className={styles.checkbox}
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(event) => onInStockOnlyChange(event.target.checked)}
        />
        <label className={label} htmlFor={inStockId}>
          In stock only
        </label>
      </div>
    </form>
  );
};
