import React from 'react';
import { Box, Button, CircularProgress } from '@mui/material';
import { alpha } from '@mui/material/styles';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';

type ActionButtonsProps = {
  onEdit?: () => void;
  onDelete?: () => void;
  onCancel?: () => void;
  onSave?: () => void | Promise<void>;
  editLabel?: string;
  deleteLabel?: string;
  cancelLabel?: string;
  saveLabel?: string;
  loading?: boolean;
  editing?: boolean;
  deleting?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
  showCancel?: boolean;
  showSave?: boolean;
  fullWidth?: boolean;
};

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onEdit,
  onDelete,
  onCancel,
  onSave,
  editLabel,
  deleteLabel,
  cancelLabel,
  saveLabel,
  loading = false,
  editing = false,
  deleting = false,
  showEdit = true,
  showDelete = true,
  showCancel = true,
  showSave = false,
  fullWidth = false,
}) => {
  const { t } = useTranslation();
  const disabled = loading || editing || deleting;

  const resolvedEdit = editLabel ?? t('common.edit');
  const resolvedDelete = deleteLabel ?? t('common.delete');
  const resolvedCancel = cancelLabel ?? t('common.cancel');
  const resolvedSave = saveLabel ?? t('common.save');

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 1.15,
        width: fullWidth ? '100%' : 'auto',
        flexWrap: 'wrap',
      }}
    >
      {showCancel && onCancel && (
        <Button
          onClick={onCancel}
          disabled={disabled}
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
          {resolvedCancel}
        </Button>
      )}

      {showDelete && onDelete && (
        <Button
          onClick={onDelete}
          disabled={disabled}
          variant="outlined"
          color="error"
          sx={{
            borderRadius: '10px',
            px: 2.25,
            py: 0.85,
            minWidth: 104,
          }}
        >
          {deleting ? (
            <CircularProgress size={18} color="error" />
          ) : (
            <>
              <DeleteRoundedIcon sx={{ mr: 0.6, fontSize: 18 }} />
              {resolvedDelete}
            </>
          )}
        </Button>
      )}

      {showEdit && onEdit && (
        <Button
          onClick={onEdit}
          disabled={disabled}
          variant="outlined"
          color="primary"
          sx={{
            borderRadius: '10px',
            px: 2.25,
            py: 0.85,
            minWidth: 104,
          }}
        >
          <EditRoundedIcon sx={{ mr: 0.6, fontSize: 18 }} />
          {editing ? resolvedCancel : resolvedEdit}
        </Button>
      )}

      {showSave && onSave && (
        <Button
          onClick={() => void onSave()}
          disabled={disabled}
          variant="contained"
          color="primary"
          sx={(theme) => ({
            borderRadius: '10px',
            px: 2.75,
            py: 0.85,
            minWidth: 112,
            fontWeight: 700,
            boxShadow: `0 2px 8px ${alpha(theme.palette.primary.main, 0.28)}`,
            '&:hover': {
              boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.35)}`,
              transform: 'translateY(-1px)',
            },
          })}
        >
          {loading ? <CircularProgress size={18} color="inherit" /> : resolvedSave}
        </Button>
      )}
    </Box>
  );
};

export default ActionButtons;
