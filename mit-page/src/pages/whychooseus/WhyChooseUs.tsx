import React from 'react';
import { Box, Card as MuiCard, Container, Grid, Typography } from '@mui/material';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import EngineeringRoundedIcon from '@mui/icons-material/EngineeringRounded';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import { useAppTranslation } from '../../i18n/translate';

const WhyChooseUs: React.FC = () => {
  const { t } = useAppTranslation();

  const features = [
    {
      title: t('whyChooseUs.f1Title'),
      description: t('whyChooseUs.f1Desc'),
      icon: <VerifiedRoundedIcon sx={{ color: '#2563EB', fontSize: 26 }} />,
    },
    {
      title: t('whyChooseUs.f2Title'),
      description: t('whyChooseUs.f2Desc'),
      icon: <BoltRoundedIcon sx={{ color: '#2563EB', fontSize: 26 }} />,
    },
    {
      title: t('whyChooseUs.f3Title'),
      description: t('whyChooseUs.f3Desc'),
      icon: <EngineeringRoundedIcon sx={{ color: '#2563EB', fontSize: 26 }} />,
    },
    {
      title: t('whyChooseUs.f4Title'),
      description: t('whyChooseUs.f4Desc'),
      icon: <SupportAgentRoundedIcon sx={{ color: '#2563EB', fontSize: 26 }} />,
    },
  ];

  return (
    <Box
      component="section"
      id="por-que-elegirnos"
      sx={{
        position: 'relative',
        background: 'linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 50%, #E2E8F0 100%)',
        py: { xs: 9, md: 12 },
        px: 2,
        color: '#0F172A',
        overflow: 'hidden',
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        sx={{
          position: 'absolute',
          top: -1,
          left: 0,
          width: '100%',
          height: { xs: 30, md: 48 },
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <polygon points="0,0 720,50 1440,0" fill="#FFFFFF" />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Box
            component="span"
            sx={{
              display: 'inline-block',
              px: 2,
              py: 0.75,
              bgcolor: 'rgba(37, 99, 235, 0.08)',
              color: '#2563EB',
              borderRadius: 5,
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              border: '1px solid rgba(37, 99, 235, 0.2)',
              mb: 1.5,
            }}
          >
            {t('whyChooseUs.badge')}
          </Box>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.75rem' },
              fontWeight: 900,
              color: '#0F172A',
              letterSpacing: '-0.02em',
            }}
          >
            {t('whyChooseUs.titlePre')}{' '}
            <Box
              component="span"
              sx={{
                backgroundImage: 'linear-gradient(90deg, #1E40AF 0%, #2563EB 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t('whyChooseUs.titleHighlight')}
            </Box>
          </Typography>
        </Box>

        <Grid container spacing={2.5}>
          {features.map((item, idx) => (
            <Grid key={idx} size={{ xs: 12, sm: 6, md: 3 }}>
              <MuiCard
                elevation={0}
                sx={{
                  bgcolor: '#FFFFFF',
                  p: 3,
                  height: '100%',
                  borderRadius: 4,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 4px 20px rgba(15, 23, 42, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 1.75,
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    borderColor: 'rgba(37, 99, 235, 0.35)',
                    boxShadow: '0 12px 28px rgba(37, 99, 235, 0.12)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 3,
                    bgcolor: 'rgba(37, 99, 235, 0.08)',
                    border: '1px solid rgba(37, 99, 235, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography sx={{ fontSize: '1.05rem', fontWeight: 700, color: '#0F172A', mb: 0.75 }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.55 }}>
                    {item.description}
                  </Typography>
                </Box>
              </MuiCard>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box
        component="svg"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        sx={{
          position: 'absolute',
          bottom: -1,
          left: 0,
          width: '100%',
          height: { xs: 30, md: 48 },
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <polygon points="0,50 720,0 1440,50 1440,60 0,60" fill="#FFFFFF" />
      </Box>
    </Box>
  );
};

export default WhyChooseUs;
