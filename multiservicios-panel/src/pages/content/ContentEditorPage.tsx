import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  FormControlLabel,
  Grid,
  Snackbar,
  Switch,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import { alpha, useTheme } from '@mui/material/styles';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { isSupabaseConfigured } from '../../config/supabase';
import { useWorkspace } from '../../hooks/useWorkspace';
import {
  ContentSectionRecord,
  getTemplatesForProjectType,
  SectionFields,
} from '../../interfaces/cms/cms';
import { fetchProjectSections, saveContentSection } from '../../services/cmsService';
import StyledTextField from '../../components/inputs/StyledTextField';
import PrimaryActionButton from '../../components/actions/PrimaryActionButton';
import RefreshActionButton from '../../components/actions/RefreshActionButton';
import { FlagIcon, SupportedLang } from '../../components/common/LanguageSelect';

export default function ContentEditorPage() {
  const { t } = useTranslation();
  const theme = useTheme();
  const { activeProject } = useWorkspace();

  const [sections, setSections] = useState<ContentSectionRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [editLang, setEditLang] = useState<SupportedLang>('es');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftVisible, setDraftVisible] = useState(true);
  const [draftFields, setDraftFields] = useState<SectionFields>({});
  const [feedback, setFeedback] = useState<{ open: boolean; type: 'success' | 'error'; message: string }>({
    open: false,
    type: 'success',
    message: '',
  });

  const templates = useMemo(
    () => getTemplatesForProjectType(activeProject?.tipo || 'landing'),
    [activeProject?.tipo],
  );

  const loadSections = useCallback(async () => {
    if (!isSupabaseConfigured || !activeProject) {
      setSections([]);
      return;
    }
    setLoading(true);
    try {
      const rows = await fetchProjectSections(activeProject.id);
      setSections(rows);
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.content.loadError'),
      });
    } finally {
      setLoading(false);
    }
  }, [activeProject, t]);

  useEffect(() => {
    setActiveTab(0);
    void loadSections();
  }, [loadSections]);

  const currentTemplate = templates[activeTab] ?? templates[0];

  useEffect(() => {
    if (!currentTemplate) return;
    const existing = sections.find((s) => s.clave_seccion === currentTemplate.clave_seccion);
    setDraftTitle(existing?.titulo || currentTemplate.titulo);
    setDraftVisible(existing ? existing.visible : true);
    setDraftFields({
      ...currentTemplate.defaultCampos,
      ...(existing?.campos || {}),
    });
  }, [currentTemplate, sections]);

  const handleSave = async () => {
    if (!activeProject || !currentTemplate) return;
    setSaving(true);
    try {
      const saved = await saveContentSection({
        proyecto_id: activeProject.id,
        clave_seccion: currentTemplate.clave_seccion,
        titulo: draftTitle || currentTemplate.titulo,
        orden: currentTemplate.orden,
        visible: draftVisible,
        campos: draftFields,
      });

      setSections((prev) => {
        const exists = prev.some((s) => s.clave_seccion === saved.clave_seccion);
        return exists
          ? prev.map((s) => (s.clave_seccion === saved.clave_seccion ? saved : s))
          : [...prev, saved];
      });
      setFeedback({ open: true, type: 'success', message: t('cms.content.savedSuccess') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('cms.content.saveError'),
      });
    } finally {
      setSaving(false);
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
                {t('cms.content.title')}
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
              {t('cms.content.subtitle')}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 1.25 }}>
            <RefreshActionButton
              onClick={() => void loadSections()}
              disabled={!isSupabaseConfigured || !activeProject}
            />
            <PrimaryActionButton
              onClick={() => void handleSave()}
              disabled={!isSupabaseConfigured || !activeProject || saving}
              label={saving ? t('common.saving') : t('cms.content.saveSection')}
              icon={<SaveRoundedIcon />}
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
        ) : loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Card elevation={0} sx={{ borderRadius: 3, border: `1px solid ${theme.palette.divider}` }}>
            <Box sx={{ borderBottom: `1px solid ${theme.palette.divider}`, px: { xs: 1, sm: 2.5 } }}>
              <Tabs
                value={activeTab}
                onChange={(_e, idx: number) => setActiveTab(idx)}
                variant="scrollable"
                scrollButtons="auto"
              >
                {templates.map((tpl) => {
                  const row = sections.find((s) => s.clave_seccion === tpl.clave_seccion);
                  return (
                    <Tab
                      key={tpl.clave_seccion}
                      label={row?.titulo || tpl.titulo}
                      sx={{ fontWeight: 600 }}
                    />
                  );
                })}
              </Tabs>
            </Box>

            <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 2,
                  mb: 3,
                  pb: 2,
                  borderBottom: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Box>
                  <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', color: 'text.primary' }}>
                    {draftTitle}
                  </Typography>
                  <Typography sx={{ fontSize: '0.82rem', color: 'text.secondary' }}>
                    {editLang === 'en' ? t('cms.content.englishHint') : t('cms.content.sectionHint')}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                  <Box
                    role="group"
                    aria-label={t('cms.content.editLangLabel')}
                    sx={{
                      display: 'inline-grid',
                      gridTemplateColumns: '1fr 1fr',
                      p: 0.35,
                      borderRadius: '10px',
                      bgcolor: alpha(
                        theme.palette.text.primary,
                        theme.palette.mode === 'dark' ? 0.06 : 0.04,
                      ),
                      border: `1px solid ${theme.palette.divider}`,
                    }}
                  >
                    {(
                      [
                        { code: 'es' as const, country: 'mx' as const, label: 'Español' },
                        { code: 'en' as const, country: 'us' as const, label: 'English' },
                      ]
                    ).map((langOpt) => {
                      const active = editLang === langOpt.code;
                      return (
                        <Box
                          key={langOpt.code}
                          component="button"
                          type="button"
                          aria-pressed={active}
                          onClick={() => setEditLang(langOpt.code)}
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 0.8,
                            px: 1.4,
                            py: 0.65,
                            border: 0,
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            bgcolor: active ? theme.palette.background.paper : 'transparent',
                            color: active
                              ? theme.palette.primary.main
                              : theme.palette.text.secondary,
                            boxShadow: active ? '0 1px 4px rgba(6, 30, 56, 0.12)' : 'none',
                            transition: 'background-color 150ms ease, color 150ms ease',
                          }}
                        >
                          <FlagIcon country={langOpt.country} compact />
                          <span>{langOpt.label}</span>
                        </Box>
                      );
                    })}
                  </Box>

                  <FormControlLabel
                    control={
                      <Switch
                        checked={draftVisible}
                        onChange={(e) => setDraftVisible(e.target.checked)}
                      />
                    }
                    label={t('cms.content.visibleLabel')}
                    sx={{ mr: 0 }}
                  />
                </Box>
              </Box>

              <Grid container spacing={2.25}>
                {currentTemplate.fields.map((field) => {
                  const isShared = Boolean(field.sharedAcrossLanguages);
                  const storageKey =
                    editLang === 'en' && !isShared ? `${field.key}_en` : field.key;
                  const spanishRef = draftFields[field.key]?.trim();
                  const helperText =
                    editLang === 'en'
                      ? isShared
                        ? t('cms.content.sharedFieldHint')
                        : spanishRef
                          ? `${t('cms.content.esReferencePrefix')} ${
                              spanishRef.length > 90 ? `${spanishRef.slice(0, 90)}…` : spanishRef
                            }`
                          : undefined
                      : undefined;

                  return (
                    <Grid key={storageKey} size={{ xs: 12, md: field.multiline ? 12 : 6 }}>
                      <StyledTextField
                        label={
                          editLang === 'en' && !isShared
                            ? `${t(field.labelKey, { defaultValue: field.key })} (EN)`
                            : t(field.labelKey, { defaultValue: field.key })
                        }
                        multiline={field.multiline}
                        rows={field.rows}
                        value={draftFields[storageKey] ?? ''}
                        helperText={helperText}
                        onChange={(e) =>
                          setDraftFields((prev) => ({
                            ...prev,
                            [storageKey]: e.target.value,
                          }))
                        }
                      />
                    </Grid>
                  );
                })}
              </Grid>
            </CardContent>
          </Card>
        )}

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
