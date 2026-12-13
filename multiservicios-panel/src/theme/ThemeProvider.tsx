import React, { createContext, FC, useCallback, useContext, useMemo, useState } from 'react';
import {
  CssBaseline,
  GlobalStyles,
  PaletteMode,
  ThemeProvider as MuiThemeProvider,
  alpha,
  createTheme,
} from '@mui/material';

interface ColorModeContextValue {
  mode: PaletteMode;
  toggleColorMode: () => void;
  setMode: (m: PaletteMode) => void;
}

const ColorModeContext = createContext<ColorModeContextValue | null>(null);

const STORAGE_KEY = 'ms_panel_color_mode';

function getInitialColorMode(): PaletteMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    return 'light';
  }
  return 'light';
}

export const AppThemeProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<PaletteMode>(getInitialColorMode);

  const setMode = useCallback((nextMode: PaletteMode) => {
    setModeState(nextMode);
    try {
      localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      return;
    }
  }, []);

  const toggleColorMode = useCallback(() => {
    setModeState((prev) => {
      const next: PaletteMode = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        return next;
      }
      return next;
    });
  }, []);

  const theme = useMemo(() => {
    const isDark = mode === 'dark';
    const primaryMain = isDark ? '#3b82f6' : '#0057b8';
    const primaryDark = isDark ? '#2563eb' : '#00428f';
    const borderSubtle = isDark ? 'rgba(148, 163, 184, 0.13)' : 'rgba(15, 23, 42, 0.09)';

    return createTheme({
      palette: {
        mode,
        primary: {
          main: primaryMain,
          light: '#60a5fa',
          dark: primaryDark,
        },
        secondary: {
          main: isDark ? '#a78bfa' : '#6d28d9',
        },
        success: {
          main: '#10b981',
          dark: '#059669',
        },
        warning: {
          main: '#f59e0b',
        },
        error: {
          main: '#ef4444',
          dark: '#dc2626',
        },
        background: {
          default: isDark ? '#070d19' : '#f4f7fb',
          paper: isDark ? '#0f172a' : '#ffffff',
        },
        text: {
          primary: isDark ? '#f1f5f9' : '#061e38',
          secondary: isDark ? '#94a3b8' : '#4b5b70',
        },
        divider: borderSubtle,
      },
      typography: {
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        h4: {
          fontWeight: 800,
          letterSpacing: '-0.03em',
        },
        h5: {
          fontWeight: 800,
          letterSpacing: '-0.025em',
        },
        h6: {
          fontWeight: 700,
          letterSpacing: '-0.02em',
        },
        button: {
          textTransform: 'none',
          fontWeight: 600,
          letterSpacing: '-0.005em',
        },
      },
      shape: {
        borderRadius: 10,
      },
      components: {
        MuiCard: {
          styleOverrides: {
            root: {
              backgroundImage: 'none',
              borderRadius: 14,
              boxShadow: isDark
                ? '0 1px 2px rgba(0, 0, 0, 0.32)'
                : '0 1px 3px rgba(6, 30, 56, 0.04), 0 4px 14px rgba(6, 30, 56, 0.025)',
              transition: 'border-color 180ms ease, box-shadow 180ms ease',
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
        MuiButton: {
          defaultProps: {
            disableElevation: true,
          },
          styleOverrides: {
            root: {
              borderRadius: 10,
              fontWeight: 600,
              transition:
                'background-color 160ms ease, border-color 160ms ease, color 160ms ease, transform 140ms ease, box-shadow 180ms ease',
              '&:active': {
                transform: 'scale(0.985)',
              },
            },
          },
        },
        MuiChip: {
          styleOverrides: {
            root: {
              borderRadius: 8,
              fontWeight: 600,
            },
          },
        },
        MuiTab: {
          styleOverrides: {
            root: {
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.88rem',
              minHeight: 44,
            },
          },
        },
        MuiTabs: {
          styleOverrides: {
            indicator: {
              height: 2.5,
              borderRadius: '2px 2px 0 0',
            },
          },
        },
        MuiAlert: {
          styleOverrides: {
            root: {
              borderRadius: 12,
              border: `1px solid ${borderSubtle}`,
            },
          },
        },
        MuiTooltip: {
          styleOverrides: {
            tooltip: {
              backgroundColor: isDark ? '#1e293b' : '#061e38',
              color: '#f8fafc',
              fontSize: '0.75rem',
              fontWeight: 600,
              borderRadius: 8,
              padding: '6px 10px',
            },
            arrow: {
              color: isDark ? '#1e293b' : '#061e38',
            },
          },
        },
        MuiMenu: {
          styleOverrides: {
            paper: {
              borderRadius: 12,
              border: `1px solid ${borderSubtle}`,
              boxShadow: isDark
                ? '0 16px 36px rgba(0, 0, 0, 0.5)'
                : '0 12px 32px rgba(6, 30, 56, 0.1)',
            },
          },
        },
        MuiSwitch: {
          styleOverrides: {
            root: {
              padding: 7,
            },
            track: {
              borderRadius: 99,
              opacity: 1,
              backgroundColor: isDark ? 'rgba(148, 163, 184, 0.25)' : 'rgba(15, 23, 42, 0.16)',
            },
            switchBase: {
              '&.Mui-checked + .MuiSwitch-track': {
                opacity: 1,
                backgroundColor: primaryMain,
              },
            },
          },
        },
        MuiTableCell: {
          styleOverrides: {
            head: {
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: isDark ? '#94a3b8' : '#526277',
              backgroundColor: isDark ? alpha('#ffffff', 0.02) : '#f8fafc',
            },
          },
        },
      },
    });
  }, [mode]);

  const contextValue = useMemo(
    () => ({ mode, toggleColorMode, setMode }),
    [mode, toggleColorMode, setMode],
  );

  return (
    <ColorModeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            '::selection': {
              backgroundColor: alpha(theme.palette.primary.main, 0.22),
              color: theme.palette.text.primary,
            },
            '::-webkit-scrollbar': {
              width: 7,
              height: 7,
            },
            '::-webkit-scrollbar-track': {
              background: 'transparent',
            },
            '::-webkit-scrollbar-thumb': {
              borderRadius: 99,
              backgroundColor: alpha(theme.palette.text.secondary, 0.22),
            },
            '::-webkit-scrollbar-thumb:hover': {
              backgroundColor: alpha(theme.palette.text.secondary, 0.36),
            },
          }}
        />
        {children}
      </MuiThemeProvider>
    </ColorModeContext.Provider>
  );
};

export const useColorMode = (): ColorModeContextValue => {
  const ctx = useContext(ColorModeContext);
  if (!ctx) {
    throw new Error('useColorMode must be used within AppThemeProvider');
  }
  return ctx;
};

export default AppThemeProvider;
