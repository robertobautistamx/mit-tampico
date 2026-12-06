import React from 'react';
import { Box, Container, Grid, Link, Typography } from '@mui/material';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import { useAppTranslation } from '../../i18n/translate';
import Card, { CardColorScheme } from '../../components/card/Card';
import { navigateToSection } from '../../utils/navigation';

interface ServiceOverviewItem {
  id: string;
  hash: string;
  title: string;
  colorScheme: CardColorScheme;
  icon: React.ReactNode;
  badge: string;
  image: string;
  tags: string[];
  description: string;
}

const Services: React.FC = () => {
  const { t } = useAppTranslation();

  const servicesData: ServiceOverviewItem[] = [
    {
      id: 'refrigeracion',
      hash: 'servicio-refrigeracion',
      title: t('services.refTitle'),
      colorScheme: 'cyan',
      icon: <AcUnitRoundedIcon sx={{ fontSize: 28 }} />,
      badge: t('services.refBadge'),
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop',
      tags: [t('services.refTag1'), t('services.refTag2'), t('services.refTag3')],
      description: t('services.refDesc'),
    },
    {
      id: 'sistemas-informaticos',
      hash: 'servicio-sistemas',
      title: t('services.sisTitle'),
      colorScheme: 'purple',
      icon: <ComputerRoundedIcon sx={{ fontSize: 28 }} />,
      badge: t('services.sisBadge'),
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
      tags: [t('services.sisTag1'), t('services.sisTag2'), t('services.sisTag3')],
      description: t('services.sisDesc'),
    },
    {
      id: 'electricidad',
      hash: 'servicio-electricidad',
      title: t('services.elecTitle'),
      colorScheme: 'amber',
      icon: <BoltRoundedIcon sx={{ fontSize: 28 }} />,
      badge: t('services.elecBadge'),
      image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800&auto=format&fit=crop',
      tags: [t('services.elecTag1'), t('services.elecTag2'), t('services.elecTag3')],
      description: t('services.elecDesc'),
    },
  ];

  return (
    <Box
      component="section"
      id="servicios"
      sx={{
        py: { xs: 9, md: 13 },
        px: 2,
        background: 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 40%, #F1F5F9 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 7 }}>
          <Box
            component="span"
            sx={{
              display: 'inline-block',
              px: 2.5,
              py: 0.85,
              bgcolor: '#FFFFFF',
              color: '#2563EB',
              borderRadius: 5,
              fontSize: '0.82rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              boxShadow: '0 4px 14px rgba(37, 99, 235, 0.08)',
              border: '1px solid rgba(37, 99, 235, 0.12)',
              mb: 2,
            }}
          >
            {t('services.badge')}
          </Box>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: '2rem', md: '2.5rem' },
              fontWeight: 800,
              color: '#0F172A',
              letterSpacing: '-0.02em',
            }}
          >
            {t('services.title')}
          </Typography>
        </Box>

        <Grid container spacing={3.5}>
          {servicesData.map((service) => (
            <Grid key={service.id} size={{ xs: 12, md: 4 }}>
              <Link
                href={`#${service.hash}`}
                onClick={(e) => navigateToSection(e, service.hash)}
                underline="none"
                sx={{ display: 'block', height: '100%' }}
              >
                <Card
                  id={service.id}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  colorScheme={service.colorScheme}
                  image={service.image}
                  badge={service.badge}
                  tags={service.tags}
                />
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Services;
