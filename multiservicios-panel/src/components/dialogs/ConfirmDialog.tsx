import React from 'react';
import {
  Dialog,
  DialogContent,
  Button,
  Typography,
  Box,
  IconButton,
  DialogActions,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  confirmLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  danger?: boolean;
  maxWidth?: 'xs' | 'sm' | 'md';
};

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title,
  description,
  onClose,
  onConfirm,
  confirmLabel,
  cancelLabel,
  loading = false,
  danger = false,
  maxWidth = 'sm',
}) => {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth={maxWidth}
      role="alertdialog"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-description"
      sx={(theme) => ({
        '& .MuiDialog-paper': {
          borderRadius: '16px',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow:
            theme.palette.mode === 'dark'
              ? '0 24px 64px rgba(0, 0, 0, 0.65)'
              : '0 24px 56px rgba(6, 30, 56, 0.16)',
          overflow: 'hidden',
        },
      })}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'rgba(6, 15, 32, 0.56)',
            backdropFilter: 'blur(6px)',
          },
        },
      }}
    >
      <IconButton
        size="small"
        onClick={onClose}
        disabled={loading}
        sx={{
          position: 'absolute',
          top: 14,
          right: 14,
          color: 'text.secondary',
        }}
        aria-label={t('common.close')}
      >
        <CloseRoundedIcon fontSize="small" />
      </IconButton>

      <DialogContent
        sx={{
          px: { xs: 3, sm: 4 },
          pt: { xs: 4, sm: 4.5 },
          pb: 2.5,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <Box
          sx={(theme) => {
            const tone = danger ? theme.palette.error.main : theme.palette.warning.main;
            return {
              width: 52,
              height: 52,
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              bgcolor: alpha(tone, 0.12),
              border: `1px solid ${alpha(tone, 0.22)}`,
              color: tone,
            };
          }}
        >
          <WarningAmberRoundedIcon sx={{ fontSize: 28 }} />
        </Box>

        <Box>
          <Typography
            id="confirm-dialog-title"
            variant="h6"
            sx={{
              fontWeight: 800,
              color: 'text.primary',
              mb: 1,
            }}
          >
            {title}
          </Typography>
          <Typography
            id="confirm-dialog-description"
            sx={{
              color: 'text.secondary',
              fontSize: '0.95rem',
              lineHeight: 1.6,
              maxWidth: 380,
              mx: 'auto',
            }}
          >
            {description}
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions
        sx={(theme) => ({
          px: { xs: 2.5, sm: 3.25 },
          py: 2,
          justifyContent: 'flex-end',
          gap: 1.25,
          borderTop: `1px solid ${theme.palette.divider}`,
          bgcolor: alpha(theme.palette.text.primary, theme.palette.mode === 'dark' ? 0.03 : 0.02),
        })}
      >
        <Button
          onClick={onClose}
          disabled={loading}
          variant="outlined"
          sx={(theme) => ({
            borderRadius: '10px',
            px: 2.25,
            py: 0.85,
            minWidth: 100,
            color: theme.palette.text.secondary,
            borderColor: theme.palette.divider,
            bgcolor: theme.palette.background.paper,
            '&:hover': {
              color: theme.palette.text.primary,
              borderColor: alpha(theme.palette.text.primary, 0.28),
              bgcolor: alpha(theme.palette.text.primary, 0.04),
            },
          })}
        >
          {cancelLabel ?? t('common.cancel')}
        </Button>

        <Button
          onClick={onConfirm}
          disabled={loading}
          variant="contained"
          color={danger ? 'error' : 'primary'}
          disableElevation
          sx={{
            borderRadius: '10px',
            px: 2.5,
            py: 0.85,
            minWidth: 112,
            fontWeight: 700,
          }}
        >
          {confirmLabel ?? t('common.confirm')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
