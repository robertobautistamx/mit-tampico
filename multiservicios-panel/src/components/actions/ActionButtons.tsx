import React from 'react';
import { Button, Box, CircularProgress } from '@mui/material';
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
        gap: 1,
        width: fullWidth ? '100%' : 'auto',
        flexWrap: 'wrap',
      }}
    >
      {showCancel && onCancel && (
        <Button
          onClick={onCancel}
          disabled={disabled}
          variant="outlined"
          color="error"
          sx={{
            borderRadius: 2.5,
            px: 2.2,
            py: 0.9,
            minWidth: 110,
          }}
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
            borderRadius: 2.5,
            px: 2.2,
            py: 0.9,
            minWidth: 110,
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
            borderRadius: 2.5,
            px: 2.2,
            py: 0.9,
            minWidth: 110,
          }}
        >
          <EditRoundedIcon sx={{ mr: 0.6, fontSize: 18 }} />
          {editing ? resolvedCancel : resolvedEdit}
        </Button>
      )}

      {showSave && onSave && (
        <Button
          onClick={onSave}
          disabled={disabled}
          variant="contained"
          color="primary"
          disableElevation
          sx={{
            borderRadius: 2.5,
            px: 2.4,
            py: 0.9,
            minWidth: 120,
            fontWeight: 700,
          }}
        >
          {loading ? (
            <>
              <CircularProgress size={18} sx={{ mr: 0.75, color: 'inherit' }} />
              {t('common.saving')}
            </>
          ) : (
            resolvedSave
          )}
        </Button>
      )}
    </Box>
  );
};

export default ActionButtons;
