import { style } from '@vanilla-extract/css';

import { vars } from '../../styles/theme.css';
import { surface } from '../../styles/shared.css';

export const root = style([
  surface,
  {
    padding: vars.space.xl,
    textAlign: 'center',
    color: vars.color.textMuted,
  },
]);
