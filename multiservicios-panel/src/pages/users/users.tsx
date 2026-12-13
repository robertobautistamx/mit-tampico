import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Snackbar,
  MenuItem,
  Chip,
  FormControlLabel,
  Switch,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import SimpleDataTable, { TableColumn } from '../../components/table/table';
import TableActionButtons from '../../components/actions/TableActionButtons';
import FormDialog from '../../components/dialogs/FormDialog';
import ConfirmDialog from '../../components/dialogs/ConfirmDialog';
import StyledTextField from '../../components/inputs/StyledTextField';
import PrimaryActionButton from '../../components/actions/PrimaryActionButton';
import RefreshActionButton from '../../components/actions/RefreshActionButton';
import { useUsuarios } from '../../hooks/useUsuarios';
import { Usuario } from '../../interfaces/users/user';
import { isSupabaseConfigured } from '../../config/supabase';
import SupabaseUsersView from './SupabaseUsersView';

export type { Usuario };

interface UsuarioRowActionsProps {
  row: Usuario;
  onEdit: (usuario: Usuario) => void;
  onDelete: (usuario: Usuario) => void;
  editLabel: string;
  deleteLabel: string;
}

const UsuarioRowActions: React.FC<UsuarioRowActionsProps> = ({
  row,
  onEdit,
  onDelete,
  editLabel,
  deleteLabel,
}) => (
  <TableActionButtons
    actions={[
      {
        key: 'edit',
        label: editLabel,
        icon: <EditIcon fontSize="small" />,
        onClick: () => onEdit(row),
        color: 'primary',
      },
      {
        key: 'delete',
        label: deleteLabel,
        icon: <DeleteIcon fontSize="small" />,
        onClick: () => onDelete(row),
        color: 'error',
      },
    ]}
  />
);

