import React, { useMemo, useState } from 'react';
import { Box, Container, Grid, Link, Typography } from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { useAppTranslation } from '../../i18n/translate';
import { useImageGallery } from '../../hooks/useImageGallery';
import SmartImage from '../../components/media/SmartImage';
import Reveal, { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { DIVISION_THEMES, DivisionKey, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

interface ServiceDivisionItem {
  id: string;
  num: string;
  hash: string;
  division: DivisionKey;
  categoryId: number;
  preferredImageId: number;
  title: string;
  badge: string;
  icon: React.ReactNode;
  tags: string[];
  description: string;
}

const Services: React.FC = () => {
  const { t } = useAppTranslation();
  const { images } = useImageGallery();
  const [activeIndex, setActiveIndex] = useState(0);

  const servicesData = useMemo<ServiceDivisionItem[]>(
    () => [
      {
        id: 'refrigeracion',
        num: '01',
        hash: 'servicio-refrigeracion',
        division: 'refrigeracion',
        categoryId: 38,
        preferredImageId: 2,
        title: t('services.refTitle'),
        badge: t('services.refBadge'),
        icon: <AcUnitRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />,
        tags: [t('services.refTag1'), t('services.refTag2'), t('services.refTag3')],
        description: t('services.refDesc'),
      },
      {
        id: 'electricidad',
        num: '02',
        hash: 'servicio-electricidad',
        division: 'electricidad',
        categoryId: 40,
        preferredImageId: 5,
        title: t('services.elecTitle'),
        badge: t('services.elecBadge'),
        icon: <BoltRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />,
        tags: [t('services.elecTag1'), t('services.elecTag2'), t('services.elecTag3')],
        description: t('services.elecDesc'),
      },
      {
        id: 'sistemas-informaticos',
        num: '03',
        hash: 'servicio-sistemas',
        division: 'sistemas',
        categoryId: 39,
        preferredImageId: 3,
        title: t('services.sisTitle'),
        badge: t('services.sisBadge'),
        icon: <ComputerRoundedIcon sx={{ fontSize: 20 }} aria-hidden="true" />,
        tags: [t('services.sisTag1'), t('services.sisTag2'), t('services.sisTag3')],
        description: t('services.sisDesc'),
      },
    ],
    [t],
  );

  const activeService = servicesData[activeIndex] ?? servicesData[0];
  const activeTheme = DIVISION_THEMES[activeService.division];
  const activePhoto =
    images.find((img) => img.id === activeService.preferredImageId) ||
    images.find((img) => img.categoria?.id === activeService.categoryId);

  return (
    <Box
      component="section"
      id="servicios"
      sx={{
        py: { xs: 10, md: 14 },
        bgcolor: MIT_COLORS.white,
        color: MIT_COLORS.ink,
        scrollMarginTop: '76px',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
        <Reveal>
          <Grid
            container
            spacing={{ xs: 3, md: 4 }}
            sx={{ alignItems: 'flex-end', mb: { xs: 5, md: 8 } }}
          >
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box aria-hidden="true" sx={{ width: 24, height: 2, bgcolor: MIT_COLORS.cobalt }} />
                <Typography
                  component="span"
                  sx={{ fontSize: '0.84rem', fontWeight: 600, color: MIT_COLORS.cobalt }}
                >
                  {t('services.badge')}
                </Typography>
              </Box>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2.15rem', md: '3.35rem' },
                  fontWeight: 700,
                  color: MIT_COLORS.ink,
                  lineHeight: 1.04,
                  letterSpacing: '-0.035em',
                }}
              >
                <TextMaskReveal>{t('services.title')}</TextMaskReveal>
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography
                sx={{
                  color: MIT_COLORS.slate,
                  fontSize: '1.02rem',
                  lineHeight: 1.7,
                  maxWidth: 520,
                  ml: { md: 'auto' },
                }}
              >
                {t('services.subtitle')}
              </Typography>
            </Grid>
          </Grid>
        </Reveal>

        {/* Sticky Split-Screen Division Showcase on Desktop, Stacked Real-Photo Chapters on Mobile */}
        <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'flex-start' }}>
          {/* Left Column: 3 Interactive Division Chapters */}
          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ borderTop: `1px solid ${MIT_COLORS.border}` }}>
              {servicesData.map((service, index) => {
                const divTheme = DIVISION_THEMES[service.division];
                const isActive = index === activeIndex;
                const matchedPhoto =
                  images.find((img) => img.id === service.preferredImageId) ||
                  images.find((img) => img.categoria?.id === service.categoryId);

                return (
                  <Box
                    key={service.id}
                    id={service.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    sx={{
                      position: 'relative',
                      py: { xs: 4, lg: 4.5 },
                      pl: { xs: 0, lg: 3 },
                      pr: { xs: 0, lg: 2 },
                      borderBottom: `1px solid ${MIT_COLORS.border}`,
                      bgcolor: { lg: isActive ? MIT_COLORS.mineral : 'transparent' },
                      cursor: { lg: 'pointer' },
                      scrollMarginTop: '96px',
                      transition: `background-color ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
                    }}
                  >
                    {/* Spring shared-layout active vertical bar on desktop */}
                    {isActive && (
                      <Box
                        component={motion.div}
                        layoutId="mit-service-active-bar"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        aria-hidden="true"
                        sx={{
                          display: { xs: 'none', lg: 'block' },
                          position: 'absolute',
                          top: 0,
                          bottom: 0,
                          left: 0,
                          width: 4,
                          bgcolor: divTheme.accent,
                        }}
                      />
                    )}

                    {/* Inline real photograph on mobile/tablet (< lg) */}
                    <Box
                      sx={{
                        display: { xs: 'block', lg: 'none' },
                        mb: 3,
                        borderRadius: '4px',
                        overflow: 'hidden',
                        border: `1px solid ${MIT_COLORS.border}`,
                        bgcolor: MIT_COLORS.navyDeep,
                      }}
                    >
                      <Box aria-hidden="true" sx={{ height: 3, bgcolor: divTheme.accent }} />
                      <Box sx={{ aspectRatio: '16 / 10', width: '100%' }}>
                        <SmartImage
                          src={matchedPhoto?.image_url || ''}
                          alt={matchedPhoto?.titulo || service.title}
                          widthHint={900}
                          surface="dark"
                        />
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.75 }}>
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 1.25,
                          color: divTheme.accent,
                        }}
                      >
                        <Box
                          sx={{
                            width: 34,
                            height: 34,
                            borderRadius: '4px',
                            bgcolor: isActive ? divTheme.accent : divTheme.softBg,
                            color: isActive ? MIT_COLORS.white : divTheme.accent,
                            border: `1px solid ${divTheme.borderTint}`,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                          }}
                        >
                          {service.icon}
                        </Box>
                        <Typography
                          component="span"
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            letterSpacing: '0.03em',
                          }}
                        >
                          {service.badge}
                        </Typography>
                      </Box>

                      <Typography
                        component="span"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          fontVariantNumeric: 'tabular-nums',
                          color: isActive ? divTheme.accent : MIT_COLORS.slateLight,
                        }}
                      >
                        {service.num}
                      </Typography>
                    </Box>

                    <Typography
                      component="h3"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '1.65rem', md: '2.05rem' },
                        fontWeight: 700,
                        color: MIT_COLORS.ink,
                        letterSpacing: '-0.025em',
                        lineHeight: 1.12,
                        mb: 1.5,
                      }}
                    >
                      {service.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: MIT_COLORS.slate,
                        fontSize: '0.97rem',
                        lineHeight: 1.72,
                        mb: 2.5,
                      }}
                    >
                      {service.description}
                    </Typography>

                    <Box
                      component="ul"
                      sx={{
                        listStyle: 'none',
                        p: 0,
                        m: 0,
                        mb: 3,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 1,
                      }}
                    >
                      {service.tags.map((tag, tagIdx) => (
                        <Box
                          component="li"
                          key={tagIdx}
                          sx={{
                            px: 1.4,
                            py: 0.55,
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: MIT_COLORS.ink,
                            bgcolor: MIT_COLORS.white,
                            border: `1px solid ${MIT_COLORS.border}`,
                            borderLeft: `3px solid ${divTheme.accent}`,
                            borderRadius: '2px',
                          }}
                        >
                          {tag}
                        </Box>
                      ))}
                    </Box>

                    <Link
                      href={`#${service.hash}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateToSection(e, service.hash);
                      }}
                      underline="none"
                      sx={{
                        position: 'relative',
                        overflow: 'hidden',
                        zIndex: 0,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 1.25,
                        px: 2.4,
                        py: 1.15,
                        borderRadius: '4px',
                        bgcolor: divTheme.accent,
                        color: MIT_COLORS.white,
                        fontFamily: MIT_FONTS.display,
                        fontWeight: 600,
                        fontSize: '0.9rem',
                        transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          inset: 0,
                          zIndex: -1,
                          bgcolor: divTheme.accentDark,
                          transform: 'scaleX(0)',
                          transformOrigin: 'left center',
                          transition: `transform 280ms ${MIT_MOTION.ease}`,
                        },
                        '&:hover': {
                          transform: 'translateY(-1px)',
                          '&::before': { transform: 'scaleX(1)' },
                          '& .service-cta-arrow': {
                            transform: 'translateX(4px)',
                          },
                        },
                      }}
                    >
                      <span>{t('common.exploreService')}</span>
                      <ArrowForwardRoundedIcon
                        className="service-cta-arrow"
                        aria-hidden="true"
                        sx={{
                          fontSize: 18,
                          transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        }}
                      />
                    </Link>
                  </Box>
                );
              })}
            </Box>
          </Grid>

          {/* Right Column: Sticky Cinematographic Division Viewport (Desktop lg+) */}
          <Grid
            size={{ xs: 12, lg: 6 }}
            sx={{
              display: { xs: 'none', lg: 'block' },
              position: 'sticky',
              top: 104,
            }}
          >
            <Box
              sx={{
                borderRadius: '4px',
                overflow: 'hidden',
                border: `1px solid ${MIT_COLORS.border}`,
                bgcolor: MIT_COLORS.navyDeep,
                boxShadow: '0 28px 64px -20px rgba(6, 30, 56, 0.28)',
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  height: 4,
                  bgcolor: activeTheme.accent,
                  transition: `background-color ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
                }}
              />

              <Box
                sx={{
                  position: 'relative',
                  aspectRatio: '4 / 3.45',
                  width: '100%',
                  overflow: 'hidden',
                  bgcolor: MIT_COLORS.navyDeep,
                }}
              >
                <AnimatePresence mode="wait">
                  <Box
                    key={activeService.id}
                    component={motion.div}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.5, ease: MIT_EASE }}
                    sx={{ position: 'absolute', inset: 0 }}
                  >
                    <SmartImage
                      src={activePhoto?.image_url || ''}
                      alt={activePhoto?.titulo || activeService.title}
                      widthHint={1280}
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
                      'linear-gradient(180deg, rgba(4, 20, 39, 0.04) 50%, rgba(4, 20, 39, 0.92) 100%)',
                    pointerEvents: 'none',
                  }}
                />

                <Box
                  sx={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    p: 3.5,
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: activeTheme.accentOnDark,
                        mb: 0.5,
                      }}
                    >
                      {t('common.divisionLabel')} {activeService.num} · {activeService.badge}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: '1.6rem',
                        fontWeight: 700,
                        color: MIT_COLORS.white,
                        lineHeight: 1.15,
                      }}
                    >
                      {activeService.title}
                    </Typography>
                    {activePhoto?.titulo && (
                      <Typography sx={{ fontSize: '0.88rem', color: MIT_COLORS.textOnDarkMuted, mt: 0.5 }}>
                        {activePhoto.titulo}
                      </Typography>
                    )}
                  </Box>

                  <Link
                    href={`#${activeService.hash}`}
                    onClick={(e) => navigateToSection(e, activeService.hash)}
                    aria-label={`${t('common.exploreService')}: ${activeService.title}`}
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '4px',
                      bgcolor: MIT_COLORS.white,
                      color: MIT_COLORS.navy,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      '&:hover': {
                        bgcolor: activeTheme.accent,
                        color: MIT_COLORS.white,
                        transform: 'translate(2px, -2px)',
                      },
                    }}
                  >
                    <ArrowOutwardRoundedIcon aria-hidden="true" />
                  </Link>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Services;
