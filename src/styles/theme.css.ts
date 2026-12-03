import { createGlobalTheme } from '@vanilla-extract/css';
import { globalStyle } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    background: '#f6f7f9',
    surface: '#ffffff',
    text: '#1b1f24',
    textMuted: '#5b6470',
    border: '#d5d9df',
    accent: '#2457d6',
    successBg: '#e3f4e8',
    successText: '#14532d',
    mutedBg: '#eceef1',
  },
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px' },
  radius: { sm: '4px', md: '8px' },
  font: {
    family: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    size: { sm: '0.875rem', md: '1rem', lg: '1.5rem' },
  },
});

globalStyle('*, *::before, *::after', { boxSizing: 'border-box' });

globalStyle('body', {
  margin: 0,
  fontFamily: vars.font.family,
  fontSize: vars.font.size.md,
  background: vars.color.background,
  color: vars.color.text,
});

globalStyle(':focus-visible', {
  outline: `2px solid ${vars.color.accent}`,
  outlineOffset: '2px',
});