function LegacyUsuariosPage() {
  const { t, i18n } = useTranslation();
  const {
    usuarios,
    loading,
    error,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    fetchUsuarios,
  } = useUsuarios();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  const [editingUsuario, setEditingUsuario] = useState<Usuario | null>(null);
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rol, setRol] = useState<'admin' | 'empleado'>('empleado');
  const [activo, setActivo] = useState(true);

  const [deleteTarget, setDeleteTarget] = useState<Usuario | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{
    open: boolean;
    type: 'success' | 'error';
    message: string;
  }>({
    open: false,
    type: 'success',
    message: '',
  });

  const dateLocale = i18n.language.startsWith('en') ? 'en-US' : 'es-MX';

  const columns: TableColumn<Usuario>[] = useMemo(
    () => [
      {
        key: 'id',
        label: t('common.id'),
        render: (row) => row.id,
        width: 80,
        sortable: true,
      },
      {
        key: 'nombre',
        label: t('common.name'),
        render: (row) => row.nombre,
        sortable: true,
      },
      {
        key: 'email',
        label: t('common.email'),
        render: (row) => row.email,
        sortable: true,
      },
      {
        key: 'rol',
        label: t('common.role'),
        render: (row) => (row.rol === 'admin' ? t('common.admin') : t('common.employee')),
        width: 140,
        sortable: true,
      },
      {
        key: 'activo',
        label: t('common.status'),
        render: (row) => (
          <Chip
            label={row.activo ? t('common.active') : t('common.inactive')}
            color={row.activo ? 'success' : 'default'}
            size="small"
            sx={{ fontWeight: 600, fontSize: '0.75rem' }}
          />
        ),
        width: 120,
        sortable: true,
      },
      {
        key: 'created_at',
        label: t('common.createdAt'),
        render: (row) =>
          row.created_at ? new Date(row.created_at).toLocaleDateString(dateLocale) : '-',
        width: 140,
        sortable: true,
      },
    ],
    [t, dateLocale],
  );

  const openCreateDialog = () => {
    setEditingUsuario(null);
    setNombre('');
    setEmail('');
    setPassword('');
    setRol('empleado');
    setActivo(true);
    setDialogOpen(true);
  };

  const openEditDialog = (usuario: Usuario) => {
    setEditingUsuario(usuario);
    setNombre(usuario.nombre);
    setEmail(usuario.email);
    setPassword('');
    setRol(usuario.rol);
    setActivo(Boolean(usuario.activo));
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (!saving) {
      setDialogOpen(false);
      setEditingUsuario(null);
      setNombre('');
      setEmail('');
      setPassword('');
      setRol('empleado');
      setActivo(true);
    }
  };

  const handleSave = async () => {
    const trimmedNombre = nombre.trim();
    const trimmedEmail = email.trim();

    if (!trimmedNombre || !trimmedEmail || (!editingUsuario && !password.trim())) {
      setFeedback({ open: true, type: 'error', message: t('users.requiredFields') });
      return;
    }

    try {
      setSaving(true);
      const userData: Partial<Usuario> = {
        nombre: trimmedNombre,
        email: trimmedEmail,
        rol,
        activo: Boolean(activo),
      };

      if (password.trim() !== '') {
        userData.password = password.trim();
      }

      if (editingUsuario) {
        await updateUsuario(editingUsuario.id, userData);
        setFeedback({ open: true, type: 'success', message: t('users.updatedSuccess') });
      } else {
        await createUsuario(userData);
        setFeedback({ open: true, type: 'success', message: t('users.createdSuccess') });
      }
      closeDialog();
    } catch (saveError: unknown) {
      const message = saveError instanceof Error ? saveError.message : t('users.saveError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (usuario: Usuario) => {
    setDeleteTarget(usuario);
    setConfirmDialogOpen(true);
  };

  const closeConfirmDialog = () => {
    if (!deleting) {
      setConfirmDialogOpen(false);
      setDeleteTarget(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await deleteUsuario(deleteTarget.id);
      setFeedback({ open: true, type: 'success', message: t('users.deletedSuccess') });
      closeConfirmDialog();
    } catch (deleteError: unknown) {
      const message = deleteError instanceof Error ? deleteError.message : t('users.deleteError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setDeleting(false);
    }
  };

  const handleRefresh = async () => {
    try {
      await fetchUsuarios();
      setFeedback({ open: true, type: 'success', message: t('common.tableRefreshed') });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('common.tableRefreshError');
      setFeedback({ open: true, type: 'error', message });
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, flex: 1 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          mb: 3,
          gap: 2,
          flexWrap: 'wrap',
        }}
      >
        <PrimaryActionButton label={t('users.newButton')} onClick={openCreateDialog} />
        <RefreshActionButton onClick={() => void handleRefresh()} loading={loading} />
      </Box>

      {loading && usuarios.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : (
        <SimpleDataTable
          rows={usuarios}
          columns={columns}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={(_e, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          showSelection={false}
          showFilters
          renderActions={(row) => (
            <UsuarioRowActions
              row={row}
              onEdit={openEditDialog}
              onDelete={handleDelete}
              editLabel={t('common.edit')}
              deleteLabel={t('common.delete')}
            />
          )}
          emptyMessage={t('users.empty')}
        />
      )}

      <FormDialog
        open={dialogOpen}
        onClose={closeDialog}
        onSubmit={handleSave}
        loading={saving}
        title={editingUsuario ? t('users.editTitle') : t('users.createTitle')}
        subtitle={t('users.dialogSubtitle')}
        submitLabel={editingUsuario ? t('common.update') : t('common.create')}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <StyledTextField
            autoFocus
            fullWidth
            label={t('users.fullNameLabel')}
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            disabled={saving}
          />
          <StyledTextField
            fullWidth
            label={t('users.emailLabel')}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={saving}
          />
          <StyledTextField
            fullWidth
            label={t('users.passwordLabel')}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={saving}
            helperText={editingUsuario ? t('users.passwordHelperEdit') : ''}
          />
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            <StyledTextField
              select
              sx={{ flex: 1, minWidth: 180 }}
              label={t('users.roleLabel')}
              value={rol}
              onChange={(e) => setRol(e.target.value as 'admin' | 'empleado')}
              disabled={saving}
            >
              <MenuItem value="empleado">{t('common.employee')}</MenuItem>
              <MenuItem value="admin">{t('common.admin')}</MenuItem>
            </StyledTextField>
            <FormControlLabel
              control={
                <Switch
                  checked={activo}
                  onChange={(e) => setActivo(e.target.checked)}
                  disabled={saving}
                  color="success"
                />
              }
              label={activo ? t('common.active') : t('common.inactive')}
              sx={{ minWidth: 120, userSelect: 'none' }}
            />
          </Box>
        </Box>
      </FormDialog>

      <ConfirmDialog
        open={confirmDialogOpen}
        onClose={closeConfirmDialog}
        onConfirm={confirmDelete}
        loading={deleting}
        danger
        title={t('users.deleteTitle')}
        description={
          deleteTarget ? t('users.deleteDescription', { name: deleteTarget.nombre }) : ''
        }
        confirmLabel={t('common.delete')}
      />

      <Snackbar
        open={feedback.open}
        autoHideDuration={3000}
        onClose={() => setFeedback((p) => ({ ...p, open: false }))}
      >
        <Alert
          onClose={() => setFeedback((p) => ({ ...p, open: false }))}
          severity={feedback.type}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {feedback.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default function UsuariosPage() {
  if (isSupabaseConfigured) {
    return <SupabaseUsersView />;
  }
  return <LegacyUsuariosPage />;
}
