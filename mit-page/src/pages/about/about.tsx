import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Breadcrumbs,
  Container,
  Grid,
  IconButton,
  Link,
  Skeleton,
  Typography,
} from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { useAppTranslation } from '../../i18n/translate';
import { useImageGallery } from '../../hooks/useImageGallery';
import Button from '../../components/buttons/Button';
import SmartImage from '../../components/media/SmartImage';
import GeometricAccent from '../../components/visuals/GeometricAccent';
import Reveal, { MIT_EASE, ParallaxFrame, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION, MIT_RADII, MIT_SHADOWS } from '../../theme/tokens';

interface AboutProps {
  isFull?: boolean;
}

const About: React.FC<AboutProps> = ({ isFull = false }) => {
  const { t } = useAppTranslation();
  const { images, loading } = useImageGallery();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const validImages = useMemo(
    () => images.filter((img) => Boolean(img.image_url)),
    [images],
  );

  useEffect(() => {
    if (isPaused || validImages.length <= 1) return;
    const interval = window.setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % validImages.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [isPaused, validImages.length, currentImageIndex]);

  const activeImage = validImages[currentImageIndex];

  const handlePrev = () => {
    setCurrentImageIndex((prev) => (prev - 1 + validImages.length) % validImages.length);
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % validImages.length);
  };

  const bulletPoints = [
    t('about.bullet1'),
    t('about.bullet2'),
    t('about.bullet3'),
    t('about.bullet4'),
    t('about.bullet5'),
    t('about.bullet6'),
  ];

  const manifestoColumns = [
    {
      accent: MIT_COLORS.cobalt,
      softBg: MIT_COLORS.cobaltSoft,
      tag: t('about.missionTag'),
      title: t('about.missionTitle'),
      text: t('about.missionText'),
    },
    {
      accent: MIT_COLORS.navy,
      softBg: MIT_COLORS.navySoft,
      tag: t('about.visionTag'),
      title: t('about.visionTitle'),
      text: t('about.visionText'),
    },
    {
      accent: MIT_COLORS.crimson,
      softBg: MIT_COLORS.crimsonSoft,
      tag: t('about.valuesTag'),
      title: t('about.valuesTitle'),
      text: t('about.valuesText'),
    },
  ];

  const controlBtnSx = {
    width: 36,
    height: 36,
    borderRadius: MIT_RADII.xs,
    border: `1px solid ${MIT_COLORS.borderStrong}`,
    color: MIT_COLORS.navy,
    bgcolor: MIT_COLORS.white,
    transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
    '&:hover': {
      bgcolor: MIT_COLORS.navy,
      borderColor: MIT_COLORS.navy,
      color: MIT_COLORS.white,
    },
  };

  return (
    <Box
      component="section"
      id="acerca"
      sx={{
        flex: isFull ? 1 : undefined,
        pt: isFull ? 0 : { xs: 5, md: 9.5 },
        pb: isFull ? { xs: 7, md: 13 } : { xs: 6.5, md: 13 },
        bgcolor: MIT_COLORS.white,
        color: MIT_COLORS.ink,
        scrollMarginTop: '76px',
      }}
    >
      {isFull && (
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            bgcolor: MIT_COLORS.navyDeep,
            color: MIT_COLORS.textOnDark,
            pt: { xs: 10.5, md: 12.5 },
            pb: { xs: 4, md: 5.5 },
            mb: { xs: 5, md: 7 },
            backgroundImage:
              'radial-gradient(ellipse 65% 60% at 85% 20%, rgba(0, 87, 184, 0.24) 0%, transparent 65%), linear-gradient(138deg, #041427 0%, #072244 55%, #0C3262 100%)',
          }}
        >
          <GeometricAccent
            variant="arcs"
            strokeColor="rgba(126, 184, 247, 0.12)"
            accentColor="rgba(59, 147, 255, 0.38)"
            sx={{ top: 0, right: 0, opacity: { xs: 0.4, md: 0.95 } }}
          />
          <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.25, sm: 4, md: 5 } }}>
            <Breadcrumbs
              separator={
                <NavigateNextRoundedIcon
                  fontSize="small"
                  sx={{ color: MIT_COLORS.textOnDarkMuted }}
                  aria-hidden="true"
                />
              }
              sx={{ mb: 2 }}
            >
              <Link
                href="#inicio"
                underline="hover"
                onClick={(e) => navigateToSection(e, 'inicio')}
                sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.88rem' }}
              >
                {t('privacy.breadcrumbHome')}
              </Link>
              <Typography sx={{ color: MIT_COLORS.white, fontSize: '0.88rem', fontWeight: 600 }}>
                {t('about.badge')}
              </Typography>
            </Breadcrumbs>

            <Typography
              component="h1"
              sx={{
                fontFamily: MIT_FONTS.display,
                fontSize: { xs: '1.95rem', sm: '2.55rem', md: '3.1rem' },
                fontWeight: 800,
                lineHeight: 1.06,
                letterSpacing: '-0.034em',
                color: MIT_COLORS.white,
                maxWidth: '22ch',
                textWrap: 'balance',
              }}
            >
              <TextMaskReveal immediate>
                <span>
                  {t('about.heroPre')}{' '}
                  <Box component="span" sx={{ color: '#7EB8F7' }}>
                    {t('about.heroHighlight1')}
                  </Box>{' '}
                  {t('about.heroMiddle')}{' '}
                  <Box component="span" sx={{ color: MIT_COLORS.white }}>
                    {t('about.heroHighlight2')}
                  </Box>
                </span>
              </TextMaskReveal>
            </Typography>
          </Container>
        </Box>
      )}

      <Container maxWidth="xl" sx={{ px: { xs: 2.25, sm: 4, md: 5 } }}>
        <Grid container spacing={{ xs: 3.5, lg: 7 }} sx={{ alignItems: 'center' }}>
          {/* Open Asymmetric Editorial Narrative Column */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Reveal>
              {isFull ? (
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2.1rem', md: '3.1rem' },
                    fontWeight: 800,
                    lineHeight: 1.06,
                    letterSpacing: '-0.034em',
                    color: MIT_COLORS.ink,
                    mb: 3,
                  }}
                >
                  <TextMaskReveal>
                    <span>
                      {t('about.whoWeArePre')}{' '}
                      <Box component="span" sx={{ color: MIT_COLORS.cobalt }}>
                        {t('about.whoWeAreHighlight')}
                      </Box>
                    </span>
                  </TextMaskReveal>
                </Typography>
              ) : (
                <Box sx={{ mb: { xs: 2.5, md: 3.75 } }}>
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, flexWrap: 'wrap' }}>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '3.25rem', md: '5.5rem' },
                        fontWeight: 800,
                        lineHeight: 0.92,
                        letterSpacing: '-0.04em',
                        color: MIT_COLORS.navy,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {t('about.expFigure')}
                    </Typography>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '1.1rem', md: '1.45rem' },
                        fontWeight: 700,
                        letterSpacing: '-0.02em',
                        color: MIT_COLORS.cobalt,
                      }}
                    >
                      {t('about.expUnit')}
                    </Typography>
                  </Box>
                  <Typography
                    component="h2"
                    sx={{
                      fontFamily: MIT_FONTS.display,
                      fontSize: { xs: '1.65rem', md: '2.5rem' },
                      fontWeight: 800,
                      lineHeight: 1.12,
                      letterSpacing: '-0.032em',
                      color: MIT_COLORS.ink,
                      mt: { xs: 1, md: 1.5 },
                    }}
                  >
                    <TextMaskReveal>{t('about.expRest')}</TextMaskReveal>
                  </Typography>
                </Box>
              )}

              <Typography
                sx={{
                  fontSize: '1.06rem',
                  color: MIT_COLORS.slate,
                  lineHeight: 1.78,
                  maxWidth: '52ch',
                  textWrap: 'pretty',
                  mb: 2.5,
                }}
              >
                {t('about.desc1')}
              </Typography>

              {isFull ? (
                <Typography
                  sx={{
                    fontSize: '1.06rem',
                    color: MIT_COLORS.slate,
                    lineHeight: 1.78,
                    maxWidth: '52ch',
                    textWrap: 'pretty',
                  }}
                >
                  {t('about.desc2')}
                </Typography>
              ) : (
                <Box sx={{ mt: { xs: 2.75, md: 4 } }}>
                  <Button
                    href="#acerca"
                    variant="outlineDark"
                    endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />}
                    onClick={(e) => navigateToSection(e, 'acerca')}
                  >
                    {t('about.readMoreBtn')}
                  </Button>
                </Box>
              )}
            </Reveal>
          </Grid>

          {/* Fluid Free-Floating Photography Stage (Balanced Proportion) */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Reveal delayMs={110} offsetY={24} scale={0.97}>
              <ParallaxFrame distance={12}>
                {loading ? (
                  <Skeleton
                    variant="rectangular"
                    sx={{
                      width: '100%',
                      maxWidth: { lg: 580 },
                      ml: { lg: 'auto' },
                      aspectRatio: '16 / 10',
                      height: 'auto',
                      borderRadius: MIT_RADII.md,
                    }}
                  />
                ) : (
                  <Box sx={{ maxWidth: { lg: 580 }, ml: { lg: 'auto' } }}>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '16 / 10',
                        borderRadius: MIT_RADII.md,
                        overflow: 'hidden',
                        bgcolor: MIT_COLORS.navyDeep,
                        boxShadow: MIT_SHADOWS.elevated,
                        '& img:not([data-backdrop="true"])': {
                          transition: `transform 600ms ${MIT_MOTION.ease}`,
                        },
                        '&:hover img:not([data-backdrop="true"])': {
                          transform: 'scale(1.03)',
                        },
                      }}
                    >
                    <AnimatePresence mode="wait">
                      {activeImage && (
                        <Box
                          key={activeImage.id}
                          component={motion.div}
                          initial={{ opacity: 0.35, scale: 1.05, clipPath: 'inset(0 0 5% 0 round 14px)' }}
                          animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0 round 14px)' }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.56, ease: MIT_EASE }}
                          sx={{ position: 'absolute', inset: 0 }}
                        >
                          <SmartImage
                            src={activeImage.image_url}
                            alt={activeImage.titulo || t('about.imageAlt')}
                            widthHint={1200}
                            surface="dark"
                          />
                        </Box>
                      )}
                    </AnimatePresence>
                  </Box>

                  {/* Open Editorial Caption & Circular Controls Floating Beneath Photo */}
                  {validImages.length > 0 && (
                    <Box
                      sx={{
                        mt: 2.5,
                        px: { xs: 0.5, sm: 1 },
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 2,
                        flexWrap: 'wrap',
                      }}
                    >
                      <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.9, mb: 0.35 }}>
                          <Box
                            aria-hidden="true"
                            sx={{
                              width: 7,
                              height: 7,
                              borderRadius: '50%',
                              bgcolor: MIT_COLORS.cobalt,
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            sx={{
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              color: MIT_COLORS.cobalt,
                              lineHeight: 1.2,
                            }}
                          >
                            {activeImage?.categoria?.nombre || t('about.badge')}
                          </Typography>
                        </Box>
                        <Typography
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontWeight: 700,
                            fontSize: '1.02rem',
                            letterSpacing: '-0.015em',
                            color: MIT_COLORS.ink,
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {activeImage?.titulo || t('about.imageAlt')}
                        </Typography>
                      </Box>

                      {validImages.length > 1 && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.85 }}>
                          {validImages.length <= 6 ? (
                            <Box
                              aria-hidden="true"
                              sx={{
                                display: { xs: 'none', sm: 'flex' },
                                alignItems: 'center',
                                gap: 0.6,
                                mr: 1.25,
                              }}
                            >
                              {validImages.map((img, idx) => {
                                const isCurrent = idx === currentImageIndex;
                                return (
                                  <Box
                                    key={img.id}
                                    component="button"
                                    type="button"
                                    aria-label={img.titulo}
                                    onClick={() => setCurrentImageIndex(idx)}
                                    sx={{
                                      p: 0,
                                      border: 0,
                                      cursor: 'pointer',
                                      height: 7,
                                      width: isCurrent ? 26 : 7,
                                      borderRadius: MIT_RADII.pill,
                                      bgcolor: isCurrent ? MIT_COLORS.cobalt : MIT_COLORS.borderStrong,
                                      transition: `width ${MIT_MOTION.base} ${MIT_MOTION.ease}, background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                                    }}
                                  />
                                );
                              })}
                            </Box>
                          ) : (
                            <Typography
                              sx={{
                                fontFamily: MIT_FONTS.display,
                                fontSize: '0.84rem',
                                fontWeight: 700,
                                color: MIT_COLORS.slate,
                                fontVariantNumeric: 'tabular-nums',
                                mr: 1.25,
                              }}
                            >
                              <Box component="span" sx={{ color: MIT_COLORS.navy }}>
                                {String(currentImageIndex + 1).padStart(2, '0')}
                              </Box>{' '}
                              / {String(validImages.length).padStart(2, '0')}
                            </Typography>
                          )}

                          <IconButton
                            size="small"
                            onClick={handlePrev}
                            aria-label={t('common.previous')}
                            sx={controlBtnSx}
                          >
                            <ChevronLeftRoundedIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => setIsPaused((prev) => !prev)}
                            aria-label={
                              isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')
                            }
                            sx={controlBtnSx}
                          >
                            {isPaused ? (
                              <PlayArrowRoundedIcon fontSize="small" />
                            ) : (
                              <PauseRoundedIcon fontSize="small" />
                            )}
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={handleNext}
                            aria-label={t('common.next')}
                            sx={controlBtnSx}
                          >
                            <ChevronRightRoundedIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )}
                    </Box>
                  )}
                </Box>
              )}
              </ParallaxFrame>
            </Reveal>
          </Grid>
        </Grid>

        {isFull && (
          <>
            <Reveal delayMs={60}>
              <Box sx={{ mt: { xs: 9, md: 13 } }}>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '1.65rem', md: '2.2rem' },
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    color: MIT_COLORS.ink,
                    mb: 4,
                  }}
                >
                  {t('about.capabilitiesHeading')}
                </Typography>

                <Grid container spacing={{ xs: 2, sm: 3 }}>
                  {bulletPoints.map((item, idx) => (
                    <Grid key={idx} size={{ xs: 12, sm: 6 }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.75,
                          py: 1.5,
                        }}
                      >
                        <Box
                          aria-hidden="true"
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: MIT_RADII.xs,
                            bgcolor: MIT_COLORS.cobaltSoft,
                            color: MIT_COLORS.cobalt,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <CheckRoundedIcon sx={{ fontSize: 18 }} />
                        </Box>
                        <Typography sx={{ fontSize: '1rem', color: MIT_COLORS.ink, fontWeight: 500 }}>
                          {item}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Reveal>

            <Reveal delayMs={100}>
              <Box
                sx={{
                  mt: { xs: 9, md: 13 },
                  pt: { xs: 6, md: 8 },
                  borderTop: `1px solid ${MIT_COLORS.border}`,
                }}
              >
                <Grid container spacing={{ xs: 4.5, md: 6 }}>
                  {manifestoColumns.map((col, idx) => (
                    <Grid key={idx} size={{ xs: 12, md: 4 }}>
                      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                        <Box
                          aria-hidden="true"
                          sx={{
                            width: 9,
                            height: 9,
                            borderRadius: '50%',
                            bgcolor: col.accent,
                            flexShrink: 0,
                          }}
                        />
                        <Typography
                          sx={{
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            color: col.accent,
                            letterSpacing: '0.04em',
                          }}
                        >
                          {col.tag}
                        </Typography>
                      </Box>
                      <Typography
                        component="h3"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontSize: '1.65rem',
                          fontWeight: 800,
                          letterSpacing: '-0.025em',
                          color: MIT_COLORS.navy,
                          mb: 1.5,
                        }}
                      >
                        {col.title}
                      </Typography>
                      <Typography
                        sx={{
                          color: MIT_COLORS.slate,
                          lineHeight: 1.76,
                          fontSize: '0.98rem',
                          textWrap: 'pretty',
                        }}
                      >
                        {col.text}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Reveal>
          </>
        )}
      </Container>
    </Box>
  );
};

export default About;
