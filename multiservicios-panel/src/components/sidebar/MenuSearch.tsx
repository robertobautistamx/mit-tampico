import React from 'react';
import { Box, InputBase } from '@mui/material';
import { alpha } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

interface MenuSearchProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

const MenuSearch: React.FC<MenuSearchProps> = ({ searchQuery, setSearchQuery }) => {
  const { t } = useTranslation();

  return (
    <Box
      sx={(theme) => ({
        display: 'flex',
        alignItems: 'center',
        bgcolor: alpha(theme.palette.text.primary, 0.04),
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        px: 1.25,
        py: 0.5,
        transition: 'border-color 0.2s ease, background-color 0.2s ease',
        '&:focus-within': {
          borderColor: theme.palette.primary.main,
          bgcolor: theme.palette.background.paper,
        },
      })}
    >
      <SearchIcon sx={{ fontSize: '1.1rem', color: 'text.secondary', mr: 1 }} />
      <InputBase
        placeholder={t('common.search')}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ width: '100%', fontSize: '0.85rem', color: 'text.primary' }}
      />
    </Box>
  );
};

export default MenuSearch;
