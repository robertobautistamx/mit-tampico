import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Grid,
  IconButton,
  Snackbar,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import MarkEmailReadRoundedIcon from '@mui/icons-material/MarkEmailReadRounded';
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { isSupabaseConfigured } from '../../config/supabase';
import { useWorkspace } from '../../hooks/useWorkspace';
import { FormResponseRecord, FormResponseStatus } from '../../interfaces/cms/cms';
import {
  deleteFormResponse,
  fetchFormResponses,
  updateFormResponseStatus,
} from '../../services/cmsService';
import ConfirmDialog from '../../components/dialogs/ConfirmDialog';
import RefreshActionButton from '../../components/actions/RefreshActionButton';

export default function ResponsesPage() {
  const { t, i18n } = useTranslation();
  const theme = useTheme();
  const { activeProject } = useWorkspace();

  const [responses, setResponses] = useState<FormResponseRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | FormResponseStatus>('all');
  const [selectedItem, setSelectedItem] = useState<FormResponseRecord | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<FormResponseRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ open: boolean; type: 'success' | 'error'; message: string }>({
    open: false,
    type: 'success',
    message: '',
  });

  const isInvitation = activeProject?.tipo === 'invitacion';
  const dateLocale = i18n.language.startsWith('en') ? 'en-US' : 'es-MX';

  const loadResponses = useCallback(async () => {
    if (!isSupabaseConfigured || !activeProject) {
      setResponses([]);
      return;
    }
    setLoading(true);
    try {
      const data = await fetchFormResponses(activeProject.id);
      setResponses(data);
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.responses.loadError'),
      });
    } finally {
      setLoading(false);
    }
  }, [activeProject, t]);

  useEffect(() => {
    void loadResponses();
  }, [loadResponses]);

  const stats = useMemo(() => {
    const nuevo = responses.filter((r) => r.estado === 'nuevo').length;
    const atendido = responses.filter((r) => r.estado === 'atendido').length;
    const attending = responses.filter((r) => r.asiste === true);
    const declined = responses.filter((r) => r.asiste === false).length;
    const totalGuests = attending.reduce((sum, r) => sum + Math.max(1, r.acompanantes || 1), 0);
    return { total: responses.length, nuevo, atendido, attendingCount: attending.length, declined, totalGuests };
  }, [responses]);

  const filteredResponses = useMemo(() => {
    if (statusFilter === 'all') return responses;
    return responses.filter((r) => r.estado === statusFilter);
  }, [responses, statusFilter]);

  const handleStatusChange = async (item: FormResponseRecord, nextStatus: FormResponseStatus) => {
    try {
      const updated = await updateFormResponseStatus(item.id, nextStatus);
      setResponses((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
      if (selectedItem?.id === updated.id) {
        setSelectedItem(updated);
      }
      setFeedback({ open: true, type: 'success', message: t('cms.responses.statusUpdated') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.responses.updateError'),
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteFormResponse(deleteTarget.id);
      setResponses((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      if (selectedItem?.id === deleteTarget.id) setSelectedItem(null);
      setDeleteTarget(null);
      setFeedback({ open: true, type: 'success', message: t('cms.responses.deletedSuccess') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.responses.deleteError'),
      });
    } finally {
      setDeleting(false);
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
                {isInvitation ? t('cms.responses.rsvpTitle') : t('cms.responses.inboxTitle')}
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
              {isInvitation ? t('cms.responses.rsvpSubtitle') : t('cms.responses.inboxSubtitle')}
            </Typography>
          </Box>
          <RefreshActionButton
            onClick={() => void loadResponses()}
            disabled={!isSupabaseConfigured || !activeProject}
          />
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
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {isInvitation ? (
                <>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                      <CardContent>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                          {t('cms.responses.confirmedGuests')}
                        </Typography>
                        <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'success.main', fontVariantNumeric: 'tabular-nums' }}>
                          {stats.totalGuests}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                      <CardContent>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                          {t('cms.responses.confirmedResponses')}
                        </Typography>
                        <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'primary.main', fontVariantNumeric: 'tabular-nums' }}>
                          {stats.attendingCount}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                      <CardContent>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                          {t('cms.responses.declinedResponses')}
                        </Typography>
                        <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'error.main', fontVariantNumeric: 'tabular-nums' }}>
                          {stats.declined}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </>
              ) : (
                <>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                      <CardContent>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                          {t('cms.responses.totalMessages')}
                        </Typography>
                        <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
                          {stats.total}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                      <CardContent>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                          {t('cms.responses.statusNew')}
                        </Typography>
                        <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'primary.main', fontVariantNumeric: 'tabular-nums' }}>
                          {stats.nuevo}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid size={{ xs: 12, sm: 4 }}>
                    <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                      <CardContent>
                        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: 'text.secondary', textTransform: 'uppercase' }}>
                          {t('cms.responses.statusDone')}
                        </Typography>
                        <Typography sx={{ fontSize: '1.6rem', fontWeight: 800, color: 'success.main', fontVariantNumeric: 'tabular-nums' }}>
                          {stats.atendido}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </>
              )}
            </Grid>

            <Tabs
              value={statusFilter}
              onChange={(_e, val: 'all' | FormResponseStatus) => setStatusFilter(val)}
              sx={{ mb: 2.5, borderBottom: `1px solid ${theme.palette.divider}` }}
            >
              <Tab value="all" label={`${t('cms.sites.filterAll')} (${responses.length})`} />
              <Tab value="nuevo" label={`${t('cms.responses.statusNew')} (${stats.nuevo})`} />
              <Tab value="atendido" label={`${t('cms.responses.statusDone')} (${stats.atendido})`} />
              <Tab
                value="archivado"
                label={`${t('cms.responses.statusArchived')} (${responses.filter((r) => r.estado === 'archivado').length})`}
              />
            </Tabs>

            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                <CircularProgress />
              </Box>
            ) : filteredResponses.length === 0 ? (
              <Card elevation={0} sx={{ borderRadius: 3, border: `1px dashed ${theme.palette.divider}` }}>
                <CardContent sx={{ py: 6, textAlign: 'center' }}>
                  <Typography sx={{ color: 'text.secondary' }}>{t('cms.responses.empty')}</Typography>
                </CardContent>
              </Card>
            ) : (
              <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
                {filteredResponses.map((item, idx) => (
                  <React.Fragment key={item.id}>
                    <Box
                      sx={{
                        p: 2.25,
                        display: 'flex',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        justifyContent: 'space-between',
                        flexDirection: { xs: 'column', sm: 'row' },
                        gap: 1.5,
                        bgcolor:
                          item.estado === 'nuevo'
                            ? alpha(theme.palette.primary.main, 0.03)
                            : 'transparent',
                      }}
                    >
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.4 }}>
                          <Typography sx={{ fontWeight: 700, fontSize: '0.96rem', color: 'text.primary' }}>
                            {item.nombre}
                          </Typography>
                          {item.servicio && (
                            <Chip size="small" variant="outlined" label={item.servicio} sx={{ fontSize: '0.72rem' }} />
                          )}
                          {isInvitation && item.asiste !== null && (
                            <Chip
                              size="small"
                              icon={
                                item.asiste ? (
                                  <CheckCircleOutlineRoundedIcon fontSize="small" />
                                ) : (
                                  <CancelOutlinedIcon fontSize="small" />
                                )
                              }
                              color={item.asiste ? 'success' : 'error'}
                              label={
                                item.asiste
                                  ? `${t('cms.responses.attending')} (${item.acompanantes || 1})`
                                  : t('cms.responses.notAttending')
                              }
                              sx={{ fontSize: '0.72rem', fontWeight: 700 }}
                            />
                          )}
                          <Chip
                            size="small"
                            color={
                              item.estado === 'nuevo'
                                ? 'primary'
                                : item.estado === 'atendido'
                                  ? 'success'
                                  : 'default'
                            }
                            label={
                              item.estado === 'nuevo'
                                ? t('cms.responses.statusNew')
                                : item.estado === 'atendido'
                                  ? t('cms.responses.statusDone')
                                  : t('cms.responses.statusArchived')
                            }
                            sx={{ fontSize: '0.7rem', fontWeight: 700 }}
                          />
                        </Box>

                        <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary' }}>
                          {[item.email, item.telefono, new Date(item.created_at).toLocaleString(dateLocale)]
                            .filter(Boolean)
                            .join(' · ')}
                        </Typography>

                        {item.mensaje && (
                          <Typography
                            sx={{
                              fontSize: '0.85rem',
                              color: 'text.primary',
                              mt: 0.65,
                              display: '-webkit-box',
                              WebkitLineClamp: 2,
                              WebkitBoxOrient: 'vertical',
                              overflow: 'hidden',
                            }}
                          >
                            {item.mensaje}
                          </Typography>
                        )}
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0 }}>
                        <Tooltip title={t('cms.responses.viewDetail')}>
                          <IconButton size="small" onClick={() => setSelectedItem(item)}>
                            <VisibilityOutlinedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        {item.estado !== 'atendido' && (
                          <Tooltip title={t('cms.responses.markDone')}>
                            <IconButton
                              size="small"
                              color="success"
                              onClick={() => void handleStatusChange(item, 'atendido')}
                            >
                              <MarkEmailReadRoundedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                        {item.estado !== 'archivado' && (
                          <Tooltip title={t('cms.responses.archive')}>
                            <IconButton
                              size="small"
                              onClick={() => void handleStatusChange(item, 'archivado')}
                            >
                              <ArchiveOutlinedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        )}
                        <Tooltip title={t('common.delete')}>
                          <IconButton size="small" color="error" onClick={() => setDeleteTarget(item)}>
                            <DeleteOutlineRoundedIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>
                    {idx < filteredResponses.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </Card>
            )}
          </>
        )}

        <Dialog open={Boolean(selectedItem)} onClose={() => setSelectedItem(null)} maxWidth="sm" fullWidth>
          {selectedItem && (
            <>
              <DialogTitle sx={{ fontWeight: 800 }}>{selectedItem.nombre}</DialogTitle>
              <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
                {selectedItem.email && (
                  <Typography sx={{ fontSize: '0.9rem' }}>
                    <strong>{t('common.email')}:</strong> {selectedItem.email}
                  </Typography>
                )}
                {selectedItem.telefono && (
                  <Typography sx={{ fontSize: '0.9rem' }}>
                    <strong>{t('cms.fields.phone1')}:</strong> {selectedItem.telefono}
                  </Typography>
                )}
                {selectedItem.servicio && (
                  <Typography sx={{ fontSize: '0.9rem' }}>
                    <strong>{t('cms.responses.serviceLabel')}:</strong> {selectedItem.servicio}
                  </Typography>
                )}
                {selectedItem.asiste !== null && (
                  <Typography sx={{ fontSize: '0.9rem' }}>
                    <strong>{t('cms.responses.attendanceLabel')}:</strong>{' '}
                    {selectedItem.asiste
                      ? `${t('cms.responses.attending')} (${selectedItem.acompanantes || 1})`
                      : t('cms.responses.notAttending')}
                  </Typography>
                )}
                {selectedItem.mensaje && (
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: alpha(theme.palette.text.primary, 0.04),
                      whiteSpace: 'pre-wrap',
                      fontSize: '0.92rem',
                    }}
                  >
                    {selectedItem.mensaje}
                  </Box>
                )}
              </DialogContent>
              <DialogActions sx={{ px: 3, py: 2 }}>
                {selectedItem.estado !== 'atendido' && (
                  <Button
                    variant="contained"
                    color="success"
                    onClick={() => void handleStatusChange(selectedItem, 'atendido')}
                  >
                    {t('cms.responses.markDone')}
                  </Button>
                )}
                <Button onClick={() => setSelectedItem(null)}>{t('common.close')}</Button>
              </DialogActions>
            </>
          )}
        </Dialog>

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => !deleting && setDeleteTarget(null)}
          onConfirm={() => void handleDelete()}
          title={t('cms.responses.deleteTitle')}
          description={t('cms.responses.deleteDescription')}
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
