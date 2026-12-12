import React, { useState } from 'react';
import { Box, Container, Grid, Link, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useAppTranslation } from '../../i18n/translate';
import Reveal, { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { MIT_COLORS, MIT_FONTS, MIT_MOTION, MIT_RADII } from '../../theme/tokens';

const FAQ_IDS = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6'] as const;

const Faq: React.FC = () => {
  const { t } = useAppTranslation();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <Box
      component="section"
      id="preguntas"
      sx={{
        py: { xs: 6.5, md: 14 },
        bgcolor: MIT_COLORS.white,
        color: MIT_COLORS.ink,
        scrollMarginTop: '76px',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.25, sm: 4, md: 5 } }}>
        <Grid container spacing={{ xs: 3.5, lg: 8 }} sx={{ alignItems: 'flex-start' }}>
          {/* Sticky Editorial Left Column */}
          <Grid
            size={{ xs: 12, lg: 4.6 }}
            sx={{ position: { lg: 'sticky' }, top: { lg: 108 } }}
          >
            <Reveal>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2.3rem', sm: '2.85rem', md: '3.45rem' },
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.036em',
                  color: MIT_COLORS.navy,
                  mb: 2.25,
                  textWrap: 'balance',
                }}
              >
                <TextMaskReveal>{t('faq.title')}</TextMaskReveal>
              </Typography>

              <Typography
                sx={{
                  color: MIT_COLORS.slate,
                  fontSize: { xs: '0.98rem', md: '1.04rem' },
                  lineHeight: 1.7,
                  maxWidth: '42ch',
                  textWrap: 'pretty',
                  mb: { xs: 2.5, md: 4 },
                }}
              >
                {t('faq.subtitle')}
              </Typography>

              <Link
                href="#contacto"
                onClick={(e) => navigateToSection(e, 'contacto')}
                underline="none"
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.1,
                  fontFamily: MIT_FONTS.display,
                  fontWeight: 700,
                  fontSize: '0.96rem',
                  color: MIT_COLORS.cobalt,
                  pb: 0.5,
                  borderBottom: `2px solid ${MIT_COLORS.cobalt}`,
                  transition: `color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                  '&:hover': {
                    color: MIT_COLORS.navy,
                    borderColor: MIT_COLORS.navy,
                    '& .faq-cta-arrow': {
                      transform: 'translateX(4px)',
                    },
                  },
                }}
              >
                <span>{t('faq.contactPrompt')}</span>
                <ArrowForwardRoundedIcon
                  className="faq-cta-arrow"
                  aria-hidden="true"
                  sx={{
                    fontSize: 18,
                    transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                  }}
                />
              </Link>
            </Reveal>
          </Grid>

          {/* Open Minimalist Hairline Accordion (Staggered Entrance) */}
          <Grid size={{ xs: 12, lg: 7.4 }}>
            <Box sx={{ borderTop: `1px solid ${MIT_COLORS.borderStrong}` }}>
              {FAQ_IDS.map((id, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${id}`;
                const buttonId = `faq-trigger-${id}`;

                return (
                  <Reveal key={id} delayMs={idx * 55} offsetY={16}>
                    <Box
                      sx={{
                        borderBottom: `1px solid ${MIT_COLORS.border}`,
                      }}
                    >
                      <Box
                        component="button"
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(idx)}
                        sx={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: { xs: 2, sm: 3 },
                          py: { xs: 2, md: 3.25 },
                          px: 0,
                          border: 0,
                          bgcolor: 'transparent',
                          cursor: 'pointer',
                          textAlign: 'left',
                          '&:hover .faq-question': {
                            color: MIT_COLORS.cobalt,
                          },
                        }}
                      >
                        <Typography
                          className="faq-question"
                          component="span"
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontSize: { xs: '1.08rem', sm: '1.22rem' },
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            color: isOpen ? MIT_COLORS.cobalt : MIT_COLORS.navy,
                            lineHeight: 1.34,
                            transition: `color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                          }}
                        >
                          {t(`faq.items.${id}.q`)}
                        </Typography>

                        <Box
                          aria-hidden="true"
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: MIT_RADII.xs,
                            border: `1px solid ${isOpen ? MIT_COLORS.cobalt : MIT_COLORS.borderStrong}`,
                            bgcolor: isOpen ? MIT_COLORS.cobalt : 'transparent',
                            color: isOpen ? MIT_COLORS.white : MIT_COLORS.navy,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                          }}
                        >
                          <AddRoundedIcon
                            sx={{
                              fontSize: 20,
                              transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                              transition: `transform ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
                            }}
                          />
                        </Box>
                      </Box>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <Box
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            component={motion.div}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: MIT_EASE }}
                            sx={{ overflow: 'hidden' }}
                          >
                            <Box sx={{ pr: { xs: 1, sm: 7 }, pb: { xs: 2.25, md: 3.75 } }}>
                              <Typography
                                sx={{
                                  color: MIT_COLORS.slate,
                                  fontSize: '1rem',
                                  lineHeight: 1.76,
                                  maxWidth: '64ch',
                                  textWrap: 'pretty',
                                }}
                              >
                                {t(`faq.items.${id}.a`)}
                              </Typography>
                            </Box>
                          </Box>
                        )}
                      </AnimatePresence>
                    </Box>
                  </Reveal>
                );
              })}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Faq;
