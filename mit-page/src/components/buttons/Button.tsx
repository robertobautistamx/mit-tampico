import React from 'react';
import { Button as MuiButton, SxProps, Theme } from '@mui/material';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION, MIT_RADII, MIT_SHADOWS } from '../../theme/tokens';

export interface AppButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'outlineDark';
  href?: string;
  type?: 'submit' | 'button' | 'reset';
  disabled?: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

const variantSxMap: Record<NonNullable<AppButtonProps['variant']>, SxProps<Theme>> = {
  primary: {
    bgcolor: MIT_COLORS.cobalt,
    color: MIT_COLORS.white,
    border: `1px solid ${MIT_COLORS.cobalt}`,
    '&::before': {
      bgcolor: MIT_COLORS.cobaltDark,
    },
    '&:hover': {
      borderColor: MIT_COLORS.cobaltDark,
      boxShadow: MIT_SHADOWS.buttonHover,
    },
  },
  secondary: {
    bgcolor: MIT_COLORS.crimson,
    color: MIT_COLORS.white,
    border: `1px solid ${MIT_COLORS.crimson}`,
    '&::before': {
      bgcolor: MIT_COLORS.crimsonDark,
    },
    '&:hover': {
      borderColor: MIT_COLORS.crimsonDark,
      boxShadow: MIT_SHADOWS.buttonHover,
    },
  },
  outline: {
    bgcolor: 'transparent',
    color: MIT_COLORS.textOnDark,
    border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
    '&::before': {
      bgcolor: MIT_COLORS.white,
    },
    '&:hover': {
      color: MIT_COLORS.navy,
      borderColor: MIT_COLORS.white,
    },
  },
  outlineDark: {
    bgcolor: 'transparent',
    color: MIT_COLORS.navy,
    border: `1px solid ${MIT_COLORS.navy}`,
    '&::before': {
      bgcolor: MIT_COLORS.navy,
    },
    '&:hover': {
      color: MIT_COLORS.white,
      borderColor: MIT_COLORS.navy,
    },
  },
};

const baseSx: SxProps<Theme> = {
  position: 'relative',
  overflow: 'hidden',
  zIndex: 0,
  px: 3.25,
  py: 1.4,
  fontFamily: MIT_FONTS.display,
  fontWeight: 600,
  borderRadius: MIT_RADII.sm,
  fontSize: '0.95rem',
  letterSpacing: '-0.005em',
  lineHeight: 1.3,
  transition: `color ${MIT_MOTION.base} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.base} ${MIT_MOTION.ease}, box-shadow ${MIT_MOTION.base} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    borderRadius: MIT_RADII.sm,
    transform: 'scaleX(0)',
    transformOrigin: 'left center',
    transition: `transform 340ms ${MIT_MOTION.ease}`,
  },
  '& .MuiButton-endIcon': {
    transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
  },
  '&:hover': {
    '&::before': {
      transform: 'scaleX(1)',
    },
    '& .MuiButton-endIcon': {
      transform: 'translateX(4px)',
    },
  },
  '&:active': {
    transform: 'scale(0.985)',
  },
  '&.Mui-disabled': {
    opacity: 0.55,
    color: MIT_COLORS.white,
    bgcolor: MIT_COLORS.slate,
    borderColor: MIT_COLORS.slate,
    '&::before': { display: 'none' },
  },
};

const Button: React.FC<AppButtonProps> = ({
  variant = 'primary',
  href,
  type = 'button',
  disabled = false,
  startIcon,
  endIcon,
  children,
  sx,
  onClick,
}) => {
  const mergedSx = [
    baseSx,
    variantSxMap[variant],
    ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
  ];

  if (href) {
    return (
      <MuiButton
        component="a"
        href={href}
        disabled={disabled}
        startIcon={startIcon}
        endIcon={endIcon}
        onClick={onClick}
        sx={mergedSx}
      >
        {children}
      </MuiButton>
    );
  }

  return (
    <MuiButton
      type={type}
      disabled={disabled}
      startIcon={startIcon}
      endIcon={endIcon}
      onClick={onClick}
      sx={mergedSx}
    >
      {children}
    </MuiButton>
  );
};

export default Button;
