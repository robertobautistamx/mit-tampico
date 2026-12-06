import React from 'react';
import { Button as MuiButton, SxProps, Theme } from '@mui/material';

export interface AppButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  type?: 'submit' | 'button' | 'reset';
  disabled?: boolean;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

const variantSxMap: Record<NonNullable<AppButtonProps['variant']>, SxProps<Theme>> = {
  primary: {
    background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)',
    color: '#FFFFFF',
    boxShadow: '0 4px 12px -1px rgba(37, 99, 235, 0.25)',
    '&:hover': {
      background: 'linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)',
      boxShadow: '0 10px 25px -5px rgba(37, 99, 235, 0.45)',
      transform: 'translateY(-2px)',
    },
  },
  secondary: {
    background: 'linear-gradient(135deg, #EA580C 0%, #C2410C 100%)',
    color: '#FFFFFF',
    boxShadow: '0 4px 12px -1px rgba(234, 88, 12, 0.25)',
    '&:hover': {
      background: 'linear-gradient(135deg, #C2410C 0%, #9A3412 100%)',
      boxShadow: '0 10px 25px -5px rgba(234, 88, 12, 0.45)',
      transform: 'translateY(-2px)',
    },
  },
  outline: {
    background: 'transparent',
    color: '#F8FAFC',
    border: '1px solid #FFFFFF',
    '&:hover': {
      background: '#FFFFFF',
      color: '#0F172A',
      borderColor: '#FFFFFF',
      boxShadow: '0 10px 25px -5px rgba(255, 255, 255, 0.15)',
      transform: 'translateY(-2px)',
    },
  },
};

const Button: React.FC<AppButtonProps> = ({
  variant = 'primary',
  href,
  type = 'button',
  disabled = false,
  children,
  sx,
  onClick,
}) => {
  const baseSx: SxProps<Theme> = {
    px: 4,
    py: 1.5,
    fontWeight: 600,
    borderRadius: 2,
    fontSize: '1rem',
    letterSpacing: '0.02em',
    transition: 'all 0.25s ease',
    '&.Mui-disabled': {
      opacity: 0.6,
      color: '#FFFFFF',
    },
  };

  if (href) {
    return (
      <MuiButton
        component="a"
        href={href}
        disabled={disabled}
        onClick={onClick}
        sx={[baseSx, variantSxMap[variant], ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
      >
        {children}
      </MuiButton>
    );
  }

  return (
    <MuiButton
      type={type}
      disabled={disabled}
      onClick={onClick}
      sx={[baseSx, variantSxMap[variant], ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
    >
      {children}
    </MuiButton>
  );
};

export default Button;
