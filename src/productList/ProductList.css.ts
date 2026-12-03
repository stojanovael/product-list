import { style } from '@vanilla-extract/css';

import { vars } from '../styles/theme.css';

export const root = style({
  maxWidth: '960px',
  margin: '0 auto',
  padding: vars.space.lg,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
});

export const summary = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: vars.space.md,
  minHeight: '2.5rem',
});
