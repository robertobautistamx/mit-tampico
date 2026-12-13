import React from 'react';
import { Box, Dialog, DialogContent, IconButton, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import ActionButtons from '../actions/ActionButtons';

type FormDialogProps = {
  open: boolean;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  onClose: () => void;
  onSubmit: () => void | Promise<void>;
  onEdit?: () => void;
  onDelete?: () => void;
  cancelLabel?: string;
  submitLabel?: string;
  editLabel?: string;
  deleteLabel?: string;
  loading?: boolean;
  editing?: boolean;
  deleting?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
  maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
};

const FormDialog: React.FC<FormDialogProps> = ({
  open,
  title,
  subtitle,
  children,
  onClose,
  onSubmit,
  onEdit,
  onDelete,
  cancelLabel,
  submitLabel,
  editLabel,
  deleteLabel,
  loading = false,
  editing = false,
  deleting = false,
  showEdit = false,
  showDelete = false,
  maxWidth = 'sm',
}) => {
  const { t } = useTranslation();

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth={maxWidth}
      sx={(theme) => {
        const isDark = theme.palette.mode === 'dark';
        return {
          '& .MuiDialog-paper': {
            borderRadius: '16px',
            border: `1px solid ${isDark ? alpha('#94a3b8', 0.16) : alpha('#0f172a', 0.1)}`,
            boxShadow: isDark
              ? '0 24px 64px rgba(0, 0, 0, 0.65)'
              : '0 24px 56px rgba(6, 30, 56, 0.16)',
            overflow: 'hidden',
          },
        };
      }}
      slotProps={{
        backdrop: {
          sx: { backgroundColor: 'rgba(6, 15, 32, 0.56)', backdropFilter: 'blur(6px)' },
        },
      }}
    >
      <Box
        sx={(theme) => ({
          px: { xs: 2.5, sm: 3.25 },
          py: 2.25,
          borderBottom: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 2,
        })}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 800,
              color: 'text.primary',
              fontSize: '1.1rem',
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
            }}
          >
            {title}
          </Typography>
          {subtitle && (
            <Typography
              sx={{
                color: 'text.secondary',
                fontSize: '0.84rem',
                lineHeight: 1.45,
                mt: 0.4,
              }}
            >
              {subtitle}
            </Typography>
          )}
        </Box>

        <IconButton
          size="small"
          onClick={onClose}
          disabled={loading}
          aria-label={t('common.close')}
          sx={{
            color: 'text.secondary',
            borderRadius: '8px',
            mt: -0.25,
            '&:hover': {
              color: 'text.primary',
              bgcolor: 'action.hover',
            },
          }}
        >
          <CloseRoundedIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ px: { xs: 2.5, sm: 3.25 }, py: 2.75 }}>{children}</DialogContent>

      <Box
        sx={(theme) => ({
          px: { xs: 2.5, sm: 3.25 },
          py: 1.85,
          bgcolor: alpha(theme.palette.text.primary, theme.palette.mode === 'dark' ? 0.03 : 0.02),
          borderTop: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: 1.25,
          width: '100%',
        })}
      >
        <ActionButtons
          onEdit={onEdit}
          onDelete={onDelete}
          onCancel={onClose}
          onSave={onSubmit}
          editLabel={editLabel}
          deleteLabel={deleteLabel}
          cancelLabel={cancelLabel}
          saveLabel={submitLabel}
          loading={loading}
          editing={editing}
          deleting={deleting}
          showEdit={showEdit}
          showDelete={showDelete}
          showCancel={!showEdit && !showDelete}
          showSave
        />
      </Box>
    </Dialog>
  );
};

export default FormDialog;
