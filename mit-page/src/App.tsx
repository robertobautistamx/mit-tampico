import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Box, CircularProgress, Link } from '@mui/material';
import Header from './components/header/header';
import Inicio from './pages/inicio/Inicio';
import About from './pages/about/about';
import WhyChooseUs from './pages/whychooseus/WhyChooseUs';
import Services from './pages/services/services';
import Projects from './pages/projects/projects';
import Faq from './pages/faq/Faq';
import Contact from './pages/contact/contact';
import Footer from './components/footer/Footer';
import { isFullPageHash, scrollToSection } from './utils/navigation';
import { useAppTranslation } from './i18n/translate';
import { useCmsContent } from './context/CmsContext';
import { MIT_COLORS } from './theme/tokens';

const ServiceRefrigeracion = lazy(
  () => import('./pages/services/refrigeracion/ServiceRefrigeracion'),
);
const ServiceSistemas = lazy(() => import('./pages/services/sistemas/ServiceSistemas'));
const ServiceElectricidad = lazy(
  () => import('./pages/services/electricidad/ServiceElectricidad'),
);
const PoliticaPrivacidad = lazy(() => import('./pages/privacidad/PoliticaPrivacidad'));
const TerminosCondiciones = lazy(() => import('./pages/terminos/TerminosCondiciones'));

const PageLoader: React.FC = () => (
  <Box
    role="status"
    sx={{
      minHeight: '65vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      bgcolor: MIT_COLORS.mineral,
    }}
  >
    <CircularProgress sx={{ color: MIT_COLORS.cobalt }} />
  </Box>
);

function App() {
  const { t } = useAppTranslation();
  const { hiddenSections } = useCmsContent();
  const [hash, setHash] = useState(() => {
    const currentHash = window.location.hash;
    if (!currentHash || currentHash === '#inicio') {
      return '#inicio';
    }
    return currentHash;
  });

  useEffect(() => {
    if (window.location.hash === '#inicio') {
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const handleHashChange = () => {
      const currentHash = window.location.hash;
      if (!currentHash || currentHash === '#inicio') {
        if (window.location.hash === '#inicio') {
          window.history.replaceState({}, document.title, window.location.pathname);
        }
        setHash('#inicio');
      } else {
        setHash(currentHash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const isAboutFull = hash === '#acerca';
  const isServRefrig = hash === '#servicio-refrigeracion' || hash === '#refrigeracion';
  const isServSistemas =
    hash === '#servicio-sistemas' || hash === '#sistemas-informaticos' || hash === '#sistemas';
  const isServElec = hash === '#servicio-electricidad' || hash === '#electricidad';
  const isPrivacidad = hash === '#privacidad';
  const isTerminos = hash === '#terminos';
  const isFullPage = isFullPageHash(hash);

  useEffect(() => {
    if (isFullPage) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const currentSection = hash.replace('#', '');
    if (currentSection && currentSection !== 'inicio') {
      const timer = setTimeout(() => {
        scrollToSection(currentSection);
      }, 100);
      return () => clearTimeout(timer);
    }
    if (currentSection === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [hash, isFullPage]);

  const renderFullPage = () => {
    if (isAboutFull) return <About isFull />;
    if (isServRefrig) return <ServiceRefrigeracion />;
    if (isServSistemas) return <ServiceSistemas />;
    if (isServElec) return <ServiceElectricidad />;
    if (isPrivacidad) return <PoliticaPrivacidad />;
    if (isTerminos) return <TerminosCondiciones />;
    return null;
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: MIT_COLORS.mineral,
        overflowX: 'clip',
      }}
    >
      <Link
        href="#contenido-principal"
        sx={{
          position: 'fixed',
          top: -80,
          left: 16,
          zIndex: 2000,
          px: 2,
          py: 1.25,
          bgcolor: MIT_COLORS.white,
          color: MIT_COLORS.navy,
          fontWeight: 700,
          fontSize: '0.88rem',
          borderRadius: '10px',
          border: `2px solid ${MIT_COLORS.cobalt}`,
          textDecoration: 'none',
          '&:focus': {
            top: 16,
          },
        }}
      >
        {t('common.skipToContent')}
      </Link>

      <Header />

      <Box
        component="main"
        id="contenido-principal"
        tabIndex={-1}
        sx={{ flex: 1, display: 'flex', flexDirection: 'column', outline: 'none' }}
      >
        {isFullPage ? (
          <Suspense fallback={<PageLoader />}>
            <Box key={hash} sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
              {renderFullPage()}
            </Box>
          </Suspense>
        ) : (
          <Box key="main-page">
            {!hiddenSections.has('hero') && <Inicio />}
            {!hiddenSections.has('acerca') && <About isFull={false} />}
            {!hiddenSections.has('por_que_elegirnos') && <WhyChooseUs />}
            {!hiddenSections.has('servicios') && <Services />}
            {!hiddenSections.has('proyectos') && <Projects />}
            {!hiddenSections.has('faq') && <Faq />}
            {!hiddenSections.has('contacto') && <Contact />}
          </Box>
        )}
      </Box>

      <Footer />
    </Box>
  );
}

export default App;
