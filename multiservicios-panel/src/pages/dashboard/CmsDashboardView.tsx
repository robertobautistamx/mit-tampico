import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import TimerOutlinedIcon from '@mui/icons-material/TimerOutlined';
import { useNavigate } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { useLogin } from '../../hooks/useLogin';
import { useWorkspace } from '../../hooks/useWorkspace';
import {
  ContentSectionRecord,
  FormResponseRecord,
  getDaysUntilExpiration,
  isProjectExpired,
  MediaRecord,
} from '../../interfaces/cms/cms';
import {
  fetchFormResponses,
  fetchProjectMedia,
  fetchProjectSections,
} from '../../services/cmsService';
import {
  CategoryDistributionChart,
  StockStatusChart,
} from '../../components/charts/DashboardCharts';

const CmsDashboardView: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const { user, isSuperAdmin } = useLogin();
  const { activeProject, loading: loadingProjects } = useWorkspace();

  const [sections, setSections] = useState<ContentSectionRecord[]>([]);
  const [media, setMedia] = useState<MediaRecord[]>([]);
  const [responses, setResponses] = useState<FormResponseRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const userName = useMemo(() => {
    const fullName = user?.nombre || user?.email || t('common.userFallback');
    return fullName.split(' ')[0];
  }, [user, t]);

  useEffect(() => {
    if (!activeProject) {
      setSections([]);
      setMedia([]);
      setResponses([]);
      return;
    }

    let cancelled = false;
    setLoading(true);

    Promise.all([
      fetchProjectSections(activeProject.id),
      fetchProjectMedia(activeProject.id),
      fetchFormResponses(activeProject.id),
    ])
      .then(([secRows, medRows, respRows]) => {
        if (cancelled) return;
        setSections(secRows);
        setMedia(medRows);
        setResponses(respRows);
      })
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeProject]);

  const isInvitation = activeProject?.tipo === 'invitacion';
  const expired = isProjectExpired(activeProject);
  const daysLeft = getDaysUntilExpiration(activeProject);

  const mediaBySection = useMemo(() => {
    const map = new Map<string, number>();
    media.forEach((m) => {
      map.set(m.seccion, (map.get(m.seccion) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([nombre, cantidad]) => ({
        nombre: nombre.charAt(0).toUpperCase() + nombre.slice(1),
        cantidad,
      }))
      .sort((a, b) => b.cantidad - a.cantidad);
  }, [media]);

  const responseStatusData = useMemo(() => {
    if (isInvitation) {
      const attending = responses.filter((r) => r.asiste === true).length;
      const declined = responses.filter((r) => r.asiste === false).length;
      const pending = responses.filter((r) => r.asiste === null).length;
      return [
        { name: t('cms.responses.attending'), value: attending, color: '#10b981' },
        { name: t('cms.responses.notAttending'), value: declined, color: '#ef4444' },
        { name: t('cms.responses.statusNew'), value: pending, color: '#3b82f6' },
      ].filter((d) => d.value > 0);
    }

    return [
      {
        name: t('cms.responses.statusNew'),
        value: responses.filter((r) => r.estado === 'nuevo').length,
        color: '#2563eb',
      },
      {
        name: t('cms.responses.statusDone'),
        value: responses.filter((r) => r.estado === 'atendido').length,
        color: '#10b981',
      },
      {
        name: t('cms.responses.statusArchived'),
        value: responses.filter((r) => r.estado === 'archivado').length,
        color: '#94a3b8',
      },
    ].filter((d) => d.value > 0);
  }, [responses, isInvitation, t]);

  const visibleSections = sections.filter((s) => s.visible).length;
  const unreadCount = responses.filter((r) => r.estado === 'nuevo').length;
  const confirmedGuests = responses
    .filter((r) => r.asiste === true)
    .reduce((sum, r) => sum + Math.max(1, r.acompanantes || 1), 0);

  const cardSx = {
    borderRadius: 3,
    border: `1px solid ${theme.palette.divider}`,
    height: '100%',
  };

  if (loadingProjects || loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1, minHeight: 320 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, flex: 1 }}>
      <Container maxWidth="xl" disableGutters>
        <Card
          elevation={0}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
            borderRadius: 3,
            px: { xs: 2.5, md: 4 },
            py: 3,
            border: `1px solid ${theme.palette.divider}`,
            background:
              theme.palette.mode === 'dark'
                ? 'linear-gradient(135deg, rgba(30, 58, 138, 0.35) 0%, rgba(15, 23, 42, 0.8) 100%)'
                : 'linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)',
          }}
        >
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5, color: 'text.primary' }}>
              {t('dashboard.welcome', { name: userName })}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontWeight: 500, fontSize: '0.98rem' }}>
              {activeProject ? activeProject.nombre : t('dashboard.subtitle')}
            </Typography>
          </Box>
          {activeProject && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip
                label={
                  isInvitation ? t('cms.projectTypeInvitation') : t('cms.projectTypeLanding')
                }
                color="primary"
                variant="outlined"
                sx={{ fontWeight: 700 }}
              />
              <Chip
                label={
                  expired
                    ? t('cms.statusExpired')
                    : activeProject.activo
                      ? t('common.active')
                      : t('cms.statusPaused')
                }
                color={expired ? 'error' : activeProject.activo ? 'success' : 'default'}
                sx={{ fontWeight: 700 }}
              />
            </Box>
          )}
        </Card>

        {!activeProject ? (
          <Alert
            severity="info"
            sx={{ borderRadius: 3 }}
            action={
              isSuperAdmin ? (
                <Button color="inherit" size="small" onClick={() => navigate('/sitios')}>
                  {t('cms.dashboard.manageSitesBtn')}
                </Button>
              ) : undefined
            }
          >
            {t('cms.noActiveProject')}
          </Alert>
        ) : (
          <>
            {isInvitation && expired && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
                {t('cms.dashboard.expiredBanner')}
              </Alert>
            )}

            {isInvitation && !expired && daysLeft !== null && daysLeft <= 7 && (
              <Alert severity="warning" sx={{ mb: 3, borderRadius: 3 }}>
                {t('cms.dashboard.expiringSoonBanner', { days: daysLeft })}
              </Alert>
            )}

            <Box sx={{ display: 'flex', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                disableElevation
                startIcon={<EditNoteRoundedIcon />}
                onClick={() => navigate('/contenido')}
                sx={{ borderRadius: 2, fontWeight: 600 }}
              >
                {t('cms.dashboard.editTextsBtn')}
              </Button>
              <Button
                variant="contained"
                color="secondary"
                disableElevation
                startIcon={<PhotoLibraryOutlinedIcon />}
                onClick={() => navigate('/medios')}
                sx={{ borderRadius: 2, fontWeight: 600 }}
              >
                {t('cms.dashboard.manageImagesBtn')}
              </Button>
              <Button
                variant="contained"
                color="success"
                disableElevation
                startIcon={isInvitation ? <EventAvailableRoundedIcon /> : <MailOutlineRoundedIcon />}
                onClick={() => navigate('/respuestas')}
                sx={{ borderRadius: 2, fontWeight: 600, color: '#ffffff' }}
              >
                {isInvitation ? t('cms.dashboard.viewRsvpBtn') : t('cms.dashboard.viewInboxBtn')}
              </Button>
              {isSuperAdmin && (
                <Button
                  variant="outlined"
                  startIcon={<LanguageRoundedIcon />}
                  onClick={() => navigate('/sitios')}
                  sx={{ borderRadius: 2, fontWeight: 600 }}
                >
                  {t('cms.dashboard.manageSitesBtn')}
                </Button>
              )}
            </Box>

            <Grid container spacing={2.5} sx={{ mb: 3 }}>
              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={0} sx={cardSx}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: alpha(theme.palette.primary.main, 0.12),
                        color: 'primary.main',
                        mr: 2,
                      }}
                    >
                      <EditNoteRoundedIcon />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                        {t('cms.dashboard.kpiSections')}
                      </Typography>
                      <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
                        {visibleSections}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={0} sx={cardSx}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: alpha(theme.palette.secondary.main, 0.12),
                        color: 'secondary.main',
                        mr: 2,
                      }}
                    >
                      <PhotoLibraryOutlinedIcon />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                        {t('cms.dashboard.kpiImages')}
                      </Typography>
                      <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
                        {media.length}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={0} sx={cardSx}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: alpha(theme.palette.success.main, 0.12),
                        color: 'success.main',
                        mr: 2,
                      }}
                    >
                      {isInvitation ? <EventAvailableRoundedIcon /> : <MailOutlineRoundedIcon />}
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                        {isInvitation ? t('cms.dashboard.kpiConfirmedGuests') : t('cms.dashboard.kpiMessages')}
                      </Typography>
                      <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
                        {isInvitation ? confirmedGuests : responses.length}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>

              <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                <Card elevation={0} sx={cardSx}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center', p: 2.5 }}>
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: alpha(theme.palette.warning.main, 0.12),
                        color: 'warning.main',
                        mr: 2,
                      }}
                    >
                      <TimerOutlinedIcon />
                    </Box>
                    <Box>
                      <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase' }}>
                        {isInvitation ? t('cms.dashboard.kpiDaysLeft') : t('cms.dashboard.kpiUnread')}
                      </Typography>
                      <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
                        {isInvitation
                          ? daysLeft !== null
                            ? Math.max(0, daysLeft)
                            : t('cms.dashboard.kpiPermanent')
                          : unreadCount}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>

            <Grid container spacing={2.5}>
              <Grid size={{ xs: 12, md: 7 }}>
                <CategoryDistributionChart
                  data={mediaBySection}
                  totalProducts={media.length}
                  title={t('cms.dashboard.chartMediaBySection')}
                  subtitle={t('cms.media.subtitle')}
                  emptyMessage={t('cms.media.empty')}
                  countLabel={t('menu.medios').toLowerCase()}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 5 }}>
                <StockStatusChart
                  data={responseStatusData}
                  title={
                    isInvitation
                      ? t('cms.dashboard.chartRsvpStatus')
                      : t('cms.dashboard.chartResponsesStatus')
                  }
                  subtitle={
                    isInvitation ? t('cms.responses.rsvpSubtitle') : t('cms.responses.inboxSubtitle')
                  }
                  emptyMessage={t('cms.dashboard.noResponsesYet')}
                />
              </Grid>
            </Grid>
          </>
        )}
      </Container>
    </Box>
  );
};

export default CmsDashboardView;
