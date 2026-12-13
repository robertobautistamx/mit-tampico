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
import GeometricAccent from '../../components/visuals/GeometricAccent';
import SectionTransition from '../../components/visuals/SectionTransition';
import { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { useImageGallery } from '../../hooks/useImageGallery';
import {
  DIVISION_THEMES,
  DivisionKey,
  MIT_COLORS,
  MIT_FONTS,
  MIT_MOTION,
  MIT_RADII,
  MIT_SHADOWS,
} from '../../theme/tokens';

interface HeroDivisionItem {
  key: DivisionKey;
  categoryId: number;
  preferredImageId: number;
  hash: string;
  titleKey: string;
  mobileTitleKey?: string;
  shortKey: string;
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
    icon: <AcUnitRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  },
  {
    key: 'electricidad',
    categoryId: 40,
    preferredImageId: 5,
    hash: 'servicio-electricidad',
    titleKey: 'services.elecTitle',
    shortKey: 'header.electricidadShort',
    icon: <BoltRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  },
  {
    key: 'sistemas',
    categoryId: 39,
    preferredImageId: 3,
    hash: 'servicio-sistemas',
    titleKey: 'services.sisTitle',
    mobileTitleKey: 'services.sisTitleShort',
    shortKey: 'header.sistemasShort',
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
  const mediaParallaxY = useTransform(scrollYProgress, [0, 1], [0, 40]);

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
        minHeight: { xs: 'auto', lg: 'min(88vh, 780px)' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: MIT_COLORS.navyDeep,
        color: MIT_COLORS.textOnDark,
        pt: { xs: 11, sm: 12.5, lg: 13 },
        pb: 0,
        overflow: 'hidden',
        backgroundImage:
          'radial-gradient(ellipse 65% 60% at 80% 18%, rgba(0, 87, 184, 0.28) 0%, transparent 64%), linear-gradient(140deg, #041427 0%, #072244 55%, #0B315E 100%)',
      }}
    >
      <GeometricAccent
        variant="arcs"
        strokeColor="rgba(126, 184, 247, 0.12)"
        accentColor="rgba(59, 147, 255, 0.42)"
        sx={{ top: 0, right: 0, opacity: { xs: 0.45, md: 0.9 } }}
      />
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          zIndex: 2,
          px: { xs: 2.25, sm: 4, md: 5 },
          my: 'auto',
          pb: { xs: 3, md: 3.75 },
        }}
      >
        <Grid container spacing={{ xs: 3.5, md: 5, lg: 7 }} sx={{ alignItems: 'center' }}>
          {/* Editorial Asymmetric Left Column */}
          <Grid size={{ xs: 12, lg: 6.6 }}>
            <Typography
              component="h1"
              sx={{
                fontFamily: MIT_FONTS.display,
                fontSize: {
                  xs: 'clamp(1.95rem, 8.2vw, 2.7rem)',
                  sm: '3.45rem',
                  md: '4.35rem',
                  xl: '5rem',
                },
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: '-0.036em',
                color: MIT_COLORS.white,
                textWrap: 'balance',
                maxWidth: '14ch',
                mb: { xs: 2, md: 3 },
              }}
            >
              <TextMaskReveal immediate delayMs={40}>
                <span>{t('hero.titleMain')}</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delayMs={130}>
                <Box
                  component="span"
                  sx={{
                    color: '#7EB8F7',
                    fontWeight: 600,
                    display: 'block',
                    mt: 0.4,
                  }}
                >
                  {t('hero.titleHighlight')}
                </Box>
              </TextMaskReveal>
            </Typography>

            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.2, ease: MIT_EASE }}
            >
              <Typography
                sx={{
                  fontSize: { xs: '0.96rem', sm: '1.05rem', md: '1.14rem' },
                  color: MIT_COLORS.textOnDarkMuted,
                  maxWidth: '48ch',
                  lineHeight: { xs: 1.66, md: 1.74 },
                  letterSpacing: '0.004em',
                  textWrap: 'pretty',
                  mb: { xs: 3, md: 4.25 },
                }}
              >
                {t('hero.subtitle')}
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  gap: { xs: 1.25, sm: 1.75 },
                  alignItems: { xs: 'stretch', sm: 'center' },
                }}
              >
                <Button
                  href="#servicios"
                  variant="primary"
                  endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />}
                  onClick={(e) => navigateToSection(e, 'servicios')}
                  sx={{ py: { xs: 1.25, md: 1.4 } }}
                >
                  {t('hero.servicesBtn')}
                </Button>
                <Button
                  href="#contacto"
                  variant="outline"
                  onClick={(e) => navigateToSection(e, 'contacto')}
                  sx={{ py: { xs: 1.25, md: 1.4 } }}
                >
                  {t('hero.contactBtn')}
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Clean Sculpted Photography Plate Right Column */}
          <Grid size={{ xs: 12, lg: 5.4 }}>
            <Box
              component={motion.div}
              style={{ y: mediaParallaxY }}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.12, ease: MIT_EASE }}
              sx={{ position: 'relative', maxWidth: { xs: '100%', sm: 580, lg: '100%' }, mx: { sm: 'auto', lg: 0 } }}
            >
              <Box
                sx={{
                  position: 'relative',
                  aspectRatio: { xs: '16 / 10', sm: '16 / 10', lg: '4 / 3.85' },
                  width: '100%',
                  borderRadius: MIT_RADII.md,
                  overflow: 'hidden',
                  bgcolor: MIT_COLORS.navy,
                  border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                  boxShadow: MIT_SHADOWS.darkStage,
                }}
              >
                <AnimatePresence mode="wait">
                  <Box
                    key={activeSlide.key}
                    component={motion.div}
                    initial={{ opacity: 0.35, scale: 1.05, clipPath: 'inset(0 0 6% 0 round 14px)' }}
                    animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0 round 14px)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: MIT_EASE }}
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

                <Box
                  aria-hidden="true"
                  sx={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(4, 20, 39, 0.02) 52%, rgba(4, 20, 39, 0.88) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                <IconButton
                  size="small"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')}
                  sx={{
                    position: 'absolute',
                    top: 14,
                    right: 14,
                    zIndex: 3,
                    width: 38,
                    height: 38,
                    borderRadius: MIT_RADII.sm,
                    bgcolor: 'rgba(4, 20, 39, 0.72)',
                    backdropFilter: 'blur(8px)',
                    color: MIT_COLORS.white,
                    border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                    '&:hover': {
                      bgcolor: MIT_COLORS.navy,
                      borderColor: MIT_COLORS.white,
                    },
                  }}
                >
                  {isPaused ? (
                    <PlayArrowRoundedIcon fontSize="small" />
                  ) : (
                    <PauseRoundedIcon fontSize="small" />
                  )}
                </IconButton>

                <Box
                  sx={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    p: { xs: 1.75, sm: 2.75 },
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: 1.5,
                  }}
                >
                  <Box sx={{ minWidth: 0 }}>
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.9, mb: 0.45 }}>
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          bgcolor: activeSlide.theme.accentOnDark,
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        sx={{
                          fontSize: { xs: '0.72rem', sm: '0.78rem' },
                          fontWeight: 600,
                          color: MIT_COLORS.textOnDark,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t(activeSlide.titleKey)}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '0.98rem', sm: '1.2rem' },
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: MIT_COLORS.white,
                        lineHeight: 1.24,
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
                      width: { xs: 36, sm: 42 },
                      height: { xs: 36, sm: 42 },
                      flexShrink: 0,
                      borderRadius: MIT_RADII.sm,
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
          </Grid>
        </Grid>
      </Container>

      {/* Open Horizontal 3-Division Editorial Bar (Compact 3-Tab Strip on Mobile, Full Editorial on Desktop) */}
      <Box
        component="nav"
        aria-label={t('hero.divisionsAria')}
        sx={{
          position: 'relative',
          zIndex: 2,
          borderTop: `1px solid ${MIT_COLORS.borderDark}`,
          bgcolor: 'rgba(4, 20, 39, 0.55)',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 1.5, sm: 4, md: 5 } }}>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: { xs: 0.75, md: 3 },
            }}
          >
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <Box
                  key={slide.key}
                  sx={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    opacity: isCurrent ? 1 : 0.7,
                    transition: `opacity ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                    '&:hover': { opacity: 1 },
                  }}
                >
                  {isCurrent && (
                    <Box
                      aria-hidden="true"
                      sx={{
                        position: 'absolute',
                        top: -1,
                        left: 0,
                        right: 0,
                        height: 2,
                        bgcolor: 'rgba(255,255,255,0.08)',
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
                      textAlign: { xs: 'center', md: 'left' },
                      display: 'flex',
                      flexDirection: { xs: 'column', md: 'row' },
                      alignItems: 'center',
                      justifyContent: { xs: 'center', md: 'flex-start' },
                      gap: { xs: 0.75, md: 1.75 },
                      py: { xs: 1.5, md: 2.5 },
                      px: { xs: 0.5, md: 0 },
                      pr: { md: 1 },
                      border: 0,
                      cursor: 'pointer',
                      bgcolor: 'transparent',
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 32, md: 38 },
                        height: { xs: 32, md: 38 },
                        borderRadius: MIT_RADII.xs,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        bgcolor: isCurrent
                          ? slide.key === 'sistemas'
                            ? '#1E6AD4'
                            : slide.theme.accent
                          : 'rgba(255, 255, 255, 0.08)',
                        border: isCurrent
                          ? '1px solid rgba(255, 255, 255, 0.18)'
                          : '1px solid transparent',
                        color: MIT_COLORS.white,
                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      }}
                    >
                      {slide.icon}
                    </Box>
                    <Box sx={{ minWidth: 0, width: { xs: '100%', md: 'auto' } }}>
                      <Typography
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontWeight: 700,
                          fontSize: { xs: '0.76rem', sm: '0.86rem', md: '0.98rem' },
                          letterSpacing: '-0.015em',
                          color: MIT_COLORS.white,
                          lineHeight: 1.2,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
                          {t(slide.mobileTitleKey ?? slide.titleKey)}
                        </Box>
                        <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                          {t(slide.titleKey)}
                        </Box>
                      </Typography>
                      <Typography
                        sx={{
                          display: { xs: 'none', md: 'block' },
                          fontSize: '0.8rem',
                          color: MIT_COLORS.textOnDarkMuted,
                          mt: 0.2,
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
                      display: { xs: 'none', md: 'inline-flex' },
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 36,
                      height: 36,
                      borderRadius: MIT_RADII.xs,
                      color: isCurrent ? slide.theme.accentOnDark : MIT_COLORS.textOnDarkMuted,
                      flexShrink: 0,
                      transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)',
                        color: MIT_COLORS.white,
                      },
                    }}
                  >
                    <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />
                  </Link>
                </Box>
              );
            })}
          </Box>
        </Container>

        <SectionTransition
          variant="fluidWave"
          position="inline"
          fill={MIT_COLORS.white}
          sx={{ mt: { xs: 0.5, md: 0.75 } }}
        />
      </Box>
    </Box>
  );
};

export default Inicio;
