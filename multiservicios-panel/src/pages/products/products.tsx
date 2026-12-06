import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Snackbar,
  MenuItem,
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
import { useCategorias } from '../../hooks/useCategorias';
import { useProductos } from '../../hooks/useProductos';
import { Producto } from '../../interfaces/products/product';

export type { Producto };

interface ProductRowActionsProps {
  row: Producto;
  onEdit: (producto: Producto) => void;
  onDelete: (producto: Producto) => void;
  editLabel: string;
  deleteLabel: string;
}

const ProductRowActions: React.FC<ProductRowActionsProps> = ({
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

export default function ProductPage() {
  const { t, i18n } = useTranslation();
  const {
    productos,
    loading,
    error,
    createProducto,
    updateProducto,
    deleteProducto,
    fetchProductos,
  } = useProductos();
  const { categorias } = useCategorias();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  const [editingProducto, setEditingProducto] = useState<Producto | null>(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');
  const [categoriaId, setCategoriaId] = useState<number | ''>('');

  const [deleteTarget, setDeleteTarget] = useState<Producto | null>(null);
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

  const columns: TableColumn<Producto>[] = useMemo(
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
        key: 'descripcion',
        label: t('common.description'),
        render: (row) => row.descripcion || '-',
        sortable: true,
      },
      {
        key: 'precio',
        label: t('common.price'),
        render: (row) =>
          `$${Number(row.precio).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
        width: 120,
        align: 'right',
        sortable: true,
      },
      {
        key: 'stock',
        label: t('common.stock'),
        render: (row) => row.stock,
        width: 100,
        align: 'right',
        sortable: true,
      },
      {
        key: 'categoria_id',
        label: t('common.category'),
        render: (row) => {
          const cat = categorias.find((c) => c.id === row.categoria_id);
          return cat ? cat.nombre : '-';
        },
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
    [categorias, t, dateLocale],
  );

  const openCreateDialog = () => {
    setEditingProducto(null);
    setNombre('');
    setDescripcion('');
    setPrecio('');
    setStock('0');
    setCategoriaId('');
    setDialogOpen(true);
  };

  const openEditDialog = (producto: Producto) => {
    setEditingProducto(producto);
    setNombre(producto.nombre);
    setDescripcion(producto.descripcion || '');
    const [intPart, decPart] = String(producto.precio).split('.');
    const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    setPrecio(decPart ? `${formattedInt}.${decPart}` : formattedInt);
    setStock(String(producto.stock));
    setCategoriaId(producto.categoria_id ?? '');
    setDialogOpen(true);
  };

  const closeDialog = () => {
    if (!saving) {
      setDialogOpen(false);
      setEditingProducto(null);
      setNombre('');
      setDescripcion('');
      setPrecio('');
      setStock('');
      setCategoriaId('');
    }
  };

  const handleSave = async () => {
    const trimmedNombre = nombre.trim();
    const parsedPrecio = parseFloat(precio.replace(/,/g, ''));
    const parsedStock = parseInt(stock, 10);

    if (!trimmedNombre || precio.trim() === '' || stock.trim() === '' || categoriaId === '') {
      setFeedback({ open: true, type: 'error', message: t('products.requiredFields') });
      return;
    }

    if (!Number.isFinite(parsedPrecio) || parsedPrecio < 0 || !Number.isInteger(parsedStock) || parsedStock < 0) {
      setFeedback({ open: true, type: 'error', message: t('products.invalidPriceOrStock') });
      return;
    }

    try {
      setSaving(true);
      const productData: Partial<Producto> = {
        nombre: trimmedNombre,
        descripcion: descripcion.trim(),
        precio: parsedPrecio,
        stock: parsedStock,
        categoria_id: Number(categoriaId),
      };

      if (editingProducto) {
        await updateProducto(editingProducto.id, productData);
        setFeedback({ open: true, type: 'success', message: t('products.updatedSuccess') });
      } else {
        await createProducto(productData);
        setFeedback({ open: true, type: 'success', message: t('products.createdSuccess') });
      }
      closeDialog();
    } catch (saveError: unknown) {
      const message = saveError instanceof Error ? saveError.message : t('products.saveError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = (producto: Producto) => {
    setDeleteTarget(producto);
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
      await deleteProducto(deleteTarget.id);
      setFeedback({ open: true, type: 'success', message: t('products.deletedSuccess') });
      closeConfirmDialog();
    } catch (deleteError: unknown) {
      const message = deleteError instanceof Error ? deleteError.message : t('products.deleteError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setDeleting(false);
    }
  };

  const handleRefresh = async () => {
    try {
      await fetchProductos();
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
        <PrimaryActionButton label={t('products.newButton')} onClick={openCreateDialog} />
        <RefreshActionButton onClick={() => void handleRefresh()} loading={loading} />
      </Box>

      {loading && productos.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : (
        <SimpleDataTable
          rows={productos}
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
            <ProductRowActions
              row={row}
              onEdit={openEditDialog}
              onDelete={handleDelete}
              editLabel={t('common.edit')}
              deleteLabel={t('common.delete')}
            />
          )}
          emptyMessage={t('products.empty')}
        />
      )}

      <FormDialog
        open={dialogOpen}
        onClose={closeDialog}
        onSubmit={handleSave}
        loading={saving}
        title={editingProducto ? t('products.editTitle') : t('products.createTitle')}
        subtitle={t('products.dialogSubtitle')}
        submitLabel={editingProducto ? t('common.update') : t('common.create')}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <StyledTextField
              autoFocus
              fullWidth
              label={t('products.nameLabel')}
              value={nombre}
              onChange={(event) => setNombre(event.target.value)}
              disabled={saving}
            />
            <StyledTextField
              select
              fullWidth
              label={t('products.categoryLabel')}
              value={categoriaId}
              onChange={(event) => {
                const raw = event.target.value;
                setCategoriaId(raw === '' ? '' : Number(raw));
              }}
              disabled={saving}
            >
              {categorias.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.nombre}
                </MenuItem>
              ))}
            </StyledTextField>
          </Box>
          <StyledTextField
            fullWidth
            multiline
            rows={3}
            label={t('products.descriptionLabel')}
            value={descripcion}
            onChange={(event) => setDescripcion(event.target.value)}
            disabled={saving}
          />
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
            <StyledTextField
              fullWidth
              label={t('products.priceLabel')}
              type="text"
              inputMode="decimal"
              value={precio ? `$ ${precio}` : ''}
              onChange={(event) => {
                let val = event.target.value.replace(/[^0-9.]/g, '');
                const parts = val.split('.');
                if (parts.length > 2) val = `${parts[0]}.${parts.slice(1).join('')}`;
                if (parts.length > 1 && parts[1].length > 2) {
                  val = `${parts[0]}.${parts[1].slice(0, 2)}`;
                }
                const formattedParts = val.split('.');
                formattedParts[0] = formattedParts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                setPrecio(formattedParts.join('.'));
              }}
              disabled={saving}
              sx={{ '& input': { textAlign: 'right' } }}
            />
            <StyledTextField
              fullWidth
              label={t('products.stockLabel')}
              type="text"
              inputMode="numeric"
              value={stock}
              onChange={(event) => {
                const val = event.target.value.replace(/[^0-9]/g, '');
                setStock(val.replace(/^0+(?=\d)/, ''));
              }}
              disabled={saving}
              sx={{ '& input': { textAlign: 'right' } }}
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
        title={t('products.deleteTitle')}
        description={
          deleteTarget ? t('products.deleteDescription', { name: deleteTarget.nombre }) : ''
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
