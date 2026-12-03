import { style } from '@vanilla-extract/css';

import { vars } from '../../styles/theme.css';
import { surface } from '../../styles/shared.css';

export const form = style([
  surface,
  {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'flex-end',
    gap: vars.space.md,
    padding: vars.space.md,
  },
]);

export const checkboxField = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  minHeight: '2.25rem',
});

export const checkbox = style({
  width: '1.125rem',
  height: '1.125rem',
  margin: 0,
  accentColor: vars.color.accent,
  cursor: 'pointer',
});
