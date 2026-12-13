import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import { alpha } from '@mui/material/styles';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

interface PrimaryActionButtonProps extends ButtonProps {
  label: string;
  icon?: React.ReactNode;
}

const PrimaryActionButton: React.FC<PrimaryActionButtonProps> = ({
  label,
  icon = <AddRoundedIcon sx={{ fontSize: 19 }} />,
  sx,
  ...props
}) => {
  return (
    <Button
      variant="contained"
      startIcon={icon}
      {...props}
      sx={[
        (theme) => ({
          textTransform: 'none',
          fontWeight: 700,
          fontSize: '0.86rem',
          borderRadius: '10px',
          px: 2.5,
          py: 1,
          boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.28)}`,
          '&:hover': {
            boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.36)}`,
            transform: 'translateY(-1px)',
          },
        }),
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {label}
    </Button>
  );
};

export default PrimaryActionButton;
