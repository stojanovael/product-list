import { style } from '@vanilla-extract/css';

import { vars } from './theme.css';

export const surface = style({
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
});

export const control = style({
  font: 'inherit',
  padding: `${vars.space.sm} ${vars.space.md}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  background: vars.color.surface,
  color: vars.color.text,
});

export const button = style([
  control,
  { cursor: 'pointer', ':hover': { background: vars.color.mutedBg } },
]);

export const select = style([
  control,
  {
    appearance: 'none',
    paddingRight: vars.space.xl,
    cursor: 'pointer',
    // Two half-filled squares, rotated 45° and 135°, side by side form a chevron.
    backgroundImage: `
      linear-gradient(45deg, transparent 50%, ${vars.color.textMuted} 50%),
      linear-gradient(135deg, ${vars.color.textMuted} 50%, transparent 50%)`,
    backgroundPosition: 'calc(100% - 18px) 50%, calc(100% - 13px) 50%',
    backgroundSize: '5px 5px, 5px 5px',
    backgroundRepeat: 'no-repeat',
  },
]);

export const label = style({ fontSize: vars.font.size.sm, fontWeight: 600 });
