import React from 'react';
import { Box, Container, Grid, Paper, Typography } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import { navigateToSection } from '../../utils/navigation';

export interface ServiceDetailLayoutProps {
  heroBgUrl: string;
  heroPre: string;
  heroHighlight: string;
  highlightGradient: string;
  accentColor: string;
  accentSoftBg: string;
  sectionTitle: string;
  sectionDesc: string;
  items: string[];
  ctaGradient: string;
  ctaTitleColor: string;
  ctaDescColor: string;
  ctaTitle: string;
  ctaDesc: string;
  heroExtra?: React.ReactNode;
  sectionExtra?: React.ReactNode;
  ctaExtra?: React.ReactNode;
}

const ServiceDetailLayout: React.FC<ServiceDetailLayoutProps> = ({
  heroBgUrl,
  heroPre,
  heroHighlight,
  highlightGradient,
  accentColor,
  accentSoftBg,
  sectionTitle,
  sectionDesc,
  items,
  ctaGradient,
  ctaTitleColor,
  ctaDescColor,
  ctaTitle,
  ctaDesc,
  heroExtra,
  sectionExtra,
  ctaExtra,
}) => {
  const { t } = useAppTranslation();

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh' }}>
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          minHeight: 260,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          pt: 13,
          pb: 5,
          px: 3,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(15,23,42,0.72), rgba(15,23,42,0.88)), url("${heroBgUrl}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(6px) brightness(0.6)',
            transform: 'scale(1.08)',
            zIndex: 1,
          }}
        />
        <Box
          sx={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            maxWidth: 850,
          }}
        >
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: '1.65rem', md: '2.35rem' },
              fontWeight: 800,
              lineHeight: 1.25,
              color: '#FFFFFF',
            }}
          >
            {heroPre}{' '}
            <Box
              component="span"
              sx={{
                backgroundImage: highlightGradient,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {heroHighlight}
            </Box>
          </Typography>
          {heroExtra}
        </Box>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Box
            component="span"
            sx={{
              display: 'inline-block',
              px: 2,
              py: 0.7,
              bgcolor: accentSoftBg,
              color: accentColor,
              borderRadius: 1,
              fontSize: '0.8rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              mb: 2,
            }}
          >
            {t('common.whatWeDo')}
          </Box>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: '1.85rem', md: '2.45rem' },
              fontWeight: 800,
              color: '#0F172A',
              lineHeight: 1.2,
            }}
          >
            {sectionTitle}
          </Typography>
          <Typography
            sx={{
              color: '#64748B',
              fontSize: '1rem',
              lineHeight: 1.7,
              maxWidth: 580,
              mx: 'auto',
              mt: 2,
            }}
          >
            {sectionDesc}
          </Typography>
          {sectionExtra}
        </Box>

        <Grid container spacing={2}>
          {items.map((srv, idx) => (
            <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
              <Paper
                elevation={0}
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  p: 2.25,
                  height: '100%',
                  bgcolor: '#FFFFFF',
                  borderRadius: 3,
                  border: '1px solid #E2E8F0',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: accentColor,
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 20px rgba(15, 23, 42, 0.06)',
                  },
                }}
              >
                <CheckRoundedIcon sx={{ color: accentColor, fontSize: 22, mt: 0.15, flexShrink: 0 }} />
                <Typography sx={{ fontSize: '0.95rem', color: '#334155', fontWeight: 500, lineHeight: 1.5 }}>
                  {srv}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ background: ctaGradient, py: { xs: 7, md: 10 }, px: 3, textAlign: 'center' }}>
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: '1.65rem', md: '2.2rem' },
            fontWeight: 800,
            color: ctaTitleColor,
            mb: 2,
            lineHeight: 1.2,
          }}
        >
          {ctaTitle}
        </Typography>
        <Typography
          sx={{
            color: ctaDescColor,
            fontSize: '1rem',
            maxWidth: 520,
            mx: 'auto',
            mb: 4,
            lineHeight: 1.7,
          }}
        >
          {ctaDesc}
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="primary"
            href="#contacto"
            onClick={(e) => navigateToSection(e, 'contacto')}
          >
            {t('common.contactNow')}
          </Button>
          {ctaExtra}
        </Box>
      </Box>
    </Box>
  );
};

export default ServiceDetailLayout;
