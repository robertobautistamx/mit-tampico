import React, { useState } from 'react';
import {
  Alert,
  Box,
  Checkbox,
  Container,
  FormControlLabel,
  Grid,
  Link,
  Paper,
  Typography,
} from '@mui/material';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import FormTextField from '../../components/form/FormTextField';
import { enviarContacto } from '../../services/contactoService';
import { navigateToSection } from '../../utils/navigation';

const Contact: React.FC = () => {
  const { t } = useAppTranslation();
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mensaje: '',
    aceptado: false,
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.nombre || !formData.email || !formData.telefono || !formData.aceptado) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      await enviarContacto({
        nombre: formData.nombre,
        email: formData.email,
        telefono: formData.telefono,
        mensaje: formData.mensaje,
      });

      setStatus('success');
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        mensaje: '',
        aceptado: false,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : t('contact.errorFallback');
      setErrorMessage(message);
      setStatus('error');
    }
  };

  return (
    <Box
      component="section"
      id="contacto"
      sx={{
        position: 'relative',
        py: { xs: 9, md: 13 },
        px: 2,
        background: 'linear-gradient(135deg, #1E3A8A 0%, #172554 100%)',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
                textAlign: { xs: 'center', md: 'left' },
                alignItems: { xs: 'center', md: 'flex-start' },
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '0.95rem', md: '1.05rem' },
                  fontWeight: 600,
                  color: '#60A5FA',
                  maxWidth: 500,
                }}
              >
                {t('contact.badge')}
              </Typography>
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: '1.9rem', md: '2.5rem' },
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: '#FFFFFF',
                }}
              >
                {t('contact.title')}
              </Typography>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Paper
              elevation={12}
              sx={{
                bgcolor: '#FFFFFF',
                borderRadius: 5,
                p: { xs: 3, sm: 5 },
                maxWidth: 550,
                mx: 'auto',
              }}
            >
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}
              >
                {status === 'success' && (
                  <Alert severity="success" sx={{ borderRadius: 2 }}>
                    {t('contact.successAlert')}
                  </Alert>
                )}
                {status === 'error' && (
                  <Alert severity="error" sx={{ borderRadius: 2 }}>
                    {errorMessage || t('contact.errorFallback')}
                  </Alert>
                )}

                <FormTextField
                  label={t('contact.nameLabel')}
                  placeholder={t('contact.namePlaceholder')}
                  type="text"
                  required
                  value={formData.nombre}
                  disabled={status === 'submitting'}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />

                <FormTextField
                  label={t('contact.emailLabel')}
                  placeholder={t('contact.emailPlaceholder')}
                  type="email"
                  required
                  value={formData.email}
                  disabled={status === 'submitting'}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />

                <FormTextField
                  label={t('contact.phoneLabel')}
                  placeholder={t('contact.phonePlaceholder')}
                  type="tel"
                  required
                  value={formData.telefono}
                  disabled={status === 'submitting'}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                />

                <FormTextField
                  label={t('contact.messageLabel')}
                  placeholder={t('contact.messagePlaceholder')}
                  multiline
                  minRows={4}
                  value={formData.mensaje}
                  disabled={status === 'submitting'}
                  onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                />

                <FormControlLabel
                  control={
                    <Checkbox
                      required
                      checked={formData.aceptado}
                      disabled={status === 'submitting'}
                      onChange={(e) => setFormData({ ...formData, aceptado: e.target.checked })}
                      color="primary"
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.86rem', color: '#64748B' }}>
                      {t('contact.privacyPrefix')}{' '}
                      <Link
                        href="#privacidad"
                        onClick={(e) => navigateToSection(e, 'privacidad')}
                        sx={{ color: '#2563EB', fontWeight: 600 }}
                      >
                        {t('contact.privacyLink')}
                      </Link>
                    </Typography>
                  }
                />

                <Button
                  variant="primary"
                  type="submit"
                  disabled={status === 'submitting'}
                  sx={{ width: '100%', py: 1.5, mt: 0.5 }}
                >
                  {status === 'submitting' ? t('contact.sending') : t('contact.submit')}
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
