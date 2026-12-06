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
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import ScheduleOutlinedIcon from '@mui/icons-material/ScheduleOutlined';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import FormTextField from '../../components/form/FormTextField';
import Reveal, { TextMaskReveal } from '../../components/motion/Reveal';
import { WhatsAppIcon } from '../../components/icons/SocialIcons';
import { enviarContacto } from '../../services/contactoService';
import { navigateToSection } from '../../utils/navigation';
import { CONTACT_INFO, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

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
    if (!formData.nombre.trim() || !formData.email.trim() || !formData.telefono.trim()) {
      return;
    }
    if (!formData.aceptado) {
      setErrorMessage(t('contact.privacyRequiredError'));
      setStatus('error');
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
        py: { xs: 10, md: 14 },
        background: 'linear-gradient(180deg, #FFFFFF 0%, #EEF3F9 100%)',
        borderTop: `1px solid ${MIT_COLORS.border}`,
        color: MIT_COLORS.ink,
        scrollMarginTop: '76px',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
        <Reveal>
          <Grid container spacing={{ xs: 5, lg: 7 }} sx={{ alignItems: 'flex-start' }}>
            {/* Direct Institutional Channels Column */}
            <Grid size={{ xs: 12, lg: 5.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box aria-hidden="true" sx={{ width: 24, height: 2, bgcolor: MIT_COLORS.crimson }} />
                <Typography
                  component="span"
                  sx={{ fontSize: '0.84rem', fontWeight: 600, color: MIT_COLORS.cobalt }}
                >
                  {t('contact.badge')}
                </Typography>
              </Box>

              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2rem', md: '2.9rem' },
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  color: MIT_COLORS.ink,
                  mb: 4,
                  textWrap: 'balance',
                }}
              >
                <TextMaskReveal>{t('contact.title')}</TextMaskReveal>
              </Typography>

              <Box
                sx={{
                  borderTop: `1px solid ${MIT_COLORS.borderStrong}`,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box
                  sx={{
                    py: 2.25,
                    borderBottom: `1px solid ${MIT_COLORS.border}`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                  }}
                >
                  <PhoneOutlinedIcon
                    aria-hidden="true"
                    sx={{ color: MIT_COLORS.cobalt, fontSize: 22, mt: 0.25, flexShrink: 0 }}
                  />
                  <Box>
                    <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: MIT_COLORS.slate, mb: 0.5 }}>
                      {t('footer.phoneLabel')}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1, sm: 2.5 } }}>
                      <Link
                        href={CONTACT_INFO.phone1Href}
                        underline="hover"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontWeight: 600,
                          fontSize: '1.02rem',
                          color: MIT_COLORS.ink,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {CONTACT_INFO.phone1Display}
                      </Link>
                      <Link
                        href={CONTACT_INFO.phone2Href}
                        underline="hover"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontWeight: 600,
                          fontSize: '1.02rem',
                          color: MIT_COLORS.ink,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        {CONTACT_INFO.phone2Display}
                      </Link>
                    </Box>
                  </Box>
                </Box>

                <Box
                  sx={{
                    py: 2.25,
                    borderBottom: `1px solid ${MIT_COLORS.border}`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                  }}
                >
                  <MailOutlineRoundedIcon
                    aria-hidden="true"
                    sx={{ color: MIT_COLORS.cobalt, fontSize: 22, mt: 0.25, flexShrink: 0 }}
                  />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: MIT_COLORS.slate, mb: 0.5 }}>
                      {t('footer.emailLabel')}
                    </Typography>
                    <Link
                      href={`mailto:${CONTACT_INFO.email}`}
                      underline="hover"
                      sx={{
                        fontFamily: MIT_FONTS.body,
                        fontWeight: 600,
                        fontSize: '0.98rem',
                        color: MIT_COLORS.ink,
                        wordBreak: 'break-word',
                      }}
                    >
                      {CONTACT_INFO.email}
                    </Link>
                  </Box>
                </Box>

                <Box
                  sx={{
                    py: 2.25,
                    borderBottom: `1px solid ${MIT_COLORS.border}`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                  }}
                >
                  <ScheduleOutlinedIcon
                    aria-hidden="true"
                    sx={{ color: MIT_COLORS.cobalt, fontSize: 22, mt: 0.25, flexShrink: 0 }}
                  />
                  <Box>
                    <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: MIT_COLORS.slate, mb: 0.5 }}>
                      {t('footer.scheduleLabel')}
                    </Typography>
                    <Typography sx={{ fontSize: '0.96rem', color: MIT_COLORS.ink, fontWeight: 500 }}>
                      {t('footer.scheduleValue')}
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    py: 2.25,
                    borderBottom: `1px solid ${MIT_COLORS.border}`,
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2,
                  }}
                >
                  <PlaceOutlinedIcon
                    aria-hidden="true"
                    sx={{ color: MIT_COLORS.crimson, fontSize: 22, mt: 0.25, flexShrink: 0 }}
                  />
                  <Box>
                    <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: MIT_COLORS.slate, mb: 0.5 }}>
                      {t('footer.addressLabel')}
                    </Typography>
                    <Typography sx={{ fontSize: '0.96rem', color: MIT_COLORS.ink, fontWeight: 500 }}>
                      {t('footer.addressValue')}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ mt: 3.5 }}>
                <Link
                  href={CONTACT_INFO.phone1Wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  underline="none"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1.25,
                    px: 2.5,
                    py: 1.25,
                    borderRadius: '4px',
                    bgcolor: MIT_COLORS.navy,
                    color: MIT_COLORS.white,
                    fontFamily: MIT_FONTS.display,
                    fontWeight: 600,
                    fontSize: '0.92rem',
                    transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                    '&:hover': {
                      bgcolor: MIT_COLORS.whatsapp,
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  <WhatsAppIcon />
                  <span>{t('contact.whatsAppBtn')}</span>
                </Link>
              </Box>
            </Grid>

            {/* Clean Architectural Form Panel */}
            <Grid size={{ xs: 12, lg: 6.5 }}>
              <Paper
                elevation={0}
                sx={{
                  bgcolor: MIT_COLORS.white,
                  border: `1px solid ${MIT_COLORS.border}`,
                  borderTop: `3px solid ${MIT_COLORS.navy}`,
                  borderRadius: '4px',
                  p: { xs: 3, sm: 4.5 },
                  boxShadow: '0 24px 54px -22px rgba(6, 30, 56, 0.16)',
                }}
              >
                <Typography
                  component="h3"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: MIT_COLORS.ink,
                    mb: 3,
                  }}
                >
                  {t('contact.formHeading')}
                </Typography>

                <Box
                  component="form"
                  onSubmit={handleSubmit}
                  sx={{ display: 'flex', flexDirection: 'column', gap: 2.25 }}
                >
                  <Box aria-live="polite">
                    {status === 'success' && (
                      <Alert severity="success" sx={{ borderRadius: '4px' }}>
                        {t('contact.successAlert')}
                      </Alert>
                    )}
                    {status === 'error' && (
                      <Alert severity="error" sx={{ borderRadius: '4px' }}>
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
                    value={formData.nombre}
                    disabled={status === 'submitting'}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  />

                  <Grid container spacing={2.25}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormTextField
                        name="email"
                        autoComplete="email"
                        label={t('contact.emailLabel')}
                        placeholder={t('contact.emailPlaceholder')}
                        type="email"
                        required
                        slotProps={{ htmlInput: { spellCheck: false, inputMode: 'email' } }}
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
                        slotProps={{ htmlInput: { inputMode: 'tel' } }}
                        value={formData.telefono}
                        disabled={status === 'submitting'}
                        onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                      />
                    </Grid>
                  </Grid>

                  <FormTextField
                    name="mensaje"
                    autoComplete="off"
                    label={t('contact.messageLabel')}
                    placeholder={t('contact.messagePlaceholder')}
                    multiline
                    minRows={4}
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
                        *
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
        </Reveal>
      </Container>
    </Box>
  );
};

export default Contact;
