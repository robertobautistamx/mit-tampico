import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, IconButton, Typography } from '@mui/material';
import { motion } from 'motion/react';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import EngineeringOutlinedIcon from '@mui/icons-material/EngineeringOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useAppTranslation } from '../../i18n/translate';
import GeometricAccent from '../../components/visuals/GeometricAccent';
import Reveal, { TextMaskReveal } from '../../components/motion/Reveal';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION, MIT_RADII } from '../../theme/tokens';

const STEP_DURATION_MS = 4800;

const WhyChooseUs: React.FC = () => {
  const { t } = useAppTranslation();
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const features = [
    {
      id: 'garantia',
      title: t('whyChooseUs.f1Title'),
      description: t('whyChooseUs.f1Desc'),
      icon: <VerifiedOutlinedIcon sx={{ fontSize: 22 }} aria-hidden="true" />,
      accent: MIT_COLORS.cobalt,
      softBg: MIT_COLORS.cobaltSoft,
    },
    {
      id: 'respuesta',
      title: t('whyChooseUs.f2Title'),
      description: t('whyChooseUs.f2Desc'),
      icon: <BoltOutlinedIcon sx={{ fontSize: 22 }} aria-hidden="true" />,
      accent: MIT_COLORS.crimson,
      softBg: MIT_COLORS.crimsonSoft,
    },
    {
      id: 'equipo',
      title: t('whyChooseUs.f3Title'),
      description: t('whyChooseUs.f3Desc'),
      icon: <EngineeringOutlinedIcon sx={{ fontSize: 22 }} aria-hidden="true" />,
      accent: MIT_COLORS.navy,
      softBg: MIT_COLORS.navySoft,
    },
    {
      id: 'soporte',
      title: t('whyChooseUs.f4Title'),
      description: t('whyChooseUs.f4Desc'),
      icon: <SupportAgentOutlinedIcon sx={{ fontSize: 22 }} aria-hidden="true" />,
      accent: MIT_COLORS.cobalt,
      softBg: MIT_COLORS.cobaltSoft,
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % features.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, features.length, activeStep]);

  return (
    <Box
      component="section"
      id="por-que-elegirnos"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        bgcolor: MIT_COLORS.mineral,
        backgroundImage: 'linear-gradient(160deg, #F5F8FC 0%, #EDF3FA 100%)',
        borderTop: `1px solid ${MIT_COLORS.border}`,
        borderBottom: `1px solid ${MIT_COLORS.border}`,
        py: { xs: 6.5, md: 14 },
        color: MIT_COLORS.ink,
      }}
    >
      <GeometricAccent
        variant="gridNodes"
        strokeColor="rgba(0, 87, 184, 0.1)"
        accentColor="rgba(0, 87, 184, 0.28)"
        sx={{ top: -20, right: -20, display: { xs: 'none', md: 'block' } }}
      />
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, px: { xs: 2.25, sm: 4, md: 5 } }}>
        <Reveal>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 2.25,
              mb: { xs: 4, md: 8.5 },
            }}
          >
            <Box sx={{ maxWidth: '58ch' }}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2.35rem', sm: '3rem', md: '3.6rem' },
                  fontWeight: 800,
                  color: MIT_COLORS.navy,
                  lineHeight: 1.04,
                  letterSpacing: '-0.036em',
                  mb: 1.75,
                }}
              >
                <TextMaskReveal>
                  <span>
                    {t('whyChooseUs.titlePre')}{' '}
                    <Box component="span" sx={{ color: MIT_COLORS.cobalt }}>
                      {t('whyChooseUs.titleHighlight')}
                    </Box>
                  </span>
                </TextMaskReveal>
              </Typography>

              <Typography
                sx={{
                  color: MIT_COLORS.slate,
                  fontSize: '1.05rem',
                  lineHeight: 1.7,
                  maxWidth: '52ch',
                  textWrap: 'pretty',
                }}
              >
                {t('whyChooseUs.subtitle')}
              </Typography>
            </Box>

            <IconButton
              size="small"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')}
              sx={{
                width: 38,
                height: 38,
                flexShrink: 0,
                borderRadius: MIT_RADII.xs,
                border: `1px solid ${MIT_COLORS.borderStrong}`,
                bgcolor: MIT_COLORS.white,
                color: MIT_COLORS.navy,
                transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                '&:hover': {
                  bgcolor: MIT_COLORS.navy,
                  borderColor: MIT_COLORS.navy,
                  color: MIT_COLORS.white,
                },
              }}
            >
              {isPaused ? (
                <PlayArrowRoundedIcon fontSize="small" />
              ) : (
                <PauseRoundedIcon fontSize="small" />
              )}
            </IconButton>
          </Box>
        </Reveal>

        {/* Open 4-Column Unboxed Editorial Row with Staggered Entrance */}
        <Grid container spacing={{ xs: 2.75, sm: 4, lg: 5 }}>
          {features.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <Grid key={item.id} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Reveal delayMs={idx * 90} offsetY={22}>
                  <Box
                    component="button"
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    sx={{
                      width: '100%',
                      position: 'relative',
                      textAlign: 'left',
                      border: 0,
                      p: 0,
                      pt: { xs: 2.25, md: 3.5 },
                      cursor: 'pointer',
                      bgcolor: 'transparent',
                      borderTop: `1px solid ${MIT_COLORS.borderStrong}`,
                      opacity: isActive ? 1 : 0.72,
                      transition: `opacity ${MIT_MOTION.base} ${MIT_MOTION.ease}, transform ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
                      '&:hover': {
                        opacity: 1,
                        transform: 'translateY(-3px)',
                      },
                    }}
                  >
                    {/* Live precision progress bar along the top rule */}
                    {isActive && (
                      <Box
                        aria-hidden="true"
                        sx={{
                          position: 'absolute',
                          top: -1,
                          left: 0,
                          right: 0,
                          height: 2.5,
                          bgcolor: MIT_COLORS.border,
                          overflow: 'hidden',
                        }}
                      >
                        <motion.div
                          key={`${activeStep}-${isPaused ? 'paused' : 'playing'}`}
                          initial={{ scaleX: isPaused ? 1 : 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isPaused ? 0 : STEP_DURATION_MS / 1000,
                            ease: 'linear',
                          }}
                          style={{
                            transformOrigin: '0% 50%',
                            height: '100%',
                            width: '100%',
                            backgroundColor: item.accent,
                          }}
                        />
                      </Box>
                    )}

                    <Box
                      sx={{
                        width: { xs: 38, md: 44 },
                        height: { xs: 38, md: 44 },
                        borderRadius: MIT_RADII.sm,
                        mb: { xs: 1.5, md: 2.75 },
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: isActive ? item.accent : MIT_COLORS.white,
                        color: isActive ? MIT_COLORS.white : item.accent,
                        border: `1px solid ${isActive ? item.accent : MIT_COLORS.border}`,
                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      }}
                    >
                      {item.icon}
                    </Box>

                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '1.26rem', md: '1.36rem' },
                        fontWeight: 700,
                        color: MIT_COLORS.navy,
                        letterSpacing: '-0.022em',
                        lineHeight: 1.24,
                        mb: 1.2,
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        fontSize: '0.98rem',
                        color: MIT_COLORS.slate,
                        lineHeight: 1.72,
                        textWrap: 'pretty',
                      }}
                    >
                      {item.description}
                    </Typography>
                  </Box>
                </Reveal>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyChooseUs;
