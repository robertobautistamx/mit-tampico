import React, { useEffect, useState } from 'react';
import { Box, Container, Grid, IconButton, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import EngineeringOutlinedIcon from '@mui/icons-material/EngineeringOutlined';
import SupportAgentOutlinedIcon from '@mui/icons-material/SupportAgentOutlined';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useAppTranslation } from '../../i18n/translate';
import Reveal, { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

const STEP_DURATION_MS = 4800;

const WhyChooseUs: React.FC = () => {
  const { t } = useAppTranslation();
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const features = [
    {
      num: '01',
      title: t('whyChooseUs.f1Title'),
      description: t('whyChooseUs.f1Desc'),
      icon: <VerifiedOutlinedIcon sx={{ fontSize: 26 }} aria-hidden="true" />,
      accent: MIT_COLORS.cobalt,
    },
    {
      num: '02',
      title: t('whyChooseUs.f2Title'),
      description: t('whyChooseUs.f2Desc'),
      icon: <BoltOutlinedIcon sx={{ fontSize: 26 }} aria-hidden="true" />,
      accent: MIT_COLORS.crimson,
    },
    {
      num: '03',
      title: t('whyChooseUs.f3Title'),
      description: t('whyChooseUs.f3Desc'),
      icon: <EngineeringOutlinedIcon sx={{ fontSize: 26 }} aria-hidden="true" />,
      accent: MIT_COLORS.navy,
    },
    {
      num: '04',
      title: t('whyChooseUs.f4Title'),
      description: t('whyChooseUs.f4Desc'),
      icon: <SupportAgentOutlinedIcon sx={{ fontSize: 26 }} aria-hidden="true" />,
      accent: MIT_COLORS.cobalt,
    },
  ];

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % features.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, features.length, activeStep]);

  const current = features[activeStep];

  return (
    <Box
      component="section"
      id="por-que-elegirnos"
      sx={{
        background: 'linear-gradient(180deg, #F5F7FA 0%, #EBF1F8 100%)',
        py: { xs: 10, md: 14 },
        borderTop: `1px solid ${MIT_COLORS.border}`,
        borderBottom: `1px solid ${MIT_COLORS.border}`,
        color: MIT_COLORS.ink,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
        <Reveal>
          <Grid
            container
            spacing={{ xs: 3, md: 4 }}
            sx={{ alignItems: 'flex-end', mb: { xs: 5, md: 7 } }}
          >
            <Grid size={{ xs: 12, md: 7 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box aria-hidden="true" sx={{ width: 24, height: 2, bgcolor: MIT_COLORS.crimson }} />
                <Typography
                  component="span"
                  sx={{ fontSize: '0.84rem', fontWeight: 600, color: MIT_COLORS.slate }}
                >
                  {t('whyChooseUs.badge')}
                </Typography>
              </Box>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2.15rem', md: '3.25rem' },
                  fontWeight: 700,
                  color: MIT_COLORS.ink,
                  lineHeight: 1.04,
                  letterSpacing: '-0.035em',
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
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: { md: 'flex-end' },
                  gap: 2,
                }}
              >
                <Typography
                  sx={{
                    color: MIT_COLORS.slate,
                    fontSize: '1rem',
                    lineHeight: 1.68,
                    maxWidth: 420,
                  }}
                >
                  {t('whyChooseUs.subtitle')}
                </Typography>
                <IconButton
                  size="small"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')}
                  sx={{
                    width: 36,
                    height: 36,
                    flexShrink: 0,
                    borderRadius: '4px',
                    border: `1px solid ${MIT_COLORS.borderStrong}`,
                    bgcolor: MIT_COLORS.white,
                    color: MIT_COLORS.ink,
                    '&:hover': { bgcolor: MIT_COLORS.navy, color: MIT_COLORS.white },
                  }}
                >
                  {isPaused ? (
                    <PlayArrowRoundedIcon fontSize="small" />
                  ) : (
                    <PauseRoundedIcon fontSize="small" />
                  )}
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </Reveal>

        {/* Interactive Living 4-Pillar Architectural Stage */}
        <Reveal delayMs={80}>
          <Box
            sx={{
              bgcolor: MIT_COLORS.white,
              border: `1px solid ${MIT_COLORS.border}`,
              borderRadius: '4px',
              overflow: 'hidden',
              boxShadow: '0 20px 50px -24px rgba(6, 30, 56, 0.14)',
            }}
          >
            {/* Top 4-Node Precision Progress Rail */}
            <Box
              role="tablist"
              aria-label={t('whyChooseUs.badge')}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
                borderBottom: `1px solid ${MIT_COLORS.border}`,
              }}
            >
              {features.map((item, idx) => {
                const isActive = idx === activeStep;
                return (
                  <Box
                    key={item.num}
                    component="button"
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStep(idx)}
                    sx={{
                      position: 'relative',
                      p: { xs: 2, md: 2.75 },
                      textAlign: 'left',
                      border: 0,
                      cursor: 'pointer',
                      bgcolor: isActive ? MIT_COLORS.mineral : MIT_COLORS.white,
                      borderRight: {
                        xs: idx % 2 === 0 ? `1px solid ${MIT_COLORS.border}` : 'none',
                        md: idx < features.length - 1 ? `1px solid ${MIT_COLORS.border}` : 'none',
                      },
                      borderBottom: {
                        xs: idx < 2 ? `1px solid ${MIT_COLORS.border}` : 'none',
                        md: 'none',
                      },
                      transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      '&:hover': {
                        bgcolor: MIT_COLORS.mineral,
                      },
                    }}
                  >
                    {/* Animated live progress bar on active tab */}
                    {isActive && (
                      <Box
                        aria-hidden="true"
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          height: 3,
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

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.25 }}>
                      <Typography
                        component="span"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                          color: isActive ? item.accent : MIT_COLORS.slateLight,
                        }}
                      >
                        {item.num}
                      </Typography>
                      <Box
                        sx={{
                          color: isActive ? item.accent : MIT_COLORS.slateLight,
                          display: 'inline-flex',
                          transition: `color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        }}
                      >
                        {item.icon}
                      </Box>
                    </Box>

                    <Typography
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '0.92rem', md: '1rem' },
                        fontWeight: 700,
                        color: isActive ? MIT_COLORS.ink : MIT_COLORS.slate,
                        lineHeight: 1.3,
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            {/* Active Pillar Spotlight Panel */}
            <Box
              sx={{
                p: { xs: 3, sm: 4.5, md: 5.5 },
                minHeight: { xs: 190, md: 210 },
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <AnimatePresence mode="wait">
                <Grid
                  key={current.num}
                  component={motion.div}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: MIT_EASE }}
                  container
                  spacing={{ xs: 3, md: 5 }}
                  sx={{ alignItems: 'center', width: '100%' }}
                >
                  <Grid size={{ xs: 12, md: 3.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.25 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '4px',
                          bgcolor: current.accent,
                          color: MIT_COLORS.white,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {current.icon}
                      </Box>
                      <Box>
                        <Typography
                          sx={{
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            color: current.accent,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                          }}
                        >
                          {t('whyChooseUs.stepLabel')} {current.num} / 04
                        </Typography>
                        <Typography
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontSize: { xs: '2.2rem', md: '2.75rem' },
                            fontWeight: 700,
                            lineHeight: 1,
                            color: MIT_COLORS.navy,
                            fontVariantNumeric: 'tabular-nums',
                          }}
                        >
                          {current.num}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid size={{ xs: 12, md: 8.5 }}>
                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '1.5rem', md: '2.1rem' },
                        fontWeight: 700,
                        color: MIT_COLORS.ink,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.15,
                        mb: 1.5,
                      }}
                    >
                      {current.title}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: '1rem', md: '1.14rem' },
                        color: MIT_COLORS.slate,
                        lineHeight: 1.68,
                        maxWidth: 660,
                      }}
                    >
                      {current.description}
                    </Typography>
                  </Grid>
                </Grid>
              </AnimatePresence>
            </Box>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
};

export default WhyChooseUs;
