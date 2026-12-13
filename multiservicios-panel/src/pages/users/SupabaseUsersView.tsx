import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Container,
  FormControlLabel,
  MenuItem,
  Snackbar,
  Switch,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import SimpleDataTable, { TableColumn } from '../../components/table/table';
import TableActionButtons from '../../components/actions/TableActionButtons';
import FormDialog from '../../components/dialogs/FormDialog';
import StyledTextField from '../../components/inputs/StyledTextField';
import RefreshActionButton from '../../components/actions/RefreshActionButton';
import { ProfileRecord } from '../../interfaces/cms/cms';
import { fetchClientProfiles, updateClientProfile } from '../../services/cmsService';
import { useWorkspace } from '../../hooks/useWorkspace';

interface ProfileTableRow extends Omit<ProfileRecord, 'id'> {
  id: number;
  profileId: string;
}

export default function SupabaseUsersView() {
  const { t, i18n } = useTranslation();
  const { projects } = useWorkspace();

  const [profiles, setProfiles] = useState<ProfileRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [editing, setEditing] = useState<ProfileRecord | null>(null);
  const [nombre, setNombre] = useState('');
  const [rol, setRol] = useState<'superadmin' | 'cliente'>('cliente');
  const [proyectoId, setProyectoId] = useState<string>('');
  const [activo, setActivo] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ open: boolean; type: 'success' | 'error'; message: string }>({
    open: false,
    type: 'success',
    message: '',
  });

  const dateLocale = i18n.language.startsWith('en') ? 'en-US' : 'es-MX';

  const loadProfiles = useCallback(async () => {
    setLoading(true);
    try {
      const list = await fetchClientProfiles();
      setProfiles(list);
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('users.saveError'),
      });
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void loadProfiles();
  }, [loadProfiles]);

  const projectMap = useMemo(() => {
    const map = new Map<string, string>();
    projects.forEach((p) => map.set(p.id, p.nombre));
    return map;
  }, [projects]);

  const tableRows: ProfileTableRow[] = useMemo(
    () =>
      profiles.map((p, idx) => ({
        id: idx + 1,
        profileId: p.id,
        nombre: p.nombre,
        email: p.email,
        rol: p.rol,
        proyecto_id: p.proyecto_id,
        activo: p.activo,
        created_at: p.created_at,
      })),
    [profiles],
  );

  const openEdit = (row: ProfileTableRow) => {
    const original = profiles.find((p) => p.id === row.profileId);
    if (!original) return;
    setEditing(original);
    setNombre(original.nombre);
    setRol(original.rol);
    setProyectoId(original.proyecto_id || '');
    setActivo(original.activo);
  };

  const handleSave = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const updated = await updateClientProfile(editing.id, {
        nombre: nombre.trim(),
        rol,
        proyecto_id: rol === 'superadmin' ? null : proyectoId || null,
        activo,
      });
      setProfiles((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
      setEditing(null);
      setFeedback({ open: true, type: 'success', message: t('users.updatedSuccess') });
    } catch (err: unknown) {
      setFeedback({
        open: true,
        type: 'error',
        message: err instanceof Error ? err.message : t('users.saveError'),
      });
    } finally {
      setSaving(false);
    }
  };

  const columns: TableColumn<ProfileTableRow>[] = useMemo(
    () => [
      {
        key: 'nombre',
        label: t('common.name'),
        render: (row) => row.nombre,
      },
      {
        key: 'email',
        label: t('common.email'),
        render: (row) => row.email,
      },
      {
        key: 'rol',
        label: t('common.role'),
        render: (row) => (
          <Chip
            size="small"
            color={row.rol === 'superadmin' ? 'primary' : 'default'}
            label={row.rol === 'superadmin' ? t('common.superadmin') : t('common.client')}
            sx={{ fontWeight: 700 }}
          />
        ),
      },
      {
        key: 'proyecto_id',
        label: t('cms.activeProjectLabel'),
        render: (row) =>
          row.rol === 'superadmin'
            ? t('cms.sites.filterAll')
            : row.proyecto_id
              ? projectMap.get(row.proyecto_id) || row.proyecto_id
              : '—',
      },
      {
        key: 'activo',
        label: t('common.status'),
        render: (row) => (
          <Chip
            size="small"
            color={row.activo ? 'success' : 'error'}
            label={row.activo ? t('common.active') : t('common.inactive')}
            sx={{ fontWeight: 700 }}
          />
        ),
      },
      {
        key: 'created_at',
        label: t('common.createdAt'),
        render: (row) => new Date(row.created_at).toLocaleDateString(dateLocale),
      },
    ],
    [t, projectMap, dateLocale],
  );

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
              {t('menu.lista_usuarios')}
            </Typography>
            <Typography sx={{ color: 'text.secondary', fontSize: '0.88rem', mt: 0.4 }}>
              {t('cms.usersHint')}
            </Typography>
          </Box>
          <RefreshActionButton onClick={() => void loadProfiles()} loading={loading} />
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress />
          </Box>
        ) : (
          <SimpleDataTable
            columns={columns}
            rows={tableRows}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={(_e, nextPage) => setPage(nextPage)}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            showSelection={false}
            emptyMessage={t('users.empty')}
            renderActions={(row) => (
              <TableActionButtons
                actions={[
                  {
                    key: 'edit',
                    label: t('common.edit'),
                    icon: <EditIcon fontSize="small" />,
                    onClick: () => openEdit(row),
                    color: 'primary',
                  },
                ]}
              />
            )}
          />
        )}

        <FormDialog
          open={Boolean(editing)}
          onClose={() => !saving && setEditing(null)}
          onSubmit={() => void handleSave()}
          title={t('users.editTitle')}
          subtitle={editing?.email || ''}
          submitLabel={t('common.update')}
          loading={saving}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <StyledTextField
              label={t('users.fullNameLabel')}
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
            <StyledTextField
              select
              label={t('users.roleLabel')}
              value={rol}
              onChange={(e) => setRol(e.target.value as 'superadmin' | 'cliente')}
            >
              <MenuItem value="cliente">{t('common.client')}</MenuItem>
              <MenuItem value="superadmin">{t('common.superadmin')}</MenuItem>
            </StyledTextField>
            {rol === 'cliente' && (
              <StyledTextField
                select
                label={t('cms.activeProjectLabel')}
                value={proyectoId}
                onChange={(e) => setProyectoId(e.target.value)}
              >
                <MenuItem value="">—</MenuItem>
                {projects.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.nombre} ({p.tipo})
                  </MenuItem>
                ))}
              </StyledTextField>
            )}
            <FormControlLabel
              control={<Switch checked={activo} onChange={(e) => setActivo(e.target.checked)} />}
              label={t('common.active')}
            />
          </Box>
        </FormDialog>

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
