import { createTheme } from '@mui/material/styles';
import { color, font } from './styles/tokens';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: color.accent },
    background: { default: color.bg, paper: color.surface },
    text: { primary: color.text, secondary: color.muted },
  },
  typography: { fontFamily: font.body },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        ':root': {
          '--color-bg': color.bg,
          '--color-surface': color.surface,
          '--color-border': color.border,
          '--color-text': color.text,
          '--color-muted': color.muted,
          '--color-accent': color.accent,
          '--font-display': font.display,
          '--font-body': font.body,
        },
      },
    },
  },
});

export default theme;
