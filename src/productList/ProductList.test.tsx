import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { PRODUCTS } from '../shared/data';
import type { Product } from '../shared/types';
import { ProductList } from './ProductList';

const namesOf = (products: Product[]) =>
  products.map((product) => product.name);

const ALL_NAMES = namesOf(PRODUCTS);

const setup = (products?: Product[]) => {
  const user = userEvent.setup();
  const { container } = render(<ProductList products={products} />);

  return {
    user,
    container,
    searchBox: screen.getByRole('textbox', { name: /search by name/i }),
    categorySelect: screen.getByRole('combobox', { name: /category/i }),
    inStockCheckbox: screen.getByRole('checkbox', { name: /in stock only/i }),
    visibleNames: () =>
      screen.queryAllByTestId('product-name').map((cell) => cell.textContent),
    clearButton: () => screen.queryByRole('button', { name: /clear filters/i }),
  };
};

describe('ProductList', () => {
  it('renders every product with its details', () => {
    const { visibleNames, clearButton } = setup();

    expect(visibleNames()).toEqual(ALL_NAMES);
    const mouseRow = screen.getByRole('row', { name: /wireless mouse/i });
    const monitorRow = screen.getByRole('row', { name: /4k monitor/i });
    expect(within(mouseRow).getByText('$19.99')).toBeInTheDocument();
    expect(within(monitorRow).getByText('$299.99')).toBeInTheDocument();
    expect(screen.getByText('Showing 5 of 5 products')).toBeInTheDocument();
    expect(screen.getAllByText('In stock')).toHaveLength(3);
    expect(screen.getAllByText('Out of stock')).toHaveLength(2);
    expect(clearButton()).not.toBeInTheDocument();
  });

  it('filters by name, case sensitively, and shows an empty state', async () => {
    const { user, searchBox, visibleNames } = setup();

    await user.type(searchBox, 'Mouse');
    expect(visibleNames()).toEqual(['Wireless Mouse']);
    expect(screen.getByText('Showing 1 of 5 products')).toBeInTheDocument();

    await user.clear(searchBox);
    await user.type(searchBox, 'mouse');
    expect(visibleNames()).toEqual([]);
    expect(
      screen.getByText(/no products match your filters/i),
    ).toBeInTheDocument();
    expect(screen.getByText('Showing 0 of 5 products')).toBeInTheDocument();
  });

  it('lists "All categories" followed by each category once', () => {
    const { categorySelect } = setup();

    expect(
      within(categorySelect)
        .getAllByRole('option')
        .map((option) => option.textContent),
    ).toEqual(['All categories', 'Accessories', 'Displays']);
  });

  it('filters by category and can go back to all categories', async () => {
    const { user, categorySelect, visibleNames } = setup();

    await user.selectOptions(categorySelect, 'Displays');
    expect(visibleNames()).toEqual(['4K Monitor']);

    await user.selectOptions(categorySelect, 'All categories');
    expect(visibleNames()).toEqual(ALL_NAMES);
  });

  it('shows only in-stock products, and combines with the category', async () => {
    const { user, categorySelect, inStockCheckbox, visibleNames } = setup();

    await user.click(inStockCheckbox);
    expect(visibleNames()).toEqual([
      'Wireless Mouse',
      '4K Monitor',
      'USB C Hub',
    ]);

    await user.selectOptions(categorySelect, 'Accessories');
    expect(visibleNames()).toEqual(['Wireless Mouse', 'USB C Hub']);
  });

  it('clears all filters', async () => {
    const {
      user,
      searchBox,
      categorySelect,
      inStockCheckbox,
      visibleNames,
      clearButton,
    } = setup();

    await user.type(searchBox, 'Mouse');
    await user.selectOptions(categorySelect, 'Displays');
    await user.click(inStockCheckbox);

    const button = clearButton();
    expect(button).toBeInTheDocument();
    await user.click(button as HTMLElement);

    expect(searchBox).toHaveValue('');
    expect(categorySelect).toHaveValue('');
    expect(inStockCheckbox).not.toBeChecked();
    expect(visibleNames()).toEqual(ALL_NAMES);
    expect(clearButton()).not.toBeInTheDocument();
  });

  it('sorts by price, toggling between low to high and high to low', async () => {
    const { user, visibleNames } = setup();
    const priceButton = screen.getByRole('button', { name: /price/i });

    expect(visibleNames()).toEqual(ALL_NAMES);

    await user.click(priceButton);
    expect(visibleNames()).toEqual([
      'Wireless Mouse',
      'USB C Hub',
      'Laptop Stand',
      'Mechanical Keyboard',
      '4K Monitor',
    ]);

    await user.click(priceButton);
    expect(visibleNames()).toEqual([
      '4K Monitor',
      'Mechanical Keyboard',
      'Laptop Stand',
      'USB C Hub',
      'Wireless Mouse',
    ]);

    await user.click(priceButton);
    expect(visibleNames()[0]).toBe('Wireless Mouse');
  });
});
