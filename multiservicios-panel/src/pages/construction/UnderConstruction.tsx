import React from 'react';
import { Box, Typography } from '@mui/material';
import BuildIcon from '@mui/icons-material/Build';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

const UnderConstruction: React.FC<{ title?: string }> = ({ title }) => {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        minHeight: '60vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 3,
        textAlign: 'center',
      }}
    >
      <BuildIcon
        sx={{
          fontSize: 56,
          color: 'primary.main',
          mb: 2,
        }}
      />

      <Typography
        variant="h5"
        sx={{
          mb: 1,
          fontWeight: 700,
          color: 'text.primary',
        }}
      >
        {title ?? t('construction.defaultTitle')}
      </Typography>

      <Typography
        color="text.secondary"
        sx={{
          fontSize: '0.98rem',
          maxWidth: 420,
        }}
      >
        {t('construction.message')}
      </Typography>
    </Box>
  );
};

export default UnderConstruction;
