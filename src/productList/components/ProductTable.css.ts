import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';

import { vars } from '../../styles/theme.css';
import { surface } from '../../styles/shared.css';

export const root = style([
  surface,
  {
    overflowX: 'auto',
  },
]);

export const table = style({
  width: '100%',
  minWidth: '560px',
  borderCollapse: 'collapse',
});

export const headerCell = style({
  padding: `${vars.space.sm} ${vars.space.md}`,
  borderBottom: `2px solid ${vars.color.border}`,
  textAlign: 'left',
  fontSize: vars.font.size.sm,
});

export const priceHeader = style([headerCell, { textAlign: 'right' }]);

export const sortButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.xs,
  padding: 0,
  border: 'none',
  background: 'none',
  font: 'inherit',
  fontWeight: 'inherit',
  color: 'inherit',
  cursor: 'pointer',
  ':hover': { color: vars.color.accent },
});

export const sortIcon = recipe({
  base: {
    display: 'inline-block',
    width: '1em',
    textAlign: 'center',
    fontSize: vars.font.size.md,
  },
  variants: {
    isActive: {
      true: { color: vars.color.accent },
      false: { color: vars.color.textMuted },
    },
  },
});
