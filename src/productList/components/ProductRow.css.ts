import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { vars } from '../../styles/theme.css';

export const row = recipe({
  base: {
    ':hover': { background: vars.color.background },
  },
  variants: {
    isInStock: {
      true: {},
      false: { color: vars.color.textMuted },
    },
  },
});

export const cell = style({
  padding: `${vars.space.sm} ${vars.space.md}`,
  borderBottom: `1px solid ${vars.color.border}`,
  textAlign: 'left',
  selectors: { 'tr:last-child > &': { borderBottom: 'none' } },
});

export const nameCell = style([
  cell,
  { fontWeight: 600, whiteSpace: 'nowrap' },
]);

export const priceCell = style([
  cell,
  { textAlign: 'right', fontVariantNumeric: 'tabular-nums' },
]);
