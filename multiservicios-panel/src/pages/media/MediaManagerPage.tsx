import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Dialog,
  Grid,
  IconButton,
  MenuItem,
  Snackbar,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ContentCopyRoundedIcon from '@mui/icons-material/ContentCopyRounded';
import AddPhotoAlternateRoundedIcon from '@mui/icons-material/AddPhotoAlternateRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { isSupabaseConfigured } from '../../config/supabase';
import { useWorkspace } from '../../hooks/useWorkspace';
import { MEDIA_SECTION_OPTIONS, MediaRecord } from '../../interfaces/cms/cms';
import {
  createProjectMediaByUrl,
  deleteProjectMedia,
  fetchProjectMedia,
  uploadProjectMediaFile,
} from '../../services/cmsService';
import FormDialog from '../../components/dialogs/FormDialog';
import ConfirmDialog from '../../components/dialogs/ConfirmDialog';
import StyledTextField from '../../components/inputs/StyledTextField';
import PrimaryActionButton from '../../components/actions/PrimaryActionButton';
import RefreshActionButton from '../../components/actions/RefreshActionButton';

export default function MediaManagerPage() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { activeProject } = useWorkspace();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mediaList, setMediaList] = useState<MediaRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [uploadMode, setUploadMode] = useState<'file' | 'url'>('file');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [seccion, setSeccion] = useState('galeria');
  const [titulo, setTitulo] = useState('');
  const [altText, setAltText] = useState('');
  const [saving, setSaving] = useState(false);
  const [viewerImage, setViewerImage] = useState<MediaRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MediaRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ open: boolean; type: 'success' | 'error'; message: string }>({
    open: false,
    type: 'success',
    message: '',
  });

  const sectionOptions = useMemo(
    () => MEDIA_SECTION_OPTIONS[activeProject?.tipo || 'landing'],
    [activeProject?.tipo],
  );

  const loadMedia = useCallback(async () => {
    if (!isSupabaseConfigured || !activeProject) {
      setMediaList([]);
      return;
    }
    setLoading(true);
    try {
      const list = await fetchProjectMedia(activeProject.id);
      setMediaList(list);
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.media.loadError'),
      });
    } finally {
      setLoading(false);
    }
  }, [activeProject, t]);

  useEffect(() => {
    setSectionFilter('all');
    void loadMedia();
  }, [loadMedia]);

  const filteredMedia = useMemo(() => {
    if (sectionFilter === 'all') return mediaList;
    return mediaList.filter((m) => m.seccion === sectionFilter);
  }, [mediaList, sectionFilter]);

  const resetForm = () => {
    setSelectedFile(null);
    setImageUrl('');
    setSeccion(sectionOptions[0] || 'galeria');
    setTitulo('');
    setAltText('');
    setUploadMode('file');
  };

  const handleSave = async () => {
    if (!activeProject) return;
    setSaving(true);
    try {
      if (uploadMode === 'file') {
        if (!selectedFile) {
          setFeedback({ open: true, type: 'error', message: t('cms.media.selectFileError') });
          setSaving(false);
          return;
        }
        const created = await uploadProjectMediaFile(activeProject.id, selectedFile, {
          seccion,
          titulo,
          alt_text: altText,
        });
        setMediaList((prev) => [created, ...prev]);
      } else {
        const created = await createProjectMediaByUrl(activeProject.id, {
          seccion,
          titulo,
          alt_text: altText,
          url: imageUrl,
        });
        setMediaList((prev) => [created, ...prev]);
      }

      setCreateOpen(false);
      resetForm();
      setFeedback({ open: true, type: 'success', message: t('images.createdSuccess') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('images.createError'),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProjectMedia(deleteTarget);
      setMediaList((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setDeleteTarget(null);
      setFeedback({ open: true, type: 'success', message: t('images.deletedSuccess') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('images.deleteError'),
      });
    } finally {
      setDeleting(false);
    }
  };

  const copyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback({ open: true, type: 'success', message: t('cms.media.urlCopied') });
    } catch {
      return;
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, flex: 1 }}>
      <Container maxWidth="xl" disableGutters>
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
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                {t('cms.media.title')}
              </Typography>
              {activeProject && (
                <Chip
                  size="small"
                  color="primary"
                  variant="outlined"
                  label={activeProject.nombre}
                  sx={{ fontWeight: 700 }}
                />
              )}
            </Box>
            <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', mt: 0.4 }}>
              {t('cms.media.subtitle')}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.25 }}>
            <RefreshActionButton
              onClick={() => void loadMedia()}
              disabled={!isSupabaseConfigured || !activeProject}
            />
            <PrimaryActionButton
              onClick={() => {
                resetForm();
                setCreateOpen(true);
              }}
              disabled={!isSupabaseConfigured || !activeProject}
              label={t('cms.media.addButton')}
              icon={<AddPhotoAlternateRoundedIcon />}
            />
          </Box>
        </Box>

        {!isSupabaseConfigured ? (
          <Alert severity="info" sx={{ borderRadius: 2.5 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', mb: 0.35 }}>
              {t('cms.setupBannerTitle')}
            </Typography>
            <Typography sx={{ fontSize: '0.84rem' }}>{t('cms.setupBannerDesc')}</Typography>
          </Alert>
        ) : !activeProject ? (
          <Alert severity="warning" sx={{ borderRadius: 2.5 }}>
            {t('cms.noActiveProject')}
          </Alert>
        ) : (
          <>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
              <Chip
                label={`${t('cms.sites.filterAll')} (${mediaList.length})`}
                color={sectionFilter === 'all' ? 'primary' : 'default'}
                variant={sectionFilter === 'all' ? 'filled' : 'outlined'}
                onClick={() => setSectionFilter('all')}
                sx={{ fontWeight: 600 }}
              />
              {sectionOptions.map((sec) => {
                const count = mediaList.filter((m) => m.seccion === sec).length;
                return (
                  <Chip
                    key={sec}
                    label={`${sec} (${count})`}
                    color={sectionFilter === sec ? 'primary' : 'default'}
                    variant={sectionFilter === sec ? 'filled' : 'outlined'}
                    onClick={() => setSectionFilter(sec)}
                    sx={{ fontWeight: 600, textTransform: 'capitalize' }}
                  />
                );
              })}
            </Box>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
              </Box>
            ) : filteredMedia.length === 0 ? (
              <Card elevation={0} sx={{ borderRadius: 3, border: `1px dashed ${theme.palette.divider}` }}>
                <CardContent sx={{ py: 6, textAlign: 'center' }}>
                  <Typography sx={{ color: 'text.secondary' }}>{t('cms.media.empty')}</Typography>
                </CardContent>
              </Card>
            ) : (
              <Grid container spacing={2.5}>
                {filteredMedia.map((item) => (
                  <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <Card
                      elevation={0}
                      sx={{
                        borderRadius: 3,
                        border: `1px solid ${theme.palette.divider}`,
                        overflow: 'hidden',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Box
                        sx={{
                          position: 'relative',
                          aspectRatio: '16 / 10',
                          bgcolor: alpha(theme.palette.text.primary, 0.05),
                          overflow: 'hidden',
                        }}
                      >
                        <Box
                          component="img"
                          src={item.url}
                          alt={item.alt_text || item.titulo}
                          loading="lazy"
                          sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />
                        <Chip
                          size="small"
                          label={item.seccion}
                          sx={{
                            position: 'absolute',
                            top: 10,
                            left: 10,
                            textTransform: 'capitalize',
                            fontWeight: 700,
                            fontSize: '0.7rem',
                            bgcolor: 'rgba(15, 23, 42, 0.78)',
                            color: '#ffffff',
                          }}
                        />
                        <IconButton
                          size="small"
                          aria-label={t('images.expandedViewAlt')}
                          onClick={() => setViewerImage(item)}
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            bgcolor: 'rgba(15, 23, 42, 0.72)',
                            color: '#ffffff',
                            '&:hover': { bgcolor: 'rgba(15, 23, 42, 0.92)' },
                          }}
                        >
                          <OpenInFullRoundedIcon sx={{ fontSize: 16 }} />
                        </IconButton>
                      </Box>

                      <CardContent
                        sx={{
                          p: 1.75,
                          flex: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: '0.84rem',
                            fontWeight: 600,
                            color: 'text.primary',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {item.titulo || item.alt_text || item.seccion}
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.25, flexShrink: 0 }}>
                          <Tooltip title={t('cms.media.copyUrl')}>
                            <IconButton size="small" onClick={() => void copyUrl(item.url)}>
                              <ContentCopyRoundedIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title={t('common.delete')}>
                            <IconButton size="small" color="error" onClick={() => setDeleteTarget(item)}>
                              <DeleteOutlineRoundedIcon sx={{ fontSize: 18 }} />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        )}

        <FormDialog
          open={createOpen}
          onClose={() => !saving && setCreateOpen(false)}
          onSubmit={() => void handleSave()}
          title={t('cms.media.addTitle')}
          subtitle={t('cms.media.addSubtitle')}
          submitLabel={t('common.save')}
          loading={saving}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Tabs
              value={uploadMode}
              onChange={(_e, val: 'file' | 'url') => setUploadMode(val)}
              variant="fullWidth"
            >
              <Tab
                value="file"
                icon={<CloudUploadRoundedIcon fontSize="small" />}
                iconPosition="start"
                label={t('cms.media.tabUpload')}
              />
              <Tab
                value="url"
                icon={<LinkRoundedIcon fontSize="small" />}
                iconPosition="start"
                label={t('cms.media.tabUrl')}
              />
            </Tabs>

            {uploadMode === 'file' ? (
              <Box>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  style={{ display: 'none' }}
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                />
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<CloudUploadRoundedIcon />}
                  onClick={() => fileInputRef.current?.click()}
                  sx={{ py: 2, borderStyle: 'dashed', borderRadius: 2.5 }}
                >
                  {selectedFile ? selectedFile.name : t('cms.media.pickFile')}
                </Button>
                <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mt: 0.75 }}>
                  {t('cms.media.compressionHint')}
                </Typography>
              </Box>
            ) : (
              <StyledTextField
                label={t('images.urlLabel')}
                placeholder="https://res.cloudinary.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            )}

            <StyledTextField
              select
              label={t('cms.media.sectionLabel')}
              value={seccion}
              onChange={(e) => setSeccion(e.target.value)}
            >
              {sectionOptions.map((sec) => (
                <MenuItem key={sec} value={sec} sx={{ textTransform: 'capitalize' }}>
                  {sec}
                </MenuItem>
              ))}
            </StyledTextField>

            <StyledTextField
              label={t('cms.media.titleLabel')}
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
            />

            <StyledTextField
              label={t('cms.media.altLabel')}
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
            />
          </Box>
        </FormDialog>

        <Dialog open={Boolean(viewerImage)} onClose={() => setViewerImage(null)} maxWidth="md" fullWidth>
          {viewerImage && (
            <Box sx={{ position: 'relative', bgcolor: '#0b1120' }}>
              <IconButton
                onClick={() => setViewerImage(null)}
                aria-label={t('common.close')}
                sx={{ position: 'absolute', top: 12, right: 12, color: '#ffffff', bgcolor: 'rgba(0,0,0,0.6)' }}
              >
                <CloseRoundedIcon />
              </IconButton>
              <Box
                component="img"
                src={viewerImage.url}
                alt={viewerImage.alt_text || viewerImage.titulo}
                sx={{ width: '100%', maxHeight: '78vh', objectFit: 'contain', display: 'block' }}
              />
            </Box>
          )}
        </Dialog>

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => !deleting && setDeleteTarget(null)}
          onConfirm={() => void handleDelete()}
          title={t('images.deleteTitle')}
          description={t('images.deleteDescription')}
          loading={deleting}
        />

        <Snackbar
          open={feedback.open}
          autoHideDuration={4000}
          onClose={() => setFeedback((prev) => ({ ...prev, open: false }))}
        >
          <Alert
            severity={feedback.type}
            onClose={() => setFeedback((prev) => ({ ...prev, open: false }))}
          >
            {feedback.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
}
