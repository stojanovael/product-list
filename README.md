# Product List

A filterable, sortable product table built with React 19, TypeScript, Vite and Vanilla Extract.

## Features

- Search by name (case sensitive)
- Filter by category
- Show in-stock products only
- Sort by price from the column header (↕ → ↑ → ↓)
- Result count ("Showing 3 of 5 products")
- Empty state when nothing matches
- "Clear filters" button, shown only while a filter is active
- Out-of-stock rows are muted and carry an "Out of stock" badge

## Getting started

```sh
npm install
npm run dev
```

| Script                            | What it does                              |
| --------------------------------- | ----------------------------------------- |
| `npm test`                        | Runs the tests once (Vitest)              |
| `npm run typecheck`               | Type-checks the project                   |
| `npm run lint`                    | Lints with ESLint                         |
| `npm run build`                   | Type-checks and builds for production     |
| `npm run preview`                 | Serves the production build locally       |
| `npm run format` / `format:check` | Formats with Prettier / checks formatting |

## Project structure

```
src/
  productList/
    ProductList.tsx      container: wires the hook to the components
    components/          presentational components (table, row, filters, field, badge, ...)
    hooks/
      useProductList.ts  filter and sort state, derived visible products
    utils/               pure functions: filterProducts, sortProducts, getCategories, formatPrice
  shared/                types, constants and product data
  styles/                theme tokens + global styles, shared style classes
```

Pure logic lives in `utils/`, state lives in one hook, and components only display data and report events.

## Tech choices

- **React 19 + TypeScript + Vite:** fast dev server and build, strict typing.
- **State:** local React state (`useState`) in one custom hook, `useProductList`. No global state library: the state belongs to one screen.
- **Styling:** Vanilla Extract. Typed, scoped, zero-runtime CSS with theme tokens.
- **Testing:** Vitest + React Testing Library. Vitest reuses the Vite config.

## Testing

- `filterProducts` is unit-tested: name, case sensitivity, trimming, category, stock and combined filters.
- `ProductList` is tested through the UI the way a user sees it: controls and rows are found by role and accessible name; product names by a test ID. This covers rendering, price formatting, category options, every filter, clearing filters and sorting.
- Tests use the real product data. No snapshots, no mocks.

## Accessibility

- Every control has a label, linked with `useId` (`Field` component).
- The filters form is a named search landmark.
- The data is a real `<table>` with `<thead>`, `<tbody>` and header cells, not a grid of `div`s.
- The result count is a live region, so screen readers announce changes.
- Sorting is a real `<button>` in the Price header, usable with the keyboard.
- Stock status is shown in words, not only by color.
- A visible focus ring for keyboard users.
