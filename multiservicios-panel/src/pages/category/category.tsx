import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Snackbar,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import SimpleDataTable, { TableColumn } from '../../components/table/table';
import { useCategorias } from '../../hooks/useCategorias';
import { Categoria } from '../../interfaces/category/category';
import TableActionButtons from '../../components/actions/TableActionButtons';
import FormDialog from '../../components/dialogs/FormDialog';
import ConfirmDialog from '../../components/dialogs/ConfirmDialog';
import StyledTextField from '../../components/inputs/StyledTextField';
import PrimaryActionButton from '../../components/actions/PrimaryActionButton';
import RefreshActionButton from '../../components/actions/RefreshActionButton';

interface CategoryRowActionsProps {
  row: Categoria;
  onEdit: (categoria: Categoria) => void;
  onDelete: (categoria: Categoria) => void;
  editLabel: string;
  deleteLabel: string;
}

const CategoryRowActions: React.FC<CategoryRowActionsProps> = ({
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

export default function CategoryPage() {
  const { t, i18n } = useTranslation();
  const {
    categorias,
    loading,
    error,
    createCategoria,
    updateCategoria,
    deleteCategoria,
    fetchCategorias,
  } = useCategorias();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState<Categoria | null>(null);
  const [nombre, setNombre] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Categoria | null>(null);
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

  const columns: TableColumn<Categoria>[] = useMemo(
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
    setEditingCategoria(null);
    setNombre('');
    setDialogOpen(true);
  };

  const openEditDialog = (categoria: Categoria) => {
    setEditingCategoria(categoria);
    setNombre(categoria.nombre);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (!saving) {
      setDialogOpen(false);
      setEditingCategoria(null);
      setNombre('');
    }
  };

  const handleSave = async () => {
    const trimmed = nombre.trim();
    if (!trimmed) {
      setFeedback({ open: true, type: 'error', message: t('categories.invalidName') });
      return;
    }

    try {
      setSaving(true);
      if (editingCategoria) {
        await updateCategoria(editingCategoria.id, { nombre: trimmed });
        setFeedback({ open: true, type: 'success', message: t('categories.updatedSuccess') });
      } else {
        await createCategoria({ nombre: trimmed });
        setFeedback({ open: true, type: 'success', message: t('categories.createdSuccess') });
      }
      closeDialog();
    } catch (saveError: unknown) {
      const message =
        saveError instanceof Error ? saveError.message : t('categories.saveError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (categoria: Categoria) => {
    setDeleteTarget(categoria);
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
      await deleteCategoria(deleteTarget.id);
      setFeedback({ open: true, type: 'success', message: t('categories.deletedSuccess') });
      closeConfirmDialog();
    } catch (deleteError: unknown) {
      const message =
        deleteError instanceof Error ? deleteError.message : t('categories.deleteError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setDeleting(false);
    }
  };

  const handleRefresh = async () => {
    try {
      await fetchCategorias();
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
        <PrimaryActionButton label={t('categories.newButton')} onClick={openCreateDialog} />
        <RefreshActionButton onClick={() => void handleRefresh()} loading={loading} />
      </Box>

      {loading && categorias.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : (
        <SimpleDataTable
          rows={categorias}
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
            <CategoryRowActions
              row={row}
              onEdit={openEditDialog}
              onDelete={handleDelete}
              editLabel={t('common.edit')}
              deleteLabel={t('common.delete')}
            />
          )}
          emptyMessage={t('categories.empty')}
        />
      )}

      <FormDialog
        open={dialogOpen}
        onClose={closeDialog}
        onSubmit={handleSave}
        loading={saving}
        title={editingCategoria ? t('categories.editTitle') : t('categories.createTitle')}
        subtitle={t('categories.dialogSubtitle')}
        submitLabel={editingCategoria ? t('common.update') : t('common.create')}
      >
        <StyledTextField
          autoFocus
          fullWidth
          label={t('categories.nameLabel')}
          value={nombre}
          onChange={(event) => setNombre(event.target.value)}
          disabled={saving}
          sx={{ mt: 1 }}
        />
      </FormDialog>

      <ConfirmDialog
        open={confirmDialogOpen}
        onClose={closeConfirmDialog}
        onConfirm={confirmDelete}
        loading={deleting}
        danger
        title={t('categories.deleteTitle')}
        description={
          deleteTarget ? t('categories.deleteDescription', { name: deleteTarget.nombre }) : ''
        }
        confirmLabel={t('common.delete')}
      />

      <Snackbar
        open={feedback.open}
        autoHideDuration={3000}
        onClose={() => setFeedback((prev) => ({ ...prev, open: false }))}
      >
        <Alert
          onClose={() => setFeedback((prev) => ({ ...prev, open: false }))}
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
