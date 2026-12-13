import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  Snackbar,
  Switch,
  Tab,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded';
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import CelebrationRoundedIcon from '@mui/icons-material/CelebrationRounded';
import EventBusyRoundedIcon from '@mui/icons-material/EventBusyRounded';
import { useNavigate } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { isSupabaseConfigured } from '../../config/supabase';
import { useWorkspace } from '../../hooks/useWorkspace';
import {
  getDaysUntilExpiration,
  isProjectExpired,
  ProjectRecord,
  ProjectType,
} from '../../interfaces/cms/cms';
import {
  createProject,
  deleteProject,
  normalizeSlug,
  updateProject,
} from '../../services/cmsService';
import FormDialog from '../../components/dialogs/FormDialog';
import ConfirmDialog from '../../components/dialogs/ConfirmDialog';
import StyledTextField from '../../components/inputs/StyledTextField';
import PrimaryActionButton from '../../components/actions/PrimaryActionButton';
import RefreshActionButton from '../../components/actions/RefreshActionButton';

interface SiteFormState {
  nombre: string;
  slug: string;
  tipo: ProjectType;
  dominio: string;
  email_destino: string;
  activo: boolean;
  fecha_evento: string;
  expira_en: string;
  catalogo: boolean;
}

const EMPTY_FORM: SiteFormState = {
  nombre: '',
  slug: '',
  tipo: 'landing',
  dominio: '',
  email_destino: '',
  activo: true,
  fecha_evento: '',
  expira_en: '',
  catalogo: false,
};

function toDateInputValue(iso: string | null): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

