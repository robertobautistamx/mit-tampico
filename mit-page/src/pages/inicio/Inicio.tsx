import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Box, Container, Grid, IconButton, Link, Typography } from '@mui/material';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import SmartImage from '../../components/media/SmartImage';
import { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { useImageGallery } from '../../hooks/useImageGallery';
import { DIVISION_THEMES, DivisionKey, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

interface HeroDivisionItem {
  key: DivisionKey;
  categoryId: number;
  preferredImageId: number;
  hash: string;
  titleKey: string;
  shortKey: string;
  glowColor: string;
  icon: React.ReactNode;
}

const SLIDE_DURATION_MS = 6500;

const HERO_DIVISIONS: HeroDivisionItem[] = [
  {
    key: 'refrigeracion',
    categoryId: 38,
    preferredImageId: 2,
    hash: 'servicio-refrigeracion',
    titleKey: 'services.refTitle',
    shortKey: 'header.refrigeracionShort',
    glowColor: 'rgba(0, 87, 184, 0.34)',
    icon: <AcUnitRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  },
  {
    key: 'electricidad',
    categoryId: 40,
    preferredImageId: 5,
    hash: 'servicio-electricidad',
    titleKey: 'services.elecTitle',
    shortKey: 'header.electricidadShort',
    glowColor: 'rgba(200, 16, 46, 0.28)',
    icon: <BoltRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  },
  {
    key: 'sistemas',
    categoryId: 39,
    preferredImageId: 3,
    hash: 'servicio-sistemas',
    titleKey: 'services.sisTitle',
    shortKey: 'header.sistemasShort',
    glowColor: 'rgba(59, 147, 255, 0.26)',
    icon: <ComputerRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  },
];

const Inicio: React.FC = () => {
  const { t } = useAppTranslation();
  const { images } = useImageGallery();
  const heroRef = useRef<HTMLElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const slides = useMemo(() => {
    return HERO_DIVISIONS.map((div) => {
      const matched =
        images.find((img) => img.id === div.preferredImageId) ||
        images.find((img) => img.categoria?.id === div.categoryId) ||
        images[0];
      return {
        ...div,
        image: matched,
        theme: DIVISION_THEMES[div.key],
      };
    });
  }, [images]);

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length, activeIndex]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <Box
      ref={heroRef}
      component="section"
      id="inicio"
      sx={{
        position: 'relative',
        minHeight: { xs: 'auto', lg: 'calc(100vh - 54px)' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: MIT_COLORS.navyDeep,
        color: MIT_COLORS.textOnDark,
        pt: { xs: 11.5, sm: 13, lg: 13.5 },
        pb: 0,
        overflow: 'hidden',
        backgroundImage:
          'radial-gradient(ellipse 80% 70% at 80% 35%, rgba(0, 87, 184, 0.16) 0%, transparent 65%), linear-gradient(160deg, #061E38 0%, #041427 65%, #071F3A 100%)',
      }}
    >
      {/* Architectural vertical coordinate lines */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(to right, rgba(214, 223, 232, 0.04) 1px, transparent 1px)',
          backgroundSize: '25% 100%',
        }}
      />

      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          px: { xs: 2.5, sm: 4, md: 5 },
          my: 'auto',
          py: { xs: 4, md: 5.5 },
        }}
      >
        <Grid container spacing={{ xs: 4.5, lg: 6 }} sx={{ alignItems: 'center' }}>
          {/* Editorial Left Column */}
          <Grid size={{ xs: 12, lg: 6.8 }}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: MIT_EASE }}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                mb: 2.75,
                px: 1.75,
                py: 0.7,
                borderRadius: '4px',
                border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                bgcolor: 'rgba(255, 255, 255, 0.03)',
              }}
            >
              <Box
                aria-hidden="true"
                sx={{ width: 8, height: 8, borderRadius: '1px', bgcolor: MIT_COLORS.crimsonBright }}
              />
              <Typography
                component="span"
                sx={{
                  fontFamily: MIT_FONTS.body,
                  fontSize: { xs: '0.78rem', sm: '0.84rem' },
                  fontWeight: 600,
                  color: MIT_COLORS.textOnDark,
                  letterSpacing: '0.02em',
                }}
              >
                {t('hero.badge')} · {t('hero.coverageNote')}
              </Typography>
            </Box>

            <Typography
              component="h1"
              sx={{
                fontFamily: MIT_FONTS.display,
                fontSize: {
                  xs: 'clamp(2rem, 8.2vw, 2.65rem)',
                  sm: '3.35rem',
                  md: '4.1rem',
                  xl: '4.6rem',
                },
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: '-0.038em',
                color: MIT_COLORS.white,
                textWrap: 'balance',
                maxWidth: '15ch',
                mb: 3,
              }}
            >
              <TextMaskReveal immediate delayMs={60}>
                <span>{t('hero.titleMain')}</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delayMs={160}>
                <Box
                  component="span"
                  sx={{
                    color: MIT_COLORS.textOnDarkMuted,
                    fontWeight: 500,
                    display: 'block',
                    mt: 0.5,
                  }}
                >
                  {t('hero.titleHighlight')}
                </Box>
              </TextMaskReveal>
            </Typography>

            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: MIT_EASE }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '1rem', md: '1.14rem' },
                  color: MIT_COLORS.textOnDarkMuted,
                  maxWidth: 550,
                  lineHeight: 1.68,
                  mb: 4,
                }}
              >
                {t('hero.subtitle')}
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: 1.75,
                  alignItems: { xs: 'stretch', sm: 'center' },
                }}
              >
                <Button
                  href="#servicios"
                  variant="primary"
                  endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />}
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
          </Grid>

          {/* Cinematographic Real-Photo Right Column with Dynamic Glow & Parallax */}
          <Grid size={{ xs: 12, lg: 5.2 }}>
            <Box
              component={motion.div}
              style={{ y: mediaParallaxY }}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.72, delay: 0.14, ease: MIT_EASE }}
              sx={{ position: 'relative' }}
            >
              {/* Ambient dynamic spotlight behind frame matching active division */}
              <Box
                aria-hidden="true"
                sx={{
                  position: 'absolute',
                  inset: '-14% -10%',
                  background: `radial-gradient(circle at 50% 50%, ${activeSlide.glowColor} 0%, transparent 68%)`,
                  filter: 'blur(28px)',
                  transition: `background ${MIT_MOTION.slow} ${MIT_MOTION.ease}`,
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />

              <Box
                sx={{
                  position: 'relative',
                  zIndex: 1,
                  border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                  bgcolor: MIT_COLORS.navyDeep,
                  borderRadius: '4px',
                  overflow: 'hidden',
                  boxShadow: '0 28px 64px -16px rgba(2, 10, 22, 0.72)',
                }}
              >
                {/* Top technical color bar reflecting the active division */}
                <Box
                  aria-hidden="true"
                  sx={{
                    height: 3,
                    width: '100%',
                    bgcolor: activeSlide.theme.accent,
                    transition: `background-color ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
                  }}
                />

                <Box
                  sx={{
                    position: 'relative',
                    aspectRatio: { xs: '16 / 10', sm: '16 / 10', lg: '4 / 4.05' },
                    width: '100%',
                    overflow: 'hidden',
                    bgcolor: MIT_COLORS.navyDeep,
                  }}
                >
                  <AnimatePresence mode="wait">
                    <Box
                      key={activeSlide.key}
                      component={motion.div}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.65, ease: MIT_EASE }}
                      sx={{ position: 'absolute', inset: 0 }}
                    >
                      <SmartImage
                        src={activeSlide.image?.image_url || ''}
                        alt={activeSlide.image?.titulo || t(activeSlide.titleKey)}
                        widthHint={1280}
                        priority={activeIndex === 0}
                        surface="dark"
                      />
                    </Box>
                  </AnimatePresence>

                  {/* Minimal bottom legibility scrim only */}
                  <Box
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(180deg, rgba(4, 20, 39, 0.04) 48%, rgba(4, 20, 39, 0.9) 100%)',
                      pointerEvents: 'none',
                    }}
                  />

                  {/* Top-right Pause/Play control */}
                  <IconButton
                    size="small"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')}
                    sx={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      zIndex: 3,
                      width: 36,
                      height: 36,
                      borderRadius: '4px',
                      bgcolor: 'rgba(4, 20, 39, 0.76)',
                      color: MIT_COLORS.white,
                      border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                      '&:hover': {
                        bgcolor: MIT_COLORS.navy,
                      },
                    }}
                  >
                    {isPaused ? (
                      <PlayArrowRoundedIcon fontSize="small" />
                    ) : (
                      <PauseRoundedIcon fontSize="small" />
                    )}
                  </IconButton>

                  {/* Caption footer inside frame */}
                  <Box
                    sx={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      bottom: 0,
                      p: { xs: 2, sm: 2.5 },
                      zIndex: 2,
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      gap: 2,
                    }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography
                        sx={{
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: activeSlide.theme.accentOnDark,
                          mb: 0.4,
                        }}
                      >
                        {t('hero.activeWorkLabel')} · {t(activeSlide.titleKey)}
                      </Typography>
                      <Typography
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontSize: { xs: '1rem', sm: '1.14rem' },
                          fontWeight: 600,
                          color: MIT_COLORS.white,
                          lineHeight: 1.3,
                        }}
                      >
                        {activeSlide.image?.titulo || t(activeSlide.titleKey)}
                      </Typography>
                    </Box>

                    <Link
                      href={`#${activeSlide.hash}`}
                      onClick={(e) => navigateToSection(e, activeSlide.hash)}
                      aria-label={`${t('common.exploreService')}: ${t(activeSlide.titleKey)}`}
                      sx={{
                        width: 40,
                        height: 40,
                        flexShrink: 0,
                        borderRadius: '4px',
                        bgcolor: MIT_COLORS.white,
                        color: MIT_COLORS.navy,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        '&:hover': {
                          bgcolor: activeSlide.theme.accent,
                          color: MIT_COLORS.white,
                          transform: 'translate(2px, -2px)',
                        },
                      }}
                    >
                      <ArrowOutwardRoundedIcon fontSize="small" aria-hidden="true" />
                    </Link>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Bottom 3-Division Interactive Architectural Strip with Live Progress Bar */}
      <Box
        component="nav"
        aria-label={t('hero.divisionsAria')}
        sx={{
          position: 'relative',
          zIndex: 2,
          borderTop: `1px solid ${MIT_COLORS.borderDark}`,
          bgcolor: 'rgba(4, 20, 39, 0.82)',
          backdropFilter: 'blur(8px)',
          mt: { xs: 2, lg: 0 },
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 0, md: 5 } }}>
          <Grid container>
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <Grid
                  key={slide.key}
                  size={{ xs: 12, md: 4 }}
                  sx={{
                    borderRight: {
                      xs: 'none',
                      md: idx < slides.length - 1 ? `1px solid ${MIT_COLORS.borderDark}` : 'none',
                    },
                    borderBottom: {
                      xs: idx < slides.length - 1 ? `1px solid ${MIT_COLORS.borderDark}` : 'none',
                      md: 'none',
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      bgcolor: isCurrent ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
                      position: 'relative',
                      transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.05)',
                      },
                    }}
                  >
                    {/* Live timed progress bar on active division */}
                    {isCurrent && (
                      <Box
                        aria-hidden="true"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 2.5,
                          bgcolor: 'rgba(255,255,255,0.08)',
                          overflow: 'hidden',
                        }}
                      >
                        <motion.div
                          key={`${activeIndex}-${isPaused ? 'paused' : 'playing'}`}
                          initial={{ scaleX: isPaused ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isPaused ? 0 : SLIDE_DURATION_MS / 1000,
                            ease: 'linear',
                          }}
                          style={{
                            transformOrigin: '0% 50%',
                            height: '100%',
                            width: '100%',
                            backgroundColor: slide.theme.accentOnDark,
                          }}
                        />
                      </Box>
                    )}

                    <Box
                      component="button"
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isCurrent}
                      sx={{
                        flex: 1,
                        minWidth: 0,
                        textAlign: 'left',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.75,
                        pl: { xs: 2.5, md: 3 },
                        pr: 1.5,
                        py: { xs: 2, md: 2.3 },
                        border: 0,
                        cursor: 'pointer',
                        bgcolor: 'transparent',
                      }}
                    >
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: '4px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          bgcolor: isCurrent ? slide.theme.accent : 'rgba(255, 255, 255, 0.06)',
                          color: MIT_COLORS.white,
                          transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        }}
                      >
                        {slide.icon}
                      </Box>
                      <Box sx={{ minWidth: 0 }}>
                        <Typography
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontWeight: 600,
                            fontSize: '0.98rem',
                            color: MIT_COLORS.white,
                            lineHeight: 1.25,
                          }}
                        >
                          {t(slide.titleKey)}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '0.8rem',
                            color: MIT_COLORS.textOnDarkMuted,
                            mt: 0.25,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {t(slide.shortKey)}
                        </Typography>
                      </Box>
                    </Box>

                    <Link
                      href={`#${slide.hash}`}
                      onClick={(e) => navigateToSection(e, slide.hash)}
                      aria-label={`${t('common.exploreService')}: ${t(slide.titleKey)}`}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 40,
                        height: 40,
                        mr: { xs: 1.5, md: 2 },
                        borderRadius: '4px',
                        color: isCurrent ? slide.theme.accentOnDark : MIT_COLORS.textOnDarkMuted,
                        flexShrink: 0,
                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.1)',
                          color: MIT_COLORS.white,
                          transform: 'translate(2px, -2px)',
                        },
                      }}
                    >
                      <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                    </Link>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Inicio;
