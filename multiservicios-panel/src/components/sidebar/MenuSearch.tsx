import React, { useEffect, useRef } from 'react';
import { Box, IconButton, InputBase } from '@mui/material';
import { alpha } from '@mui/material/styles';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

interface MenuSearchProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}

const MenuSearch: React.FC<MenuSearchProps> = ({ searchQuery, setSearchQuery, inputRef }) => {
  const { t } = useTranslation();
  const internalRef = useRef<HTMLInputElement>(null);
  const resolvedRef = inputRef ?? internalRef;

  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tagName = target?.tagName?.toLowerCase();
      if (tagName === 'input' || tagName === 'textarea' || tagName === 'select' || target?.isContentEditable) {
        return;
      }
      event.preventDefault();
      resolvedRef.current?.focus();
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [resolvedRef]);

  return (
    <Box
      sx={(theme) => {
        const isDark = theme.palette.mode === 'dark';
        return {
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          bgcolor: isDark ? alpha('#ffffff', 0.04) : alpha('#0f172a', 0.035),
          border: `1px solid ${isDark ? alpha('#94a3b8', 0.14) : alpha('#0f172a', 0.08)}`,
          borderRadius: '10px',
          px: 1.25,
          height: 38,
          transition: 'border-color 180ms ease, background-color 180ms ease, box-shadow 180ms ease',
          '&:hover': {
            borderColor: isDark ? alpha('#94a3b8', 0.26) : alpha('#0f172a', 0.16),
          },
          '&:focus-within': {
            borderColor: theme.palette.primary.main,
            bgcolor: theme.palette.background.paper,
            boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, isDark ? 0.2 : 0.12)}`,
          },
        };
      }}
    >
      <SearchRoundedIcon
        aria-hidden="true"
        sx={{ fontSize: '1.05rem', color: 'text.secondary', flexShrink: 0 }}
      />
      <InputBase
        inputRef={resolvedRef}
        placeholder={t('common.search')}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && searchQuery) {
            setSearchQuery('');
          }
        }}
        inputProps={{ 'aria-label': t('common.search') }}
        sx={{
          flex: 1,
          fontSize: '0.84rem',
          color: 'text.primary',
          '& input::placeholder': {
            opacity: 0.72,
          },
        }}
      />
      {searchQuery ? (
        <IconButton
          size="small"
          aria-label={t('common.clearSearch')}
          onClick={() => {
            setSearchQuery('');
            resolvedRef.current?.focus();
          }}
          sx={{
            p: 0.35,
            color: 'text.secondary',
            '&:hover': { color: 'text.primary' },
          }}
        >
          <CloseRoundedIcon sx={{ fontSize: '0.95rem' }} />
        </IconButton>
      ) : (
        <Box
          component="kbd"
          aria-hidden="true"
          sx={(theme) => ({
            px: 0.7,
            py: 0.15,
            borderRadius: '5px',
            fontSize: '0.68rem',
            fontWeight: 700,
            fontFamily: 'inherit',
            lineHeight: 1.3,
            color: 'text.secondary',
            bgcolor: alpha(theme.palette.text.primary, 0.05),
            border: `1px solid ${theme.palette.divider}`,
            flexShrink: 0,
          })}
        >
          /
        </Box>
      )}
    </Box>
  );
};

export default MenuSearch;
