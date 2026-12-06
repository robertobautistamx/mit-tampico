import { createTheme } from '@mui/material/styles';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION } from './tokens';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: MIT_COLORS.cobalt,
      light: MIT_COLORS.cobaltBright,
      dark: MIT_COLORS.cobaltDark,
      contrastText: MIT_COLORS.white,
    },
    secondary: {
      main: MIT_COLORS.crimson,
      light: MIT_COLORS.crimsonBright,
      dark: MIT_COLORS.crimsonDark,
      contrastText: MIT_COLORS.white,
    },
    background: {
      default: MIT_COLORS.mineral,
      paper: MIT_COLORS.white,
    },
    text: {
      primary: MIT_COLORS.ink,
      secondary: MIT_COLORS.slate,
    },
    divider: MIT_COLORS.border,
    error: {
      main: MIT_COLORS.crimson,
    },
    success: {
      main: MIT_COLORS.success,
    },
  },
  typography: {
    fontFamily: MIT_FONTS.body,
    h1: {
      fontFamily: MIT_FONTS.display,
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.06,
    },
    h2: {
      fontFamily: MIT_FONTS.display,
      fontWeight: 700,
      letterSpacing: '-0.025em',
      lineHeight: 1.12,
    },
    h3: {
      fontFamily: MIT_FONTS.display,
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.18,
    },
    h4: {
      fontFamily: MIT_FONTS.display,
      fontWeight: 700,
      letterSpacing: '-0.015em',
      lineHeight: 1.24,
    },
    h5: {
      fontFamily: MIT_FONTS.display,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1.28,
    },
    h6: {
      fontFamily: MIT_FONTS.display,
      fontWeight: 600,
      lineHeight: 1.32,
    },
    subtitle1: {
      fontFamily: MIT_FONTS.body,
      fontWeight: 500,
      lineHeight: 1.6,
    },
    body1: {
      fontFamily: MIT_FONTS.body,
      lineHeight: 1.68,
    },
    body2: {
      fontFamily: MIT_FONTS.body,
      lineHeight: 1.6,
    },
    button: {
      fontFamily: MIT_FONTS.display,
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        '*, *::before, *::after': {
          boxSizing: 'border-box',
        },
        html: {
          scrollBehavior: 'smooth',
          overflowX: 'clip',
          width: '100%',
          backgroundColor: MIT_COLORS.navyDeep,
        },
        body: {
          margin: 0,
          backgroundColor: MIT_COLORS.mineral,
          color: MIT_COLORS.ink,
          fontFamily: MIT_FONTS.body,
          overflowX: 'clip',
          width: '100%',
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        },
        'a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible, [tabindex]:focus-visible': {
          outline: `2px solid ${MIT_COLORS.cobaltBright}`,
          outlineOffset: '2px',
        },
        '@media (prefers-reduced-motion: reduce)': {
          html: {
            scrollBehavior: 'auto',
          },
        },
        '::-webkit-scrollbar': {
          width: '9px',
        },
        '::-webkit-scrollbar-track': {
          background: MIT_COLORS.navyDeep,
        },
        '::-webkit-scrollbar-thumb': {
          background: '#274363',
          borderRadius: '0px',
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: MIT_COLORS.cobalt,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 4,
          fontFamily: MIT_FONTS.display,
          fontWeight: 600,
          transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: MIT_COLORS.white,
          transition: `border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, box-shadow ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: MIT_COLORS.borderStrong,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: MIT_COLORS.navy,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: MIT_COLORS.cobalt,
            borderWidth: '1.5px',
          },
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 6,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          fontFamily: MIT_FONTS.body,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: MIT_COLORS.navy,
          fontFamily: MIT_FONTS.body,
          fontSize: '0.78rem',
          borderRadius: 4,
        },
      },
    },
  },
});

export default theme;
