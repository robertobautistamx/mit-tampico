import React, { useEffect, useRef, useState } from 'react';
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
import { useCmsContent } from '../../context/CmsContext';
import Button from '../../components/buttons/Button';
import FormTextField from '../../components/form/FormTextField';
import GeometricAccent from '../../components/visuals/GeometricAccent';
import SectionTransition from '../../components/visuals/SectionTransition';
import Reveal, { TextMaskReveal } from '../../components/motion/Reveal';
import { WhatsAppIcon } from '../../components/icons/SocialIcons';
import { CONTACT_LIMITS, enviarContacto } from '../../services/contactoService';
import { navigateToSection } from '../../utils/navigation';
import {
  CONTACT_INFO,
  MIT_COLORS,
  MIT_FONTS,
  MIT_MOTION,
  MIT_RADII,
  MIT_SHADOWS,
} from '../../theme/tokens';

type ServiceOptionValue = '' | 'refrigeracion' | 'electricidad' | 'sistemas';

const Contact: React.FC = () => {
  const { t } = useAppTranslation();
  const { contactOverrides } = useCmsContent();
  const whatsappUrl = contactOverrides.whatsappUrl || CONTACT_INFO.phone1Wa;
  const [formData, setFormData] = useState<{
    nombre: string;
    email: string;
    telefono: string;
    servicio: ServiceOptionValue;
    mensaje: string;
    aceptado: boolean;
    botcheck: boolean;
  }>({
    nombre: '',
    email: '',
    telefono: '',
    servicio: '',
    mensaje: '',
    aceptado: false,
    botcheck: false,
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const abortControllerRef = useRef<AbortController | null>(null);

  const serviceOptions: { value: Exclude<ServiceOptionValue, ''>; label: string }[] = [
    { value: 'refrigeracion', label: t('header.refrigeracion') },
    { value: 'electricidad', label: t('header.electricidad') },
    { value: 'sistemas', label: t('header.sistemas') },
  ];

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = formData.nombre.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.telefono.trim();
    const trimmedMessage = formData.mensaje.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      return;
    }
    if (!formData.servicio) {
      setErrorMessage(t('contact.serviceRequiredError'));
      setStatus('error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage(t('apiErrors.CONTACT_EMAIL_INVALID'));
      setStatus('error');
      return;
    }
    if (!formData.aceptado) {
      setErrorMessage(t('contact.privacyRequiredError'));
      setStatus('error');
      return;
    }

    const selectedServiceLabel =
      serviceOptions.find((opt) => opt.value === formData.servicio)?.label ?? formData.servicio;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus('submitting');
    setErrorMessage('');

    try {
      await enviarContacto(
        {
          nombre: trimmedName,
          email: trimmedEmail,
          telefono: trimmedPhone,
          servicio: selectedServiceLabel,
          mensaje: trimmedMessage.slice(0, CONTACT_LIMITS.mensaje),
          botcheck: formData.botcheck,
        },
        controller.signal,
      );

      setStatus('success');
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        servicio: '',
        mensaje: '',
        aceptado: false,
        botcheck: false,
      });
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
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
        overflow: 'hidden',
        pt: { xs: 6.5, md: 13 },
        pb: { xs: 9.5, md: 15.5 },
        bgcolor: MIT_COLORS.mineral,
        backgroundImage: 'linear-gradient(155deg, #F4F7FB 0%, #EAF1F9 100%)',
        borderTop: `1px solid ${MIT_COLORS.border}`,
        color: MIT_COLORS.ink,
        scrollMarginTop: '76px',
      }}
    >
      <GeometricAccent
        variant="orbital"
        strokeColor="rgba(0, 87, 184, 0.08)"
        accentColor="rgba(0, 87, 184, 0.24)"
        sx={{ bottom: -120, left: -120, display: { xs: 'none', md: 'block' } }}
      />
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.25, sm: 4, md: 5 } }}>
        <Grid container spacing={{ xs: 3.5, lg: 8 }} sx={{ alignItems: 'center' }}>
          {/* Clean Editorial Invitation + Direct WhatsApp CTA (Full Directory Lives in Footer) */}
          <Grid size={{ xs: 12, lg: 5.2 }}>
            <Reveal offsetY={22}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '1.95rem', sm: '2.65rem', md: '3.2rem' },
                  fontWeight: 800,
                  lineHeight: 1.07,
                  letterSpacing: '-0.035em',
                  color: MIT_COLORS.navy,
                  maxWidth: '17ch',
                  mb: { xs: 1.75, md: 2.5 },
                  textWrap: 'balance',
                }}
              >
                <TextMaskReveal>{t('contact.title')}</TextMaskReveal>
              </Typography>

              <Typography
                sx={{
                  color: MIT_COLORS.slate,
                  fontSize: { xs: '0.98rem', md: '1.08rem' },
                  lineHeight: 1.7,
                  maxWidth: '44ch',
                  textWrap: 'pretty',
                  mb: { xs: 2.75, md: 4.25 },
                }}
              >
                {t('contact.badge')}
              </Typography>

              <Link
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                underline="none"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  px: 3,
                  py: { xs: 1.25, md: 1.4 },
                  borderRadius: MIT_RADII.sm,
                  bgcolor: MIT_COLORS.navy,
                  color: MIT_COLORS.white,
                  fontFamily: MIT_FONTS.display,
                  fontWeight: 600,
                  fontSize: '0.94rem',
                  transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, box-shadow ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                  '&:hover': {
                    bgcolor: MIT_COLORS.whatsapp,
                    boxShadow: MIT_SHADOWS.buttonHover,
                  },
                }}
              >
                <WhatsAppIcon />
                <span>{t('contact.whatsAppBtn')}</span>
              </Link>
            </Reveal>
          </Grid>

          {/* Clean White Form Panel */}
          <Grid size={{ xs: 12, lg: 6.8 }}>
            <Reveal delayMs={120} offsetY={26}>
              <Paper
                elevation={0}
                sx={{
                  bgcolor: MIT_COLORS.white,
                  border: `1px solid ${MIT_COLORS.border}`,
                  borderRadius: MIT_RADII.md,
                  p: { xs: 2.5, sm: 4.5, md: 5 },
                  boxShadow: MIT_SHADOWS.surface,
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '1.25rem', sm: '1.48rem' },
                    fontWeight: 800,
                    letterSpacing: '-0.025em',
                    color: MIT_COLORS.navy,
                    mb: { xs: 2.5, md: 3.25 },
                  }}
                >
                  {t('contact.formHeading')}
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit}
                  sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 1.85, sm: 2.25 } }}
                >
                  {/* Anti-spam honeypot field (invisible to real users & screen readers) */}
                  <Box
                    component="input"
                    type="checkbox"
                    name="botcheck"
                    aria-hidden="true"
                    tabIndex={-1}
                    autoComplete="off"
                    checked={formData.botcheck}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setFormData({ ...formData, botcheck: e.target.checked })
                    }
                    sx={{
                      position: 'absolute',
                      left: '-9999px',
                      width: 1,
                      height: 1,
                      opacity: 0,
                      pointerEvents: 'none',
                    }}
                  />
                  <Box aria-live="polite">
                    {status === 'success' && (
                      <Alert severity="success" sx={{ borderRadius: MIT_RADII.sm }}>
                        {t('contact.successAlert')}
                      </Alert>
                    )}
                    {status === 'error' && (
                      <Alert severity="error" sx={{ borderRadius: MIT_RADII.sm }}>
                        {errorMessage || t('contact.errorFallback')}
                      </Alert>
                    )}
                  </Box>

                  <FormTextField
                    name="nombre"
                    autoComplete="name"
                    label={t('contact.nameLabel')}
                    placeholder={t('contact.namePlaceholder')}
                    type="text"
                    required
                    slotProps={{ htmlInput: { maxLength: CONTACT_LIMITS.nombre } }}
                    value={formData.nombre}
                    disabled={status === 'submitting'}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  />

                  <Grid container spacing={{ xs: 1.85, sm: 2.25 }}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormTextField
                        name="email"
                        autoComplete="email"
                        label={t('contact.emailLabel')}
                        placeholder={t('contact.emailPlaceholder')}
                        type="email"
                        required
                        slotProps={{
                          htmlInput: {
                            spellCheck: false,
                            inputMode: 'email',
                            maxLength: CONTACT_LIMITS.email,
                          },
                        }}
                        value={formData.email}
                        disabled={status === 'submitting'}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormTextField
                        name="telefono"
                        autoComplete="tel"
                        label={t('contact.phoneLabel')}
                        placeholder={t('contact.phonePlaceholder')}
                        type="tel"
                        required
                        slotProps={{
                          htmlInput: {
                            inputMode: 'tel',
                            maxLength: CONTACT_LIMITS.telefono,
                          },
                        }}
                        value={formData.telefono}
                        disabled={status === 'submitting'}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      />
                    </Grid>
                  </Grid>

                  <FormTextField
                    select
                    name="servicio"
                    label={t('contact.serviceLabel')}
                    required
                    value={formData.servicio}
                    disabled={status === 'submitting'}
                    onChange={(e) =>
                      setFormData({ ...formData, servicio: e.target.value as ServiceOptionValue })
                    }
                    slotProps={{
                      select: {
                        native: true,
                      },
                      inputLabel: {
                        shrink: true,
                      },
                    }}
                    sx={{
                      '& select': {
                        color: formData.servicio ? MIT_COLORS.ink : MIT_COLORS.slateLight,
                        cursor: 'pointer',
                      },
                      '& option': {
                        color: MIT_COLORS.ink,
                        backgroundColor: MIT_COLORS.white,
                      },
                    }}
                  >
                    <option value="" disabled>
                      {t('contact.servicePlaceholder')}
                    </option>
                    {serviceOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </FormTextField>

                  <FormTextField
                    name="mensaje"
                    autoComplete="off"
                    label={t('contact.messageLabel')}
                    placeholder={t('contact.messagePlaceholder')}
                    multiline
                    minRows={3}
                    slotProps={{ htmlInput: { maxLength: CONTACT_LIMITS.mensaje - 60 } }}
                    value={formData.mensaje}
                    disabled={status === 'submitting'}
                    onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                  />

                  <FormControlLabel
                    required={false}
                    sx={{ alignItems: 'flex-start', mr: 0 }}
                    control={
                      <Checkbox
                        required
                        checked={formData.aceptado}
                        disabled={status === 'submitting'}
                        onChange={(e) => setFormData({ ...formData, aceptado: e.target.checked })}
                        sx={{
                          pt: 0.25,
                          color: MIT_COLORS.slate,
                          '&.Mui-checked': { color: MIT_COLORS.cobalt },
                        }}
                      />
                    }
                    label={
                      <Typography
                        component="span"
                        sx={{ fontSize: '0.86rem', color: MIT_COLORS.slate, lineHeight: 1.5 }}
                      >
                        {t('contact.privacyPrefix')}{' '}
                        <Link
                          href="#privacidad"
                          onClick={(e) => navigateToSection(e, 'privacidad')}
                          sx={{ color: MIT_COLORS.cobalt, fontWeight: 600 }}
                        >
                          {t('contact.privacyLink')}
                        </Link>{' '}
                        {t('contact.termsConnector')}{' '}
                        <Link
                          href="#terminos"
                          onClick={(e) => navigateToSection(e, 'terminos')}
                          sx={{ color: MIT_COLORS.cobalt, fontWeight: 600 }}
                        >
                          {t('contact.termsLink')}
                        </Link>{' '}
                        *
                      </Typography>
                    }
                  />

                  <Button
                    variant="primary"
                    type="submit"
                    disabled={status === 'submitting'}
                    sx={{ width: '100%', py: { xs: 1.4, sm: 1.55 }, mt: 0.25 }}
                  >
                    {status === 'submitting' ? t('contact.sending') : t('contact.submit')}
                  </Button>
                </Box>
              </Paper>
            </Reveal>
          </Grid>
        </Grid>
      </Container>
      <SectionTransition
        variant="footerCrown"
        position="bottom"
        fill={MIT_COLORS.navyDeep}
        accentFill="rgba(0, 87, 184, 0.1)"
        strokeColor="rgba(59, 147, 255, 0.32)"
      />
    </Box>
  );
};

export default Contact;
