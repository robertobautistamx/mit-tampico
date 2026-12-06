import React from 'react';
import { Dialog, DialogContent, Typography, Box, IconButton } from '@mui/material';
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
      sx={(theme) => ({
        '& .MuiDialog-paper': {
          borderRadius: 4,
          border: `1px solid ${theme.palette.divider}`,
        },
      })}
      slotProps={{
        backdrop: {
          sx: { backgroundColor: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(4px)' },
        },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Typography
          variant="h6"
          sx={{
            px: { xs: 3, sm: 4 },
            pt: { xs: 3.5, sm: 4 },
            pb: subtitle ? 1 : 2.5,
            textAlign: 'center',
            fontWeight: 700,
            color: 'text.primary',
            fontSize: '1.3rem',
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography
            sx={{
              color: 'text.secondary',
              fontSize: '0.92rem',
              lineHeight: 1.5,
              textAlign: 'center',
              maxWidth: 420,
              mx: 'auto',
              px: 2,
              pb: 2,
            }}
          >
            {subtitle}
          </Typography>
        )}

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
      </Box>

      <DialogContent sx={{ px: { xs: 3, sm: 4 }, pb: 3, pt: 0 }}>{children}</DialogContent>

      <Box
        sx={(theme) => ({
          px: { xs: 3, sm: 4 },
          py: 2.25,
          bgcolor: alpha(theme.palette.text.primary, 0.02),
          borderTop: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 1.5,
          width: '100%',
          flexWrap: 'wrap',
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
