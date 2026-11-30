import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { color, font } from './styles/tokens';

let theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: color.accent,
      light: color.accentHi,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: color.accentHi,
    },
    background: {
      default: color.bg,
      paper: color.surface,
    },
    text: {
      primary: color.text,
      secondary: color.textMuted,
    },
  },
  typography: {
    fontFamily: font.body,
    h1: {
      fontFamily: font.display,
      fontWeight: 800,
      letterSpacing: '-0.03em',
      lineHeight: 1.1,
    },
    h2: {
      fontFamily: font.display,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h3: {
      fontFamily: font.display,
      fontWeight: 600,
      letterSpacing: '-0.01em',
    },
    h4: { fontFamily: font.display, fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 500 },
    body1: { lineHeight: 1.75 },
    body2: { lineHeight: 1.6 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': { boxSizing: 'border-box' },
        html: { scrollBehavior: 'smooth' },
        body: {
          backgroundColor: color.bg,
          overflowX: 'hidden',
        },
        '::-webkit-scrollbar': { width: '6px' },
        '::-webkit-scrollbar-track': { background: color.bg },
        '::-webkit-scrollbar-thumb': {
          background: 'rgba(59, 130, 246, 0.35)',
          borderRadius: '3px',
        },
        '::-webkit-scrollbar-thumb:hover': { background: color.accent },
        '::selection': {
          backgroundColor: 'rgba(59, 130, 246, 0.25)',
          color: color.text,
        },
        '@keyframes blink': {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        },
        '@keyframes float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        '@keyframes glow': {
          '0%, 100%': { boxShadow: `0 0 20px ${color.accentSoft}` },
          '50%': { boxShadow: `0 0 40px ${color.accentGlow}` },
        },
        '@keyframes marqueeScroll': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        // Expanding ring for the "available" status dot (Hero availability pill)
        '@keyframes pingRing': {
          '0%': { transform: 'scale(1)', opacity: 0.55 },
          '70%, 100%': { transform: 'scale(2.6)', opacity: 0 },
        },
        // Accessibility: respect users who prefer reduced motion (skill: CRITICAL)
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.001ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.001ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
