import React from 'react';
import { CircularProgress } from '@mui/material';
import { styled, keyframes } from '@mui/material/styles';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

const shimmer = keyframes`
  0%   { transform: translateX(-100%) skewX(-12deg); }
  100% { transform: translateX(220%)  skewX(-12deg); }
`;

const Root = styled('button')(({ disabled }: { disabled?: boolean }) => ({
  position: 'relative',
  width: '100%',
  minHeight: 50,
  borderRadius: 999,
  border: 0,
  padding: 0,
  appearance: 'none',
  font: 'inherit',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
  cursor: disabled ? 'not-allowed' : 'pointer',
  outline: 'none',
  background: disabled
    ? 'rgba(148, 163, 184, 0.14)'
    : 'linear-gradient(110deg, #1e40af 0%, #2563eb 45%, #38bdf8 100%)',
  boxShadow: disabled
    ? 'none'
    : '0 0 0 1px rgba(56,189,248,0.25), 0 8px 28px rgba(37,99,235,0.32)',
  transition: 'box-shadow 180ms ease, transform 120ms ease',
  '&:hover': {
    boxShadow: disabled
      ? 'none'
      : '0 0 0 1px rgba(56,189,248,0.4), 0 12px 36px rgba(37,99,235,0.42)',
    transform: disabled ? 'none' : 'translateY(-1px)',
  },
  '&:active': {
    transform: 'scale(0.99)',
  },
}));

const Shimmer = styled('span')({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  borderRadius: 'inherit',
  pointerEvents: 'none',
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '40%',
    height: '100%',
    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)',
    animation: `${shimmer} 3s ease-in-out infinite`,
  },
});

const Label = styled('span')({
  position: 'relative',
  zIndex: 1,
  fontSize: '0.9375rem',
  fontWeight: 600,
  letterSpacing: '0.02em',
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  padding: '0 24px',
});

type LoginButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

const LoginButton: React.FC<LoginButtonProps> = ({
  loading = false,
  disabled,
  children,
  type,
  onClick,
}) => {
  const { t } = useTranslation();
  const isDisabled = disabled || loading;

  return (
    <Root disabled={isDisabled} type={type} onClick={onClick}>
      {!isDisabled && <Shimmer aria-hidden="true" />}
      <Label>
        {loading ? (
          <>
            <CircularProgress size={17} thickness={5} sx={{ color: 'rgba(255,255,255,0.85)' }} />
            <span>{t('common.loading')}</span>
          </>
        ) : (
          children
        )}
      </Label>
    </Root>
  );
};

export default LoginButton;