function addDaysToDateInput(dateStr: string, days: number): string {
  const base = dateStr ? new Date(`${dateStr}T12:00:00Z`) : new Date();
  if (Number.isNaN(base.getTime())) return '';
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

export default function SitesPage() {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const { projects, activeProject, loading, error, selectProject, refreshProjects } = useWorkspace();

  const [filterType, setFilterType] = useState<'all' | ProjectType>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSite, setEditingSite] = useState<ProjectRecord | null>(null);
  const [form, setForm] = useState<SiteFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{ open: boolean; type: 'success' | 'error'; message: string }>({
    open: false,
    type: 'success',
    message: '',
  });

  const filteredProjects = useMemo(() => {
    if (filterType === 'all') return projects;
    return projects.filter((p) => p.tipo === filterType);
  }, [projects, filterType]);

  const openCreate = () => {
    setEditingSite(null);
    setForm(EMPTY_FORM);
    setDialogOpen(true);
  };

  const openEdit = (site: ProjectRecord) => {
    setEditingSite(site);
    setForm({
      nombre: site.nombre,
      slug: site.slug,
      tipo: site.tipo,
      dominio: site.dominio || '',
      email_destino: site.email_destino || '',
      activo: site.activo,
      fecha_evento: toDateInputValue(site.fecha_evento),
      expira_en: toDateInputValue(site.expira_en),
      catalogo: Boolean(site.modulos?.catalogo),
    });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    const trimmedName = form.nombre.trim();
    const cleanSlug = normalizeSlug(form.slug || trimmedName);
    if (!trimmedName || !cleanSlug) {
      setFeedback({ open: true, type: 'error', message: t('cms.sites.requiredNameSlug') });
      return;
    }

    setSaving(true);
    try {
      const payload = {
        nombre: trimmedName,
        slug: cleanSlug,
        tipo: form.tipo,
        dominio: form.dominio.trim() || null,
        email_destino: form.email_destino.trim() || null,
        activo: form.activo,
        fecha_evento: form.tipo === 'invitacion' && form.fecha_evento ? `${form.fecha_evento}T12:00:00Z` : null,
        expira_en: form.expira_en ? `${form.expira_en}T23:59:59Z` : null,
        modulos: {
          secciones: true,
          medios: true,
          formularios: true,
          catalogo: form.catalogo,
        },
      };

      if (editingSite) {
        await updateProject(editingSite.id, payload);
        setFeedback({ open: true, type: 'success', message: t('cms.sites.updatedSuccess') });
      } else {
        const created = await createProject(payload);
        selectProject(created.id);
        setFeedback({ open: true, type: 'success', message: t('cms.sites.createdSuccess') });
      }
      setDialogOpen(false);
      await refreshProjects();
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.sites.saveError'),
      });
    } finally {
      setSaving(false);
    }
  };

  const handleQuickToggleActive = async (site: ProjectRecord) => {
    try {
      await updateProject(site.id, { activo: !site.activo });
      await refreshProjects();
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.sites.saveError'),
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProject(deleteTarget.id);
      setDeleteTarget(null);
      await refreshProjects();
      setFeedback({ open: true, type: 'success', message: t('cms.sites.deletedSuccess') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.sites.deleteError'),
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
            <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
              {t('cms.sites.title')}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '0.92rem', mt: 0.4 }}>
              {t('cms.sites.subtitle')}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.25 }}>
            <RefreshActionButton onClick={() => void refreshProjects()} disabled={!isSupabaseConfigured} />
            <PrimaryActionButton
              onClick={openCreate}
              disabled={!isSupabaseConfigured}
              label={t('cms.sites.newButton')}
              icon={<AddRoundedIcon />}
            />
          </Box>
        </Box>

        {!isSupabaseConfigured && (
          <Alert severity="info" sx={{ mb: 3, borderRadius: 2.5 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.9rem', mb: 0.35 }}>
              {t('cms.setupBannerTitle')}
            </Typography>
            <Typography sx={{ fontSize: '0.84rem' }}>{t('cms.setupBannerDesc')}</Typography>
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2.5 }}>
            {error}
          </Alert>
        )}

        <Tabs
          value={filterType}
          onChange={(_e, val: 'all' | ProjectType) => setFilterType(val)}
          sx={{ mb: 3, borderBottom: `1px solid ${theme.palette.divider}` }}
        >
          <Tab value="all" label={`${t('cms.sites.filterAll')} (${projects.length})`} />
          <Tab
            value="landing"
            label={`${t('cms.sites.filterLandings')} (${projects.filter((p) => p.tipo === 'landing').length})`}
          />
          <Tab
            value="invitacion"
            label={`${t('cms.sites.filterInvitations')} (${projects.filter((p) => p.tipo === 'invitacion').length})`}
          />
        </Tabs>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : filteredProjects.length === 0 ? (
          <Card elevation={0} sx={{ borderRadius: 3, border: `1px dashed ${theme.palette.divider}` }}>
            <CardContent sx={{ py: 6, textAlign: 'center' }}>
              <Typography sx={{ color: 'text.secondary', mb: 2 }}>{t('cms.sites.empty')}</Typography>
              {isSupabaseConfigured && (
                <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={openCreate}>
                  {t('cms.sites.newButton')}
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={2.5}>
            {filteredProjects.map((site) => {
              const expired = isProjectExpired(site);
              const daysLeft = getDaysUntilExpiration(site);
              const isSelected = activeProject?.id === site.id;
              const isInv = site.tipo === 'invitacion';

              return (
                <Grid key={site.id} size={{ xs: 12, md: 6, lg: 4 }}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: 3,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      border: `1px solid ${
                        isSelected ? theme.palette.primary.main : theme.palette.divider
                      }`,
                      boxShadow: isSelected
                        ? `0 0 0 1px ${alpha(theme.palette.primary.main, 0.35)}`
                        : 'none',
                    }}
                  >
                    <CardContent sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1, mb: 1.5 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
                          <Box
                            sx={{
                              width: 40,
                              height: 40,
                              borderRadius: 2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              bgcolor: alpha(
                                isInv ? theme.palette.secondary.main : theme.palette.primary.main,
                                0.12,
                              ),
                              color: isInv ? 'secondary.main' : 'primary.main',
                            }}
                          >
                            {isInv ? <CelebrationRoundedIcon /> : <LanguageRoundedIcon />}
                          </Box>
                          <Box sx={{ minWidth: 0 }}>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                fontSize: '1rem',
                                color: 'text.primary',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {site.nombre}
                            </Typography>
                            <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>
                              /{site.slug}
                            </Typography>
                          </Box>
                        </Box>

                        <Chip
                          size="small"
                          label={
                            expired
                              ? t('cms.statusExpired')
                              : site.activo
                                ? t('common.active')
                                : t('cms.statusPaused')
                          }
                          color={expired ? 'error' : site.activo ? 'success' : 'default'}
                          sx={{ fontWeight: 700, fontSize: '0.72rem' }}
                        />
                      </Box>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                        <Chip
                          size="small"
                          variant="outlined"
                          label={isInv ? t('cms.projectTypeInvitation') : t('cms.projectTypeLanding')}
                          sx={{ fontSize: '0.72rem', fontWeight: 600 }}
                        />
                        {site.modulos?.catalogo && (
                          <Chip
                            size="small"
                            variant="outlined"
                            color="primary"
                            label={t('menu.catalogo')}
                            sx={{ fontSize: '0.72rem', fontWeight: 600 }}
                          />
                        )}
                      </Box>

                      {site.dominio && (
                        <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary', mb: 0.75 }}>
                          {site.dominio}
                        </Typography>
                      )}

                      {isInv && daysLeft !== null && (
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.75,
                            px: 1.25,
                            py: 0.75,
                            borderRadius: 2,
                            bgcolor: alpha(
                              expired || daysLeft <= 2
                                ? theme.palette.error.main
                                : theme.palette.warning.main,
                              0.1,
                            ),
                            color: expired || daysLeft <= 2 ? 'error.main' : 'warning.main',
                            mb: 2,
                          }}
                        >
                          <EventBusyRoundedIcon sx={{ fontSize: 16 }} />
                          <Typography sx={{ fontSize: '0.76rem', fontWeight: 700 }}>
                            {expired
                              ? t('cms.sites.expiredNotice')
                              : t('cms.sites.daysRemaining', { days: daysLeft })}
                          </Typography>
                        </Box>
                      )}

                      <Box
                        sx={{
                          mt: 'auto',
                          pt: 1.5,
                          borderTop: `1px solid ${theme.palette.divider}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 1,
                        }}
                      >
                        <Button
                          size="small"
                          variant={isSelected ? 'contained' : 'outlined'}
                          disableElevation
                          endIcon={<OpenInNewRoundedIcon sx={{ fontSize: 15 }} />}
                          onClick={() => {
                            selectProject(site.id);
                            navigate('/contenido');
                          }}
                          sx={{ borderRadius: 2, fontSize: '0.78rem' }}
                        >
                          {t('cms.sites.manageBtn')}
                        </Button>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}>
                          <Tooltip title={site.activo ? t('cms.sites.disconnect') : t('cms.sites.activate')}>
                            <Switch
                              size="small"
                              checked={site.activo}
                              onChange={() => void handleQuickToggleActive(site)}
                            />
                          </Tooltip>
                          <Tooltip title={t('common.edit')}>
                            <IconButton size="small" onClick={() => openEdit(site)}>
                              <EditRoundedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title={t('common.delete')}>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => setDeleteTarget(site)}
                            >
                              <DeleteOutlineRoundedIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        )}

        <FormDialog
          open={dialogOpen}
          onClose={() => !saving && setDialogOpen(false)}
          onSubmit={() => void handleSave()}
          title={editingSite ? t('cms.sites.editTitle') : t('cms.sites.createTitle')}
          subtitle={t('cms.sites.dialogSubtitle')}
          submitLabel={editingSite ? t('common.update') : t('common.create')}
          loading={saving}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <StyledTextField
              label={t('cms.sites.nameLabel')}
              required
              value={form.nombre}
              onChange={(e) => {
                const nextName = e.target.value;
                setForm((prev) => ({
                  ...prev,
                  nombre: nextName,
                  slug: editingSite ? prev.slug : normalizeSlug(nextName),
                }));
              }}
            />

            <StyledTextField
              label={t('cms.sites.slugLabel')}
              required
              value={form.slug}
              onChange={(e) => setForm((prev) => ({ ...prev, slug: normalizeSlug(e.target.value) }))}
            />

            <StyledTextField
              select
              label={t('cms.sites.typeLabel')}
              value={form.tipo}
              disabled={Boolean(editingSite)}
              onChange={(e) => {
                const nextType = e.target.value as ProjectType;
                setForm((prev) => ({
                  ...prev,
                  tipo: nextType,
                  expira_en:
                    nextType === 'invitacion' && !prev.expira_en
                      ? addDaysToDateInput('', 14)
                      : prev.expira_en,
                }));
              }}
            >
              <MenuItem value="landing">{t('cms.projectTypeLanding')}</MenuItem>
              <MenuItem value="invitacion">{t('cms.projectTypeInvitation')}</MenuItem>
            </StyledTextField>

            <StyledTextField
              label={t('cms.sites.domainLabel')}
              placeholder="https://cliente.com"
              value={form.dominio}
              onChange={(e) => setForm((prev) => ({ ...prev, dominio: e.target.value }))}
            />

            <StyledTextField
              label={t('cms.sites.destEmailLabel')}
              type="email"
              value={form.email_destino}
              onChange={(e) => setForm((prev) => ({ ...prev, email_destino: e.target.value }))}
            />

            {form.tipo === 'invitacion' && (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <StyledTextField
                  label={t('cms.sites.eventDateLabel')}
                  type="date"
                  slotProps={{ inputLabel: { shrink: true } }}
                  value={form.fecha_evento}
                  onChange={(e) => {
                    const nextEvent = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      fecha_evento: nextEvent,
                      expira_en: nextEvent ? addDaysToDateInput(nextEvent, 7) : prev.expira_en,
                    }));
                  }}
                />
                <StyledTextField
                  label={t('cms.sites.expiresAtLabel')}
                  type="date"
                  slotProps={{ inputLabel: { shrink: true } }}
                  helperText={t('cms.sites.expiresHelper')}
                  value={form.expira_en}
                  onChange={(e) => setForm((prev) => ({ ...prev, expira_en: e.target.value }))}
                />
              </Box>
            )}

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.activo}
                    onChange={(e) => setForm((prev) => ({ ...prev, activo: e.target.checked }))}
                  />
                }
                label={t('cms.sites.activeToggle')}
              />
              {form.tipo === 'landing' && (
                <FormControlLabel
                  control={
                    <Switch
                      checked={form.catalogo}
                      onChange={(e) => setForm((prev) => ({ ...prev, catalogo: e.target.checked }))}
                    />
                  }
                  label={t('cms.sites.enableCatalogToggle')}
                />
              )}
            </Box>
          </Box>
        </FormDialog>

        <ConfirmDialog
          open={Boolean(deleteTarget)}
          onClose={() => !deleting && setDeleteTarget(null)}
          onConfirm={() => void handleDelete()}
          title={t('cms.sites.deleteTitle')}
          description={t('cms.sites.deleteDescription', { name: deleteTarget?.nombre || '' })}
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
