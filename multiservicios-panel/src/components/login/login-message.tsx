import React, { useState, useEffect, useRef } from 'react';
import { AlertColor, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

const SEVERITY_STYLES: Record<
  AlertColor,
  { bg: string; border: string; color: string }
> = {
  error: {
    bg: 'rgba(239, 68, 68, 0.08)',
    border: 'rgba(239, 68, 68, 0.24)',
    color: '#fca5a5',
  },
  warning: {
    bg: 'rgba(251, 191, 36, 0.08)',
    border: 'rgba(251, 191, 36, 0.24)',
    color: '#fcd34d',
  },
  info: {
    bg: 'rgba(56, 189, 248, 0.08)',
    border: 'rgba(56, 189, 248, 0.24)',
    color: '#7dd3fc',
  },
  success: {
    bg: 'rgba(52, 211, 153, 0.08)',
    border: 'rgba(52, 211, 153, 0.24)',
    color: '#6ee7b7',
  },
};

const Wrapper = styled('div', {
  shouldForwardProp: (prop) => prop !== 'bg' && prop !== 'border',
})<{ bg: string; border: string }>(({ bg, border }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '10px 12px',
  marginBottom: 16,
  borderRadius: 12,
  background: bg,
  border: `1px solid ${border}`,
  backdropFilter: 'blur(8px)',
}));

type LoginMessageProps = {
  message?: string;
  severity?: AlertColor;
  onDismiss?: () => void;
};

const LoginMessage: React.FC<LoginMessageProps> = ({
  message,
  severity = 'error',
  onDismiss,
}) => {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const prevMessage = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (message && message !== prevMessage.current) {
      setVisible(true);
      prevMessage.current = message;
    } else if (!message) {
      setVisible(false);
    }
  }, [message]);

  if (!visible || !message) return null;

  const s = SEVERITY_STYLES[severity];

  const IconComp =
    severity === 'error'
      ? ErrorOutlineRoundedIcon
      : severity === 'warning'
        ? WarningAmberRoundedIcon
        : severity === 'info'
          ? InfoOutlinedIcon
          : CheckCircleOutlineRoundedIcon;

  return (
    <Wrapper role="alert" aria-live="assertive" bg={s.bg} border={s.border}>
      <IconComp sx={{ fontSize: 18, color: s.color, flexShrink: 0 }} />
      <span style={{ flex: 1, fontSize: '0.84rem', lineHeight: 1.45, color: s.color, textAlign: 'left' }}>
        {message}
      </span>
      <IconButton
        size="small"
        onClick={() => {
          setVisible(false);
          onDismiss?.();
        }}
        aria-label={t('login.dismissAlert')}
        sx={{ color: s.color, p: 0.25 }}
      >
        <CloseRoundedIcon sx={{ fontSize: 15 }} />
      </IconButton>
    </Wrapper>
  );
};

export default LoginMessage;
