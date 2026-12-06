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
import Reveal, { MIT_EASE, ParallaxFrame, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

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
      tag: t('about.missionTag'),
      title: t('about.missionTitle'),
      text: t('about.missionText'),
    },
    {
      accent: MIT_COLORS.navy,
      tag: t('about.visionTag'),
      title: t('about.visionTitle'),
      text: t('about.visionText'),
    },
    {
      accent: MIT_COLORS.crimson,
      tag: t('about.valuesTag'),
      title: t('about.valuesTitle'),
      text: t('about.valuesText'),
    },
  ];

  return (
    <Box
      component="section"
      id="acerca"
      sx={{
        py: isFull ? 0 : { xs: 10, md: 14 },
        pb: isFull ? { xs: 10, md: 14 } : undefined,
        background: isFull
          ? MIT_COLORS.white
          : 'linear-gradient(180deg, #FFFFFF 0%, #F5F7FA 100%)',
        color: MIT_COLORS.ink,
        scrollMarginTop: '76px',
      }}
    >
      {isFull && (
        <Box
          sx={{
            bgcolor: MIT_COLORS.navy,
            color: MIT_COLORS.textOnDark,
            pt: { xs: 13, md: 15 },
            pb: { xs: 6, md: 8 },
            mb: { xs: 6, md: 9 },
            borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
            backgroundImage: 'linear-gradient(160deg, #061E38 0%, #041427 100%)',
          }}
        >
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
            <Breadcrumbs
              separator={
                <NavigateNextRoundedIcon
                  fontSize="small"
                  sx={{ color: MIT_COLORS.textOnDarkMuted }}
                  aria-hidden="true"
                />
              }
              sx={{ mb: 3 }}
            >
              <Link
                href="#inicio"
                underline="hover"
                onClick={(e) => navigateToSection(e, 'inicio')}
                sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.86rem' }}
              >
                {t('privacy.breadcrumbHome')}
              </Link>
              <Typography sx={{ color: MIT_COLORS.white, fontSize: '0.86rem', fontWeight: 600 }}>
                {t('about.badge')}
              </Typography>
            </Breadcrumbs>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box aria-hidden="true" sx={{ width: 28, height: 2, bgcolor: MIT_COLORS.crimson }} />
              <Typography
                component="span"
                sx={{ fontSize: '0.85rem', fontWeight: 600, color: MIT_COLORS.textOnDarkMuted }}
              >
                {t('about.badge')}
              </Typography>
            </Box>

            <Typography
              component="h1"
              sx={{
                fontFamily: MIT_FONTS.display,
                fontSize: { xs: '2.1rem', sm: '2.8rem', md: '3.6rem' },
                fontWeight: 700,
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
                color: MIT_COLORS.white,
                maxWidth: '22ch',
                textWrap: 'balance',
              }}
            >
              <TextMaskReveal immediate>
                <span>
                  {t('about.heroPre')}{' '}
                  <Box component="span" sx={{ color: MIT_COLORS.cobaltBright }}>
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

      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
        <Grid container spacing={{ xs: 5, lg: 7 }} sx={{ alignItems: 'center' }}>
          {/* Editorial Narrative Column */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Reveal>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                <Box aria-hidden="true" sx={{ width: 24, height: 2, bgcolor: MIT_COLORS.cobalt }} />
                <Typography
                  component="span"
                  sx={{ fontSize: '0.84rem', fontWeight: 600, color: MIT_COLORS.cobalt }}
                >
                  {t('about.badge')}
                </Typography>
              </Box>

              {isFull ? (
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2rem', md: '2.85rem' },
                    fontWeight: 700,
                    lineHeight: 1.08,
                    letterSpacing: '-0.03em',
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
                <Box
                  sx={{
                    pb: 3.25,
                    mb: 3.25,
                    borderBottom: `1px solid ${MIT_COLORS.border}`,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.75, flexWrap: 'wrap' }}>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '3.6rem', md: '4.85rem' },
                        fontWeight: 700,
                        lineHeight: 0.94,
                        letterSpacing: '-0.05em',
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
                        fontSize: { xs: '1.15rem', md: '1.35rem' },
                        fontWeight: 600,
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
                      fontSize: { xs: '1.65rem', md: '2.15rem' },
                      fontWeight: 700,
                      lineHeight: 1.16,
                      letterSpacing: '-0.025em',
                      color: MIT_COLORS.ink,
                      mt: 1.25,
                    }}
                  >
                    <TextMaskReveal>{t('about.expRest')}</TextMaskReveal>
                  </Typography>
                </Box>
              )}

              <Typography
                sx={{
                  fontSize: '1.04rem',
                  color: MIT_COLORS.slate,
                  lineHeight: 1.78,
                  mb: 2.25,
                }}
              >
                {t('about.desc1')}
              </Typography>

              {isFull ? (
                <Typography
                  sx={{
                    fontSize: '1.04rem',
                    color: MIT_COLORS.slate,
                    lineHeight: 1.78,
                  }}
                >
                  {t('about.desc2')}
                </Typography>
              ) : (
                <Box sx={{ mt: 3.75 }}>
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

          {/* Real Field Photography Parallax Viewer */}
          <Grid size={{ xs: 12, lg: 7 }}>
            <ParallaxFrame distance={18}>
              <Box
                sx={{
                  border: `1px solid ${MIT_COLORS.border}`,
                  borderRadius: '4px',
                  overflow: 'hidden',
                  bgcolor: MIT_COLORS.navyDeep,
                  boxShadow: '0 24px 56px -20px rgba(6, 30, 56, 0.22)',
                }}
              >
                {loading ? (
                  <Skeleton
                    variant="rectangular"
                    sx={{
                      width: '100%',
                      aspectRatio: '16 / 10',
                      height: 'auto',
                    }}
                  />
                ) : (
                  <>
                    <Box
                      sx={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: { xs: '4 / 3', sm: '16 / 10' },
                        overflow: 'hidden',
                        bgcolor: MIT_COLORS.navyDeep,
                      }}
                    >
                      <AnimatePresence mode="wait">
                        {activeImage && (
                          <Box
                            key={activeImage.id}
                            component={motion.div}
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.55, ease: MIT_EASE }}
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

                    {validImages.length > 0 && (
                      <Box
                        sx={{
                          bgcolor: MIT_COLORS.white,
                          borderTop: `1px solid ${MIT_COLORS.border}`,
                          px: { xs: 2, sm: 2.75 },
                          py: 1.75,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 2,
                          flexWrap: 'wrap',
                        }}
                      >
                        <Box sx={{ minWidth: 0, flex: 1 }}>
                          <Typography
                            sx={{
                              fontSize: '0.74rem',
                              fontWeight: 600,
                              color: MIT_COLORS.cobalt,
                              lineHeight: 1.2,
                            }}
                          >
                            {activeImage?.categoria?.nombre || t('about.badge')}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: MIT_FONTS.display,
                              fontWeight: 600,
                              fontSize: '0.96rem',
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
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                            {/* Capsule-morph indicator dots */}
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
                                      height: 6,
                                      width: isCurrent ? 22 : 6,
                                      borderRadius: '3px',
                                      bgcolor: isCurrent ? MIT_COLORS.cobalt : MIT_COLORS.borderStrong,
                                      transition: `width ${MIT_MOTION.base} ${MIT_MOTION.ease}, background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                                    }}
                                  />
                                );
                              })}
                            </Box>

                            <IconButton
                              size="small"
                              onClick={handlePrev}
                              aria-label={t('common.previous')}
                              sx={{
                                width: 34,
                                height: 34,
                                borderRadius: '4px',
                                border: `1px solid ${MIT_COLORS.borderStrong}`,
                                color: MIT_COLORS.ink,
                                bgcolor: MIT_COLORS.white,
                                '&:hover': { bgcolor: MIT_COLORS.navy, color: MIT_COLORS.white },
                              }}
                            >
                              <ChevronLeftRoundedIcon fontSize="small" />
                            </IconButton>
                            <IconButton
                              size="small"
                              onClick={() => setIsPaused((prev) => !prev)}
                              aria-label={
                                isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')
                              }
                              sx={{
                                width: 34,
                                height: 34,
                                borderRadius: '4px',
                                border: `1px solid ${MIT_COLORS.borderStrong}`,
                                color: MIT_COLORS.ink,
                                bgcolor: MIT_COLORS.white,
                                '&:hover': { bgcolor: MIT_COLORS.navy, color: MIT_COLORS.white },
                              }}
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
                              sx={{
                                width: 34,
                                height: 34,
                                borderRadius: '4px',
                                border: `1px solid ${MIT_COLORS.borderStrong}`,
                                color: MIT_COLORS.ink,
                                bgcolor: MIT_COLORS.white,
                                '&:hover': { bgcolor: MIT_COLORS.navy, color: MIT_COLORS.white },
                              }}
                            >
                              <ChevronRightRoundedIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        )}
                      </Box>
                    )}
                  </>
                )}
              </Box>
            </ParallaxFrame>
          </Grid>
        </Grid>

        {isFull && (
          <>
            <Reveal delayMs={60}>
              <Box
                sx={{
                  mt: { xs: 7, md: 10 },
                  pt: { xs: 5, md: 6 },
                  borderTop: `1px solid ${MIT_COLORS.border}`,
                }}
              >
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '1.45rem', md: '1.85rem' },
                    fontWeight: 700,
                    color: MIT_COLORS.ink,
                    mb: 3.5,
                  }}
                >
                  {t('about.capabilitiesHeading')}
                </Typography>

                <Grid container spacing={0} sx={{ borderTop: `1px solid ${MIT_COLORS.border}` }}>
                  {bulletPoints.map((item, idx) => (
                    <Grid
                      key={idx}
                      size={{ xs: 12, sm: 6 }}
                      sx={{
                        py: 2.25,
                        pr: { sm: 3 },
                        borderBottom: `1px solid ${MIT_COLORS.border}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                      }}
                    >
                      <CheckRoundedIcon
                        aria-hidden="true"
                        sx={{ color: MIT_COLORS.cobalt, fontSize: 20, flexShrink: 0 }}
                      />
                      <Typography sx={{ fontSize: '0.96rem', color: MIT_COLORS.ink, fontWeight: 500 }}>
                        {item}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Reveal>

            <Reveal delayMs={100}>
              <Box
                sx={{
                  mt: { xs: 7, md: 10 },
                  borderTop: `1px solid ${MIT_COLORS.border}`,
                  borderBottom: `1px solid ${MIT_COLORS.border}`,
                }}
              >
                <Grid container>
                  {manifestoColumns.map((col, idx) => (
                    <Grid
                      key={idx}
                      size={{ xs: 12, md: 4 }}
                      sx={{
                        position: 'relative',
                        p: { xs: 3, md: 4.5 },
                        borderRight: {
                          xs: 'none',
                          md:
                            idx < manifestoColumns.length - 1
                              ? `1px solid ${MIT_COLORS.border}`
                              : 'none',
                        },
                        borderBottom: {
                          xs:
                            idx < manifestoColumns.length - 1
                              ? `1px solid ${MIT_COLORS.border}`
                              : 'none',
                          md: 'none',
                        },
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: -1,
                          left: 0,
                          width: 56,
                          height: 3,
                          bgcolor: col.accent,
                        },
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          color: col.accent,
                          letterSpacing: '0.06em',
                          mb: 1,
                        }}
                      >
                        {col.tag}
                      </Typography>
                      <Typography
                        component="h3"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontSize: '1.55rem',
                          fontWeight: 700,
                          color: MIT_COLORS.ink,
                          mb: 1.75,
                        }}
                      >
                        {col.title}
                      </Typography>
                      <Typography sx={{ color: MIT_COLORS.slate, lineHeight: 1.75, fontSize: '0.96rem' }}>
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
