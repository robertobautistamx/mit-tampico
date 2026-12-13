import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { alpha } from '@mui/material/styles';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

interface RefreshActionButtonProps extends Omit<ButtonProps, 'onClick'> {
  onClick: () => void;
  loading?: boolean;
  label?: string;
  loadingLabel?: string;
}

const RefreshActionButton: React.FC<RefreshActionButtonProps> = ({
  onClick,
  loading = false,
  label,
  loadingLabel,
  sx,
  ...props
}) => {
  const { t } = useTranslation();
  const resolvedLabel = label ?? t('common.refresh');
  const resolvedLoading = loadingLabel ?? t('common.refreshing');

  return (
    <Button
      variant="outlined"
      startIcon={
        <RefreshRoundedIcon
          sx={{
            fontSize: 18,
            animation: loading ? 'spin 0.9s linear infinite' : 'none',
            '@keyframes spin': {
              '0%': { transform: 'rotate(0deg)' },
              '100%': { transform: 'rotate(360deg)' },
            },
          }}
        />
      }
      onClick={onClick}
      disabled={loading}
      {...props}
      sx={[
        (theme) => ({
          fontWeight: 600,
          fontSize: '0.86rem',
          borderRadius: '10px',
          px: 2.25,
          py: 1,
          color: theme.palette.text.primary,
          borderColor: theme.palette.divider,
          bgcolor: theme.palette.background.paper,
          '&:hover': {
            borderColor: alpha(theme.palette.text.primary, 0.25),
            bgcolor: alpha(theme.palette.text.primary, 0.04),
          },
        }),
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {loading ? resolvedLoading : resolvedLabel}
    </Button>
  );
};

export default RefreshActionButton;
