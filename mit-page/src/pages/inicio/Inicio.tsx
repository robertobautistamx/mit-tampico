import React from 'react';
import { Box, Typography } from '@mui/material';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import Background from '../../components/background/background';
import { navigateToSection } from '../../utils/navigation';

const Inicio: React.FC = () => {
  const { t } = useAppTranslation();

  return (
    <Box
      component="section"
      id="inicio"
      sx={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#090D16',
        overflow: 'hidden',
        px: { xs: 2.5, sm: 5, md: 8 },
        py: { xs: 14, md: 18 },
        color: '#F8FAFC',
      }}
    >
      <Background />

      <Box
        sx={{
          position: 'relative',
          zIndex: 5,
          maxWidth: 920,
          width: '100%',
          mx: 'auto',
          textAlign: { xs: 'left', md: 'center' },
          display: 'flex',
          flexDirection: 'column',
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'center',
          gap: 3,
        }}
      >
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.25,
            px: { xs: 0, md: 2.5 },
            py: { xs: 0, md: 0.9 },
            bgcolor: { xs: 'transparent', md: 'rgba(15, 23, 42, 0.65)' },
            backdropFilter: { xs: 'none', md: 'blur(12px)' },
            color: { xs: '#38BDF8', md: '#60A5FA' },
            borderRadius: 50,
            fontSize: '0.8rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            border: { xs: 'none', md: '1px solid rgba(59, 130, 246, 0.3)' },
          }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              bgcolor: '#60A5FA',
              boxShadow: '0 0 10px #60A5FA',
            }}
          />
          <span>{t('hero.badge')}</span>
        </Box>

        <Typography
          component="h1"
          sx={{
            fontSize: { xs: '2.5rem', sm: '3.4rem', md: '4.2rem' },
            fontWeight: 900,
            lineHeight: 1.16,
            letterSpacing: '-0.03em',
            color: '#FFFFFF',
          }}
        >
          {t('hero.titleMain')}
          <br />
          <Box
            component="span"
            sx={{
              backgroundImage: 'linear-gradient(90deg, #FFFFFF 0%, #60A5FA 60%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block',
              pb: '0.12em',
            }}
          >
            {t('hero.titleHighlight')}
          </Box>
        </Typography>

        <Typography
          sx={{
            fontSize: { xs: '1rem', md: '1.15rem' },
            color: '#CBD5E1',
            maxWidth: 680,
            lineHeight: 1.7,
            fontWeight: 400,
          }}
        >
          {t('hero.subtitle')}
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            flexWrap: 'wrap',
            justifyContent: { xs: 'flex-start', md: 'center' },
            alignItems: { xs: 'stretch', sm: 'center' },
            mt: 1,
            width: { xs: '100%', sm: 'auto' },
          }}
        >
          <Button
            href="#servicios"
            variant="primary"
            onClick={(e) => navigateToSection(e, 'servicios')}
          >
            {t('hero.servicesBtn')}
          </Button>
          <Button
            href="#contacto"
            variant="outline"
            onClick={(e) => navigateToSection(e, 'contacto')}
          >
            {t('hero.contactBtn')}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Inicio;
