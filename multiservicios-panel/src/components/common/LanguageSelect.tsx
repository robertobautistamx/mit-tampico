import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';

export type SupportedLang = 'es' | 'en';

export const FlagIcon: React.FC<{
  country: 'mx' | 'us';
  compact?: boolean;
}> = ({ country, compact = false }) => (
  <Box
    component="span"
    aria-hidden="true"
    sx={(theme) => ({
      display: 'inline-flex',
      width: compact ? 16 : 18,
      height: compact ? 11 : 12,
      borderRadius: '2px',
      overflow: 'hidden',
      flexShrink: 0,
      boxShadow:
        theme.palette.mode === 'dark'
          ? '0 0 0 0.5px rgba(255, 255, 255, 0.25)'
          : '0 0 0 0.5px rgba(6, 30, 56, 0.18)',
    })}
  >
    {country === 'mx' ? (
      <svg viewBox="0 0 24 16" width="100%" height="100%" style={{ display: 'block' }}>
        <rect x="0" y="0" width="8" height="16" fill="#006847" />
        <rect x="8" y="0" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" y="0" width="8" height="16" fill="#CE1126" />
        <circle cx="12" cy="7.6" r="1.8" fill="#8C5A2B" />
        <path
          d="M10.2,9.2 C11,10.3 13,10.3 13.8,9.2"
          fill="none"
          stroke="#006847"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    ) : (
      <svg viewBox="0 0 24 16" width="100%" height="100%" style={{ display: 'block' }}>
        <rect x="0" y="0" width="24" height="16" fill="#FFFFFF" />
        <rect x="0" y="0" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="2.46" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="4.92" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="7.38" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="9.85" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="12.31" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="14.77" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="0" width="10.6" height="8.62" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="2.1" cy="1.8" r="0.6" />
          <circle cx="4.6" cy="1.8" r="0.6" />
          <circle cx="7.1" cy="1.8" r="0.6" />
          <circle cx="9.2" cy="1.8" r="0.55" />
          <circle cx="3.3" cy="3.6" r="0.6" />
          <circle cx="5.8" cy="3.6" r="0.6" />
          <circle cx="8.2" cy="3.6" r="0.6" />
          <circle cx="2.1" cy="5.4" r="0.6" />
          <circle cx="4.6" cy="5.4" r="0.6" />
          <circle cx="7.1" cy="5.4" r="0.6" />
          <circle cx="9.2" cy="5.4" r="0.55" />
          <circle cx="3.3" cy="7.1" r="0.6" />
          <circle cx="5.8" cy="7.1" r="0.6" />
          <circle cx="8.2" cy="7.1" r="0.6" />
        </g>
      </svg>
    )}
  </Box>
);

const LANGUAGE_OPTIONS = [
  { code: 'es' as const, country: 'mx' as const, nativeName: 'Español', region: 'MX' },
  { code: 'en' as const, country: 'us' as const, nativeName: 'English', region: 'US' },
];

interface LanguageSelectProps {
  currentLang: SupportedLang;
  ariaLabel: string;
  onSelect: (code: SupportedLang) => void;
  placement?: 'up' | 'down';
  fullWidth?: boolean;
}

const LanguageSelect: React.FC<LanguageSelectProps> = ({
  currentLang,
  ariaLabel,
  onSelect,
  placement = 'up',
  fullWidth = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const activeOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === currentLang) ?? LANGUAGE_OPTIONS[0];

  return (
    <Box
      ref={containerRef}
      sx={{
        position: 'relative',
        flex: fullWidth ? 1 : undefined,
        minWidth: 0,
      }}
    >
      <Box
        component="button"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        sx={(theme) => {
          const isDark = theme.palette.mode === 'dark';
          return {
            width: fullWidth ? '100%' : 'auto',
            height: 36,
            px: 1.35,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 0.85,
            borderRadius: '10px',
            cursor: 'pointer',
            fontFamily: 'inherit',
            fontSize: '0.8rem',
            fontWeight: 700,
            lineHeight: 1,
            color: theme.palette.text.primary,
            bgcolor: open
              ? alpha(theme.palette.primary.main, isDark ? 0.14 : 0.08)
              : alpha(theme.palette.text.primary, isDark ? 0.05 : 0.035),
            border: `1px solid ${
              open
                ? alpha(theme.palette.primary.main, isDark ? 0.45 : 0.35)
                : theme.palette.divider
            }`,
            transition: 'background-color 150ms ease, border-color 150ms ease',
            '&:hover': {
              bgcolor: open
                ? alpha(theme.palette.primary.main, isDark ? 0.18 : 0.1)
                : alpha(theme.palette.text.primary, isDark ? 0.08 : 0.06),
              borderColor: alpha(theme.palette.primary.main, 0.32),
            },
          };
        }}
      >
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.9 }}>
          <FlagIcon country={activeOption.country} />
          <span>{activeOption.code.toUpperCase()}</span>
        </Box>
        <KeyboardArrowDownRoundedIcon
          aria-hidden="true"
          sx={{
            fontSize: 17,
            color: 'text.secondary',
            transform: open ? 'rotate(180deg)' : 'none',
            transition: 'transform 160ms ease',
          }}
        />
      </Box>

      {open && (
        <Box
          role="listbox"
          aria-label={ariaLabel}
          sx={{
            position: 'absolute',
            left: 0,
            right: fullWidth ? 0 : undefined,
            minWidth: 168,
            ...(placement === 'up'
              ? { bottom: '100%', pb: 0.85 }
              : { top: '100%', pt: 0.85 }),
            zIndex: 1450,
          }}
        >
          <Box
            sx={(theme) => {
              const isDark = theme.palette.mode === 'dark';
              return {
                p: 0.6,
                bgcolor: isDark ? '#131d31' : '#ffffff',
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '12px',
                boxShadow: isDark
                  ? '0 16px 36px rgba(0, 0, 0, 0.55)'
                  : '0 14px 32px rgba(6, 30, 56, 0.14)',
                display: 'flex',
                flexDirection: 'column',
                gap: 0.35,
              };
            }}
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = option.code === currentLang;
              return (
                <Box
                  key={option.code}
                  component="button"
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onSelect(option.code);
                    setOpen(false);
                  }}
                  sx={(theme) => {
                    const isDark = theme.palette.mode === 'dark';
                    return {
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.25,
                      px: 1.2,
                      py: 0.9,
                      border: 0,
                      borderRadius: '8px',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'inherit',
                      fontSize: '0.84rem',
                      fontWeight: isSelected ? 700 : 600,
                      bgcolor: isSelected
                        ? alpha(theme.palette.primary.main, isDark ? 0.18 : 0.1)
                        : 'transparent',
                      color: isSelected
                        ? isDark
                          ? '#93c5fd'
                          : theme.palette.primary.main
                        : theme.palette.text.primary,
                      transition: 'background-color 140ms ease',
                      '&:hover': {
                        bgcolor: isSelected
                          ? alpha(theme.palette.primary.main, isDark ? 0.22 : 0.13)
                          : alpha(theme.palette.text.primary, isDark ? 0.06 : 0.045),
                      },
                    };
                  }}
                >
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                    <FlagIcon country={option.country} />
                    <span>{option.nativeName}</span>
                  </Box>
                  {isSelected ? (
                    <CheckRoundedIcon
                      aria-hidden="true"
                      sx={{ fontSize: 16, color: 'primary.main' }}
                    />
                  ) : (
                    <Typography
                      component="span"
                      sx={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                        color: 'text.secondary',
                      }}
                    >
                      {option.region}
                    </Typography>
                  )}
                </Box>
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default LanguageSelect;
