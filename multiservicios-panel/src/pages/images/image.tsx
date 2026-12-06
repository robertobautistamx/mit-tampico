import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  ImageList,
  ImageListItem,
  IconButton,
  Dialog,
  Snackbar,
  MenuItem,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import ConfirmDialog from '../../components/dialogs/ConfirmDialog';
import FormDialog from '../../components/dialogs/FormDialog';
import StyledTextField from '../../components/inputs/StyledTextField';
import PrimaryActionButton from '../../components/actions/PrimaryActionButton';
import RefreshActionButton from '../../components/actions/RefreshActionButton';
import { useImagenes } from '../../hooks/useImagenes';
import { useProductos } from '../../hooks/useProductos';

export default function ImagenesPage() {
  const { t } = useTranslation();
  const { imagenes, loading, error, createImagen, deleteImagen, fetchImagenes } = useImagenes(null, true);
  const { productos } = useProductos();

  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [createOpen, setCreateOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [productoId, setProductoId] = useState<number | ''>('');
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);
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

  const handleCreate = async () => {
    const trimmedUrl = imageUrl.trim();
    if (!trimmedUrl) {
      setFeedback({ open: true, type: 'error', message: t('images.invalidUrl') });
      return;
    }

    setSaving(true);
    try {
      await createImagen({
        url: trimmedUrl,
        producto_id: productoId === '' ? undefined : Number(productoId),
      });
      setCreateOpen(false);
      setImageUrl('');
      setProductoId('');
      setFeedback({ open: true, type: 'success', message: t('images.createdSuccess') });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('images.createError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteImagen(deleteTarget);
      setFeedback({ open: true, type: 'success', message: t('images.deletedSuccess') });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('images.deleteError');
      setFeedback({ open: true, type: 'error', message });
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, flex: 1 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary' }}>
            {t('images.title')}
          </Typography>
          <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>
            {t('images.subtitle')}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
          <PrimaryActionButton
            label={t('images.newButton')}
            onClick={() => setCreateOpen(true)}
          />
          <RefreshActionButton
            onClick={() => void fetchImagenes()}
            loading={loading}
          />
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Card
        elevation={0}
        sx={(theme) => ({
          borderRadius: 3,
          border: `1px solid ${theme.palette.divider}`,
        })}
      >
        <CardContent>
          {loading && imagenes.length === 0 ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
              <CircularProgress />
            </Box>
          ) : imagenes.length === 0 ? (
            <Typography sx={{ color: 'text.secondary', textAlign: 'center', py: 5 }}>
              {t('images.empty')}
            </Typography>
          ) : (
            <ImageList variant="masonry" cols={4} gap={16}>
              {imagenes.map((img) => (
                <ImageListItem
                  key={img.id}
                  sx={{
                    borderRadius: 2,
                    overflow: 'hidden',
                    position: 'relative',
                    '&:hover .overlay': { opacity: 1 },
                  }}
                >
                  <Box
                    component="img"
                    src={img.url}
                    alt={t('images.imageAlt', { id: img.id })}
                    loading="lazy"
                    sx={{ display: 'block', width: '100%', borderRadius: 2 }}
                  />
                  <Box
                    className="overlay"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(15, 23, 42, 0.55)',
                      opacity: 0,
                      transition: 'opacity 0.2s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1.5,
                    }}
                  >
                    <IconButton
                      onClick={() => {
                        setSelectedImage(img.url);
                        setViewerOpen(true);
                      }}
                      aria-label={t('images.expandedViewAlt')}
                      sx={{
                        color: '#ffffff',
                        bgcolor: 'rgba(255,255,255,0.2)',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.35)' },
                      }}
                    >
                      <OpenInFullRoundedIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => setDeleteTarget(img.id)}
                      aria-label={t('common.delete')}
                      sx={{
                        color: '#fca5a5',
                        bgcolor: 'rgba(255,255,255,0.2)',
                        '&:hover': { bgcolor: 'rgba(255,255,255,0.35)' },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </ImageListItem>
              ))}
            </ImageList>
          )}
        </CardContent>
      </Card>

      <FormDialog
        open={createOpen}
        onClose={() => {
          if (!saving) {
            setCreateOpen(false);
            setImageUrl('');
            setProductoId('');
          }
        }}
        onSubmit={handleCreate}
        loading={saving}
        title={t('images.createTitle')}
        subtitle={t('images.dialogSubtitle')}
        submitLabel={t('common.create')}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <StyledTextField
            autoFocus
            fullWidth
            label={t('images.urlLabel')}
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            disabled={saving}
          />
          <StyledTextField
            select
            fullWidth
            label={t('images.productLabel')}
            value={productoId}
            onChange={(e) => {
              const val = e.target.value;
              setProductoId(val === '' ? '' : Number(val));
            }}
            disabled={saving}
          >
            <MenuItem value="">{t('images.noProduct')}</MenuItem>
            {productos.map((prod) => (
              <MenuItem key={prod.id} value={prod.id}>
                {prod.nombre}
              </MenuItem>
            ))}
          </StyledTextField>
        </Box>
      </FormDialog>

      <Dialog
        open={viewerOpen}
        onClose={() => {
          setViewerOpen(false);
          setSelectedImage(null);
        }}
        maxWidth="md"
        fullWidth
        sx={{ '& .MuiDialog-paper': { background: 'transparent', boxShadow: 'none', overflow: 'hidden' } }}
      >
        <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', p: 2 }}>
          <IconButton
            onClick={() => {
              setViewerOpen(false);
              setSelectedImage(null);
            }}
            aria-label={t('common.close')}
            sx={{
              position: 'absolute',
              top: 8,
              right: 8,
              color: '#ffffff',
              bgcolor: 'rgba(0,0,0,0.55)',
              '&:hover': { bgcolor: 'rgba(0,0,0,0.8)' },
              zIndex: 10,
            }}
          >
            <CloseRoundedIcon />
          </IconButton>
          {selectedImage && (
            <Box
              component="img"
              src={selectedImage}
              alt={t('images.expandedViewAlt')}
              sx={{ maxWidth: '100%', maxHeight: '85vh', borderRadius: 2, objectFit: 'contain' }}
            />
          )}
        </Box>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        loading={deleting}
        danger
        title={t('images.deleteTitle')}
        description={t('images.deleteDescription')}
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
