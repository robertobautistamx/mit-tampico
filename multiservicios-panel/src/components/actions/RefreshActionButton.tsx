import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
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
  ...props
}) => {
  const { t } = useTranslation();
  const resolvedLabel = label ?? t('common.refresh');
  const resolvedLoading = loadingLabel ?? t('common.refreshing');

  return (
    <Button
      variant="contained"
      color="success"
      disableElevation
      startIcon={
        <RefreshIcon
          sx={{
            animation: loading ? 'spin 1s linear infinite' : 'none',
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
      sx={{
        fontWeight: 700,
        borderRadius: 2,
        px: 3,
        py: 1,
        color: '#ffffff',
        ...props.sx,
      }}
    >
      {loading ? resolvedLoading : resolvedLabel}
    </Button>
  );
};

export default RefreshActionButton;
