import { recipe } from '@vanilla-extract/recipes';

import { vars } from '../../styles/theme.css';

export const badge = recipe({
  base: {
    display: 'inline-block',
    padding: `${vars.space.xs} ${vars.space.sm}`,
    borderRadius: vars.radius.sm,
    fontSize: vars.font.size.sm,
    fontWeight: 600,
  },
  variants: {
    isInStock: {
      true: {
        background: vars.color.successBg,
        color: vars.color.successText,
      },
      false: { background: vars.color.mutedBg, color: vars.color.textMuted },
    },
  },
});
