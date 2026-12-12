import React from 'react';
import { Box, Container, Grid, Link, Typography } from '@mui/material';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useAppTranslation } from '../../i18n/translate';
import { useImageGallery } from '../../hooks/useImageGallery';
import SmartImage from '../../components/media/SmartImage';
import GeometricAccent from '../../components/visuals/GeometricAccent';
import SectionTransition from '../../components/visuals/SectionTransition';
import Reveal, { ParallaxFrame, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import {
  DIVISION_THEMES,
  MIT_COLORS,
  MIT_FONTS,
  MIT_MOTION,
  MIT_RADII,
  MIT_SHADOWS,
} from '../../theme/tokens';

const Services: React.FC = () => {
  const { t } = useAppTranslation();
  const { images } = useImageGallery();

  const refPhoto =
    images.find((img) => img.id === 2) || images.find((img) => img.categoria?.id === 38);
  const elecPhoto =
    images.find((img) => img.id === 5) || images.find((img) => img.categoria?.id === 40);
  const sisPhoto =
    images.find((img) => img.id === 3) || images.find((img) => img.categoria?.id === 39);

  const refTags = [t('services.refTag1'), t('services.refTag2'), t('services.refTag3')];
  const elecTags = [t('services.elecTag1'), t('services.elecTag2'), t('services.elecTag3')];
  const sisTags = [t('services.sisTag1'), t('services.sisTag2'), t('services.sisTag3')];

  const ctaLinkSx = (bg: string, hoverBg: string) => ({
    position: 'relative',
    overflow: 'hidden',
    zIndex: 0,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 1.25,
    px: 3,
    py: 1.35,
    borderRadius: MIT_RADII.sm,
    bgcolor: bg,
    color: MIT_COLORS.white,
    fontFamily: MIT_FONTS.display,
    fontWeight: 600,
    fontSize: '0.94rem',
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      borderRadius: MIT_RADII.sm,
      bgcolor: hoverBg,
      transform: 'scaleX(0)',
      transformOrigin: 'left center',
      transition: `transform 300ms ${MIT_MOTION.ease}`,
    },
    '&:hover': {
      '&::before': { transform: 'scaleX(1)' },
      '& .service-cta-arrow': {
        transform: 'translateX(4px)',
      },
    },
  });

  return (
    <Box component="section" id="servicios" sx={{ scrollMarginTop: '76px' }}>
      {/* INTRO + DIVISION 1: REFRIGERACIÓN — Pure White Canvas (Copy Left, Balanced 16:10 Photo Right) */}
      <Box
        id="refrigeracion"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: MIT_COLORS.white,
          backgroundImage: 'linear-gradient(180deg, #FFFFFF 0%, #F7FAFE 58%, #EDF4FC 100%)',
          color: MIT_COLORS.ink,
          pt: { xs: 6.5, md: 13 },
          pb: { xs: 6, md: 11.5 },
          scrollMarginTop: '76px',
        }}
      >
        <GeometricAccent
          variant="arcs"
          strokeColor="rgba(0, 87, 184, 0.08)"
          accentColor="rgba(0, 87, 184, 0.24)"
          sx={{ top: 0, right: 0, display: { xs: 'none', md: 'block' } }}
        />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.25, sm: 4, md: 5 } }}>
          <Reveal>
            <Box
              sx={{
                maxWidth: '60ch',
                pb: { xs: 3.5, md: 7 },
                mb: { xs: 4, md: 7.5 },
                borderBottom: `1px solid ${MIT_COLORS.border}`,
              }}
            >
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2.35rem', sm: '3rem', md: '3.65rem' },
                  fontWeight: 800,
                  color: MIT_COLORS.navy,
                  lineHeight: 1.04,
                  letterSpacing: '-0.036em',
                  mb: 1.75,
                }}
              >
                <TextMaskReveal>{t('services.title')}</TextMaskReveal>
              </Typography>
              <Typography
                sx={{
                  color: MIT_COLORS.slate,
                  fontSize: '1.05rem',
                  lineHeight: 1.72,
                  maxWidth: '54ch',
                  textWrap: 'pretty',
                }}
              >
                {t('services.subtitle')}
              </Typography>
            </Box>
          </Reveal>

          <Grid container spacing={{ xs: 5, lg: 7 }} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 5.8 }}>
              <Reveal>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, mb: 2.25 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: MIT_RADII.sm,
                      bgcolor: MIT_COLORS.cobalt,
                      color: MIT_COLORS.white,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <AcUnitRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />
                  </Box>
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: MIT_FONTS.display,
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: MIT_COLORS.cobalt,
                    }}
                  >
                    {t('services.refBadge')}
                  </Typography>
                </Box>

                <Typography
                  component="h3"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    fontWeight: 800,
                    color: MIT_COLORS.navy,
                    letterSpacing: '-0.032em',
                    lineHeight: 1.08,
                    mb: 2.25,
                  }}
                >
                  {t('services.refTitle')}
                </Typography>

                <Typography
                  sx={{
                    color: MIT_COLORS.slate,
                    fontSize: '1.05rem',
                    lineHeight: 1.76,
                    maxWidth: '50ch',
                    textWrap: 'pretty',
                    mb: 3.5,
                  }}
                >
                  {t('services.refDesc')}
                </Typography>

                <Box
                  component="ul"
                  sx={{
                    listStyle: 'none',
                    p: 0,
                    m: 0,
                    mb: 4,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1.15,
                  }}
                >
                  {refTags.map((tag, idx) => (
                    <Box
                      component="li"
                      key={idx}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.9,
                        px: 1.65,
                        py: 0.65,
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: MIT_COLORS.navy,
                        bgcolor: MIT_COLORS.mineral,
                        borderRadius: MIT_RADII.xs,
                        border: `1px solid ${MIT_COLORS.border}`,
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: MIT_COLORS.cobalt,
                        }}
                      />
                      {tag}
                    </Box>
                  ))}
                </Box>

                <Link
                  href="#servicio-refrigeracion"
                  onClick={(e) => navigateToSection(e, 'servicio-refrigeracion')}
                  underline="none"
                  sx={ctaLinkSx(DIVISION_THEMES.refrigeracion.accent, DIVISION_THEMES.refrigeracion.accentDark)}
                >
                  <span>{t('common.exploreService')}</span>
                  <ArrowForwardRoundedIcon
                    className="service-cta-arrow"
                    aria-hidden="true"
                    sx={{ fontSize: 18, transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}` }}
                  />
                </Link>
              </Reveal>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.2 }}>
              <Reveal delayMs={100} offsetY={24} scale={0.97}>
                <ParallaxFrame distance={10}>
                  <Box
                    sx={{
                      aspectRatio: '16 / 10',
                      width: '100%',
                      maxWidth: { lg: 600 },
                      ml: { lg: 'auto' },
                      borderRadius: MIT_RADII.md,
                      overflow: 'hidden',
                      bgcolor: MIT_COLORS.navyDeep,
                      boxShadow: MIT_SHADOWS.elevated,
                      '& img': { transition: `transform 600ms ${MIT_MOTION.ease}` },
                      '&:hover img': { transform: 'scale(1.035)' },
                    }}
                  >
                    <SmartImage
                      src={refPhoto?.image_url || ''}
                      alt={refPhoto?.titulo || t('services.refTitle')}
                      widthHint={1280}
                      surface="dark"
                    />
                  </Box>
                </ParallaxFrame>
              </Reveal>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* DIVISION 2: ELECTRICIDAD — Layered Navy-to-Royal-Blue Gradient + Subtle Geometric Facets */}
      <Box
        id="electricidad"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: MIT_COLORS.navy,
          backgroundImage:
            'radial-gradient(ellipse 55% 75% at 88% 18%, rgba(200, 16, 46, 0.16) 0%, transparent 60%), linear-gradient(132deg, #041427 0%, #08274F 52%, #0E3E78 100%)',
          color: MIT_COLORS.textOnDark,
          pt: { xs: 9.5, md: 15.5 },
          pb: { xs: 9.5, md: 15.5 },
          scrollMarginTop: '76px',
        }}
      >
        <SectionTransition
          variant="angularSlope"
          position="top"
          fill="#EDF4FC"
          accentFill="rgba(59, 147, 255, 0.16)"
          strokeColor="rgba(126, 184, 247, 0.34)"
        />
        <GeometricAccent
          variant="angular"
          strokeColor="rgba(126, 184, 247, 0.13)"
          accentColor="rgba(240, 78, 99, 0.34)"
          sx={{ top: 0, right: 0, opacity: { xs: 0.45, md: 1 } }}
        />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.25, sm: 4, md: 5 } }}>
          <Grid container spacing={{ xs: 3.5, lg: 7 }} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 6.2 }} sx={{ order: { xs: 2, lg: 1 } }}>
              <Reveal delayMs={100} offsetY={24} scale={0.97}>
                <ParallaxFrame distance={10}>
                  <Box
                    sx={{
                      aspectRatio: '16 / 10',
                      width: '100%',
                      maxWidth: { lg: 600 },
                      borderRadius: MIT_RADII.md,
                      overflow: 'hidden',
                      bgcolor: MIT_COLORS.navyDeep,
                      boxShadow: MIT_SHADOWS.darkStage,
                      '& img': { transition: `transform 600ms ${MIT_MOTION.ease}` },
                      '&:hover img': { transform: 'scale(1.035)' },
                    }}
                  >
                    <SmartImage
                      src={elecPhoto?.image_url || ''}
                      alt={elecPhoto?.titulo || t('services.elecTitle')}
                      widthHint={1280}
                      surface="dark"
                    />
                  </Box>
                </ParallaxFrame>
              </Reveal>
            </Grid>

            <Grid size={{ xs: 12, lg: 5.8 }} sx={{ order: { xs: 1, lg: 2 } }}>
              <Reveal>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, mb: 2.25 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: MIT_RADII.sm,
                      bgcolor: MIT_COLORS.crimson,
                      color: MIT_COLORS.white,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <BoltRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />
                  </Box>
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: MIT_FONTS.display,
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: MIT_COLORS.crimsonBright,
                    }}
                  >
                    {t('services.elecBadge')}
                  </Typography>
                </Box>

                <Typography
                  component="h3"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    fontWeight: 800,
                    color: MIT_COLORS.white,
                    letterSpacing: '-0.032em',
                    lineHeight: 1.08,
                    mb: 2.25,
                  }}
                >
                  {t('services.elecTitle')}
                </Typography>

                <Typography
                  sx={{
                    color: MIT_COLORS.textOnDarkMuted,
                    fontSize: '1.05rem',
                    lineHeight: 1.76,
                    letterSpacing: '0.004em',
                    maxWidth: '50ch',
                    textWrap: 'pretty',
                    mb: 3.5,
                  }}
                >
                  {t('services.elecDesc')}
                </Typography>

                <Box
                  component="ul"
                  sx={{
                    listStyle: 'none',
                    p: 0,
                    m: 0,
                    mb: 4,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1.15,
                  }}
                >
                  {elecTags.map((tag, idx) => (
                    <Box
                      component="li"
                      key={idx}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.9,
                        px: 1.65,
                        py: 0.65,
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: MIT_COLORS.white,
                        bgcolor: 'rgba(255, 255, 255, 0.06)',
                        borderRadius: MIT_RADII.xs,
                        border: `1px solid ${MIT_COLORS.borderDark}`,
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: MIT_COLORS.crimsonBright,
                        }}
                      />
                      {tag}
                    </Box>
                  ))}
                </Box>

                <Link
                  href="#servicio-electricidad"
                  onClick={(e) => navigateToSection(e, 'servicio-electricidad')}
                  underline="none"
                  sx={ctaLinkSx(DIVISION_THEMES.electricidad.accent, DIVISION_THEMES.electricidad.accentDark)}
                >
                  <span>{t('common.exploreService')}</span>
                  <ArrowForwardRoundedIcon
                    className="service-cta-arrow"
                    aria-hidden="true"
                    sx={{ fontSize: 18, transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}` }}
                  />
                </Link>
              </Reveal>
            </Grid>
          </Grid>
        </Container>
        <SectionTransition
          variant="angularSlope"
          position="bottom"
          fill="#EFF5FC"
          accentFill="rgba(200, 16, 46, 0.14)"
          strokeColor="rgba(240, 78, 99, 0.3)"
        />
      </Box>

      {/* DIVISION 3: SISTEMAS INFORMÁTICOS — Luminous Glacier-Blue Gradient + Subtle Tech Geometry */}
      <Box
        id="sistemas-informaticos"
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: MIT_COLORS.iceTint,
          backgroundImage: 'linear-gradient(180deg, #EFF5FC 0%, #E7F0FA 48%, #F4F8FD 100%)',
          color: MIT_COLORS.ink,
          pt: { xs: 6, md: 11.5 },
          pb: { xs: 6, md: 11.5 },
          scrollMarginTop: '76px',
        }}
      >
        <GeometricAccent
          variant="gridNodes"
          strokeColor="rgba(6, 30, 56, 0.08)"
          accentColor="rgba(0, 87, 184, 0.28)"
          sx={{ bottom: -24, left: -24, display: { xs: 'none', md: 'block' } }}
        />
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.25, sm: 4, md: 5 } }}>
          <Grid container spacing={{ xs: 3.5, lg: 7 }} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 5.8 }}>
              <Reveal>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, mb: 2.25 }}>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: MIT_RADII.sm,
                      bgcolor: MIT_COLORS.navy,
                      color: MIT_COLORS.white,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <ComputerRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />
                  </Box>
                  <Typography
                    component="span"
                    sx={{
                      fontFamily: MIT_FONTS.display,
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: MIT_COLORS.navy,
                    }}
                  >
                    {t('services.sisBadge')}
                  </Typography>
                </Box>

                <Typography
                  component="h3"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                    fontWeight: 800,
                    color: MIT_COLORS.navy,
                    letterSpacing: '-0.032em',
                    lineHeight: 1.08,
                    mb: 2.25,
                  }}
                >
                  {t('services.sisTitle')}
                </Typography>

                <Typography
                  sx={{
                    color: MIT_COLORS.slate,
                    fontSize: '1.05rem',
                    lineHeight: 1.76,
                    maxWidth: '50ch',
                    textWrap: 'pretty',
                    mb: 3.5,
                  }}
                >
                  {t('services.sisDesc')}
                </Typography>

                <Box
                  component="ul"
                  sx={{
                    listStyle: 'none',
                    p: 0,
                    m: 0,
                    mb: 4,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 1.15,
                  }}
                >
                  {sisTags.map((tag, idx) => (
                    <Box
                      component="li"
                      key={idx}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.9,
                        px: 1.65,
                        py: 0.65,
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: MIT_COLORS.navy,
                        bgcolor: MIT_COLORS.white,
                        borderRadius: MIT_RADII.xs,
                        border: `1px solid ${MIT_COLORS.border}`,
                      }}
                    >
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: MIT_COLORS.navy,
                        }}
                      />
                      {tag}
                    </Box>
                  ))}
                </Box>

                <Link
                  href="#servicio-sistemas"
                  onClick={(e) => navigateToSection(e, 'servicio-sistemas')}
                  underline="none"
                  sx={ctaLinkSx(DIVISION_THEMES.sistemas.accent, DIVISION_THEMES.sistemas.accentDark)}
                >
                  <span>{t('common.exploreService')}</span>
                  <ArrowForwardRoundedIcon
                    className="service-cta-arrow"
                    aria-hidden="true"
                    sx={{ fontSize: 18, transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}` }}
                  />
                </Link>
              </Reveal>
            </Grid>

            <Grid size={{ xs: 12, lg: 6.2 }}>
              <Reveal delayMs={100} offsetY={24} scale={0.97}>
                <ParallaxFrame distance={10}>
                  <Box
                    sx={{
                      aspectRatio: '16 / 10',
                      width: '100%',
                      maxWidth: { lg: 600 },
                      ml: { lg: 'auto' },
                      borderRadius: MIT_RADII.md,
                      overflow: 'hidden',
                      bgcolor: MIT_COLORS.navyDeep,
                      boxShadow: MIT_SHADOWS.elevated,
                      '& img': { transition: `transform 600ms ${MIT_MOTION.ease}` },
                      '&:hover img': { transform: 'scale(1.035)' },
                    }}
                  >
                    <SmartImage
                      src={sisPhoto?.image_url || ''}
                      alt={sisPhoto?.titulo || t('services.sisTitle')}
                      widthHint={1200}
                      surface="dark"
                    />
                  </Box>
                </ParallaxFrame>
              </Reveal>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Services;
