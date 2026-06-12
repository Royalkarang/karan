import { createTheme, responsiveFontSizes } from '@mui/material/styles';

/**
 * Design tokens — "Midnight & Ember"
 * Deep ink-navy canvas, warm amber signature accent, cool cobalt support.
 */
export const tokens = {
  bg: '#0A0E17',
  panel: '#10141F',
  panelSoft: '#141927',
  line: 'rgba(148, 163, 198, 0.14)',
  ink: '#E9EDF6',
  slate: '#9AA6BF',
  amber: '#FFAE34',
  amberDeep: '#E08F12',
  cobalt: '#4D7CFE',
  green: '#3DDC97',
  display: "'Gabarito', sans-serif",
  body: "'Instrument Sans', sans-serif",
  mono: "'JetBrains Mono', monospace",
};

let theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: tokens.amber, contrastText: '#161003' },
    secondary: { main: tokens.cobalt },
    success: { main: tokens.green },
    background: { default: tokens.bg, paper: tokens.panel },
    text: { primary: tokens.ink, secondary: tokens.slate },
    divider: tokens.line,
  },
  shape: { borderRadius: 14 },
  typography: {
    fontFamily: tokens.body,
    h1: { fontFamily: tokens.display, fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.04 },
    h2: { fontFamily: tokens.display, fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontFamily: tokens.display, fontWeight: 700, letterSpacing: '-0.01em' },
    h4: { fontFamily: tokens.display, fontWeight: 700 },
    h5: { fontFamily: tokens.display, fontWeight: 700 },
    h6: { fontFamily: tokens.display, fontWeight: 600 },
    button: { fontFamily: tokens.display, fontWeight: 600, textTransform: 'none', fontSize: '1rem' },
    overline: { fontFamily: tokens.mono, letterSpacing: '0.05em' },
    body1: { fontSize: '1.03rem', lineHeight: 1.65 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: tokens.bg,
          backgroundImage:
            'radial-gradient(1100px 600px at 85% -10%, rgba(77,124,254,0.10), transparent 60%),' +
            'radial-gradient(900px 540px at -10% 35%, rgba(255,174,52,0.05), transparent 55%)',
          backgroundAttachment: 'fixed',
        },
        '*:focus-visible': {
          outline: `2.5px solid ${tokens.amber}`,
          outlineOffset: '3px',
          borderRadius: '4px',
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 11, padding: '11px 26px' },
        containedPrimary: {
          boxShadow: '0 8px 26px rgba(255,174,52,0.28)',
          '&:hover': { backgroundColor: tokens.amberDeep, boxShadow: '0 10px 30px rgba(255,174,52,0.36)' },
        },
        outlined: {
          borderColor: 'rgba(148,163,198,0.28)',
          color: tokens.ink,
          '&:hover': { borderColor: tokens.ink, backgroundColor: 'rgba(233,237,246,0.04)' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontFamily: tokens.mono, fontSize: '0.76rem' },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
