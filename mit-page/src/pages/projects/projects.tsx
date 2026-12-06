import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button as MuiButton,
  Container,
  Dialog,
  Grid,
  IconButton,
  Skeleton,
  Typography,
} from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import OpenInFullRoundedIcon from '@mui/icons-material/OpenInFullRounded';
import PauseRoundedIcon from '@mui/icons-material/PauseRounded';
import PlayArrowRoundedIcon from '@mui/icons-material/PlayArrowRounded';
import { useAppTranslation } from '../../i18n/translate';
import SmartImage from '../../components/media/SmartImage';
import Reveal, { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { useImageGallery } from '../../hooks/useImageGallery';
import type { ImageGalleryItem } from '../../interfaces/image_gallery/imageGallery';
import { DIVISION_THEMES, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

const ALL_CATEGORY_ID = 'all';
const STAGE_DURATION_MS = 6000;

function getCategoryAccent(categoryId?: number): string {
  if (categoryId === 40) return DIVISION_THEMES.electricidad.accentOnDark;
  if (categoryId === 39) return DIVISION_THEMES.sistemas.accentOnDark;
  return DIVISION_THEMES.refrigeracion.accentOnDark;
}

const Projects: React.FC = () => {
  const { t } = useAppTranslation();
  const { images, loading, error, refetch } = useImageGallery();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(ALL_CATEGORY_ID);
  const [stageIndex, setStageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const categoryTabs = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    for (const img of images) {
      if (img.categoria) {
        const key = String(img.categoria.id);
        const existing = map.get(key);
        if (existing) {
          existing.count += 1;
        } else {
          map.set(key, { label: img.categoria.nombre, count: 1 });
        }
      }
    }
    return [
      { id: ALL_CATEGORY_ID, label: t('projects.allCategory'), count: images.length },
      ...Array.from(map.entries()).map(([id, info]) => ({
        id,
        label: info.label,
        count: info.count,
      })),
    ];
  }, [images, t]);

  const filteredImages = useMemo<ImageGalleryItem[]>(
    () =>
      activeCategoryId === ALL_CATEGORY_ID
        ? images
        : images.filter((img) => String(img.categoria?.id) === activeCategoryId),
    [images, activeCategoryId],
  );

  useEffect(() => {
    setStageIndex(0);
  }, [activeCategoryId]);

  useEffect(() => {
    if (isPaused || selectedIndex !== null || filteredImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % filteredImages.length);
    }, STAGE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedIndex, filteredImages.length, stageIndex]);

  const featuredItem = filteredImages[stageIndex] ?? filteredImages[0] ?? null;

  const selectedProject =
    selectedIndex !== null && filteredImages[selectedIndex]
      ? filteredImages[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredImages.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredImages.length) % filteredImages.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredImages.length]);

  return (
    <>
      <Box
        component="section"
        id="proyectos"
        sx={{
          position: 'relative',
          py: { xs: 10, md: 14 },
          bgcolor: MIT_COLORS.navyDeep,
          backgroundImage:
            'radial-gradient(ellipse 70% 50% at 50% 25%, rgba(0, 87, 184, 0.16) 0%, transparent 70%)',
          color: MIT_COLORS.textOnDark,
          borderTop: `1px solid ${MIT_COLORS.borderDark}`,
          scrollMarginTop: '76px',
          overflow: 'hidden',
        }}
      >
        <Container
          maxWidth="xl"
          sx={{ px: { xs: 2.5, sm: 4, md: 5 }, position: 'relative', zIndex: 2 }}
        >
          <Reveal>
            <Grid
              container
              spacing={{ xs: 3, md: 4 }}
              sx={{ alignItems: 'flex-end', mb: { xs: 4.5, md: 6 } }}
            >
              <Grid size={{ xs: 12, lg: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                  <Box
                    aria-hidden="true"
                    sx={{ width: 24, height: 2, bgcolor: MIT_COLORS.crimsonBright }}
                  />
                  <Typography
                    component="span"
                    sx={{ fontSize: '0.84rem', fontWeight: 600, color: MIT_COLORS.textOnDarkMuted }}
                  >
                    {t('projects.badge')}
                  </Typography>
                </Box>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2.15rem', md: '3.35rem' },
                    fontWeight: 700,
                    color: MIT_COLORS.white,
                    lineHeight: 1.04,
                    letterSpacing: '-0.035em',
                  }}
                >
                  <TextMaskReveal>{t('projects.title')}</TextMaskReveal>
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, lg: 6 }}>
                <Typography
                  sx={{
                    color: MIT_COLORS.textOnDarkMuted,
                    fontSize: '1rem',
                    lineHeight: 1.68,
                    maxWidth: 500,
                    ml: { lg: 'auto' },
                  }}
                >
                  {t('projects.subtitle')}
                </Typography>
              </Grid>
            </Grid>
          </Reveal>

          {/* Category Filter Bar with Shared-Layout Spring Pill */}
          {!error && images.length > 0 && (
            <Box
              role="group"
              aria-label={t('projects.filterAria')}
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1,
                pb: 3,
                mb: 4.5,
                borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
              }}
            >
              {categoryTabs.map((tab) => {
                const isSelected = activeCategoryId === tab.id;
                return (
                  <MuiButton
                    key={tab.id}
                    onClick={() => {
                      setActiveCategoryId(tab.id);
                      setSelectedIndex(null);
                    }}
                    aria-pressed={isSelected}
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      px: 2.25,
                      py: 0.95,
                      borderRadius: '4px',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: isSelected ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                      border: `1px solid ${
                        isSelected ? MIT_COLORS.cobalt : MIT_COLORS.borderDark
                      }`,
                      gap: 1,
                      '&:hover': {
                        color: MIT_COLORS.white,
                        bgcolor: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.06)',
                      },
                    }}
                  >
                    {isSelected && (
                      <Box
                        component={motion.span}
                        layoutId="mit-projects-filter-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        aria-hidden="true"
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          bgcolor: MIT_COLORS.cobalt,
                          zIndex: 0,
                        }}
                      />
                    )}
                    <Box component="span" sx={{ position: 'relative', zIndex: 1 }}>
                      {tab.label}
                    </Box>
                    <Box
                      component="span"
                      sx={{
                        position: 'relative',
                        zIndex: 1,
                        fontSize: '0.74rem',
                        fontVariantNumeric: 'tabular-nums',
                        opacity: isSelected ? 0.92 : 0.7,
                      }}
                    >
                      ({tab.count})
                    </Box>
                  </MuiButton>
                );
              })}
            </Box>
          )}

          {loading && (
            <Skeleton
              variant="rectangular"
              sx={{
                bgcolor: 'rgba(255,255,255,0.08)',
                borderRadius: '4px',
                aspectRatio: '16 / 9',
                width: '100%',
                height: 'auto',
              }}
            />
          )}

          {!loading && error && (
            <Box sx={{ maxWidth: 480, mx: 'auto', textAlign: 'center', py: 4 }}>
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
              <MuiButton variant="outlined" color="error" onClick={refetch}>
                {t('projects.retryBtn')}
              </MuiButton>
            </Box>
          )}

          {!loading && !error && filteredImages.length > 0 && featuredItem && (
            <Reveal delayMs={40}>
              {/* Single-Stage Cinematographic Showcase (Zero Duplicate Photos) */}
              <Box
                sx={{
                  borderRadius: '4px',
                  overflow: 'hidden',
                  border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                  bgcolor: MIT_COLORS.navy,
                  boxShadow: '0 28px 64px -20px rgba(0, 0, 0, 0.65)',
                }}
              >
                <Grid container>
                  <Grid size={{ xs: 12, lg: 7.5 }}>
                    <Box
                      sx={{
                        position: 'relative',
                        aspectRatio: { xs: '16 / 10', lg: '16 / 10' },
                        width: '100%',
                        overflow: 'hidden',
                        bgcolor: MIT_COLORS.navyDeep,
                      }}
                    >
                      <AnimatePresence mode="wait">
                        <Box
                          key={featuredItem.id}
                          component={motion.div}
                          initial={{ opacity: 0, scale: 1.04 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.45, ease: MIT_EASE }}
                          onClick={() => setSelectedIndex(stageIndex)}
                          sx={{ position: 'absolute', inset: 0, cursor: 'pointer' }}
                        >
                          <SmartImage
                            src={featuredItem.image_url}
                            alt={featuredItem.titulo}
                            widthHint={1400}
                            surface="dark"
                          />
                        </Box>
                      </AnimatePresence>

                      <IconButton
                        onClick={() => setSelectedIndex(stageIndex)}
                        aria-label={t('projects.inspectWork')}
                        sx={{
                          position: 'absolute',
                          bottom: 14,
                          right: 14,
                          zIndex: 2,
                          width: 40,
                          height: 40,
                          borderRadius: '4px',
                          bgcolor: 'rgba(4, 20, 39, 0.78)',
                          border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                          color: MIT_COLORS.white,
                          '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
                        }}
                      >
                        <OpenInFullRoundedIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  </Grid>

                  <Grid
                    size={{ xs: 12, lg: 4.5 }}
                    sx={{
                      p: { xs: 3, md: 4.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      borderLeft: { lg: `1px solid ${MIT_COLORS.borderDark}` },
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <Box
                        key={featuredItem.id}
                        component={motion.div}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: MIT_EASE }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                          <Box
                            aria-hidden="true"
                            sx={{
                              width: 20,
                              height: 2,
                              bgcolor: getCategoryAccent(featuredItem.categoria?.id),
                            }}
                          />
                          <Typography
                            component="span"
                            sx={{
                              fontSize: '0.78rem',
                              fontWeight: 600,
                              color: getCategoryAccent(featuredItem.categoria?.id),
                            }}
                          >
                            {t('projects.featuredLabel')}
                            {featuredItem.categoria ? ` · ${featuredItem.categoria.nombre}` : ''}
                          </Typography>
                        </Box>

                        <Typography
                          component="h3"
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontSize: { xs: '1.5rem', md: '2.05rem' },
                            fontWeight: 700,
                            color: MIT_COLORS.white,
                            lineHeight: 1.14,
                            letterSpacing: '-0.025em',
                            mb: 2,
                          }}
                        >
                          {featuredItem.titulo}
                        </Typography>

                        <Typography
                          sx={{
                            color: MIT_COLORS.textOnDarkMuted,
                            lineHeight: 1.72,
                            fontSize: '0.96rem',
                          }}
                        >
                          {featuredItem.descripcion || t('projects.noDescription')}
                        </Typography>
                      </Box>
                    </AnimatePresence>

                    <Box
                      sx={{
                        mt: 4,
                        pt: 2.5,
                        borderTop: `1px solid ${MIT_COLORS.borderDark}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 2,
                      }}
                    >
                      {/* Capsule-morph dots */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                        {filteredImages.map((img, idx) => {
                          const isCurrent = idx === stageIndex;
                          return (
                            <Box
                              key={img.id}
                              component="button"
                              type="button"
                              aria-label={img.titulo}
                              onClick={() => setStageIndex(idx)}
                              sx={{
                                p: 0,
                                border: 0,
                                cursor: 'pointer',
                                height: 6,
                                width: isCurrent ? 24 : 7,
                                borderRadius: '3px',
                                bgcolor: isCurrent
                                  ? MIT_COLORS.cobaltBright
                                  : 'rgba(214, 223, 232, 0.28)',
                                transition: `width ${MIT_MOTION.base} ${MIT_MOTION.ease}, background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                              }}
                            />
                          );
                        })}
                      </Box>

                      {filteredImages.length > 1 && (
                        <Box sx={{ display: 'flex', gap: 0.75 }}>
                          <IconButton
                            size="small"
                            aria-label={t('common.previous')}
                            onClick={() =>
                              setStageIndex(
                                (stageIndex - 1 + filteredImages.length) % filteredImages.length,
                              )
                            }
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: '4px',
                              border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                              color: MIT_COLORS.white,
                              '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
                            }}
                          >
                            <ChevronLeftRoundedIcon fontSize="small" />
                          </IconButton>
                          <IconButton
                            size="small"
                            aria-label={
                              isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')
                            }
                            onClick={() => setIsPaused((prev) => !prev)}
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: '4px',
                              border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                              color: MIT_COLORS.white,
                              '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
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
                            aria-label={t('common.next')}
                            onClick={() => setStageIndex((stageIndex + 1) % filteredImages.length)}
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: '4px',
                              border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                              color: MIT_COLORS.white,
                              '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
                            }}
                          >
                            <ChevronRightRoundedIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )}
                    </Box>
                  </Grid>
                </Grid>

                {/* Architectural Numbered Project Selector Index (Zero Duplicate Images) */}
                {filteredImages.length > 1 && (
                  <Box
                    sx={{
                      borderTop: `1px solid ${MIT_COLORS.borderDark}`,
                      bgcolor: MIT_COLORS.navyDeep,
                      display: 'grid',
                      gridTemplateColumns: {
                        xs: '1fr',
                        sm: 'repeat(2, 1fr)',
                        lg: `repeat(${Math.min(filteredImages.length, 6)}, 1fr)`,
                      },
                    }}
                  >
                    {filteredImages.map((item, idx) => {
                      const isCurrent = idx === stageIndex;
                      const accent = getCategoryAccent(item.categoria?.id);
                      return (
                        <Box
                          key={item.id}
                          component="button"
                          type="button"
                          onClick={() => setStageIndex(idx)}
                          aria-pressed={isCurrent}
                          sx={{
                            position: 'relative',
                            textAlign: 'left',
                            p: { xs: 1.75, md: 2.25 },
                            border: 0,
                            borderRight: {
                              xs: 'none',
                              lg:
                                idx < filteredImages.length - 1
                                  ? `1px solid ${MIT_COLORS.borderDark}`
                                  : 'none',
                            },
                            borderBottom: {
                              xs: `1px solid ${MIT_COLORS.borderDark}`,
                              lg: 'none',
                            },
                            cursor: 'pointer',
                            bgcolor: isCurrent ? 'rgba(255, 255, 255, 0.06)' : 'transparent',
                            transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                            '&:hover': {
                              bgcolor: 'rgba(255, 255, 255, 0.05)',
                            },
                          }}
                        >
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
                                key={`${stageIndex}-${activeCategoryId}-${isPaused ? 'p' : 'r'}`}
                                initial={{ scaleX: isPaused ? 1 : 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{
                                  duration: isPaused ? 0 : STAGE_DURATION_MS / 1000,
                                  ease: 'linear',
                                }}
                                style={{
                                  transformOrigin: '0% 50%',
                                  height: '100%',
                                  width: '100%',
                                  backgroundColor: accent,
                                }}
                              />
                            </Box>
                          )}

                          <Typography
                            sx={{
                              fontFamily: MIT_FONTS.display,
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              color: isCurrent ? accent : MIT_COLORS.textOnDarkMuted,
                              fontVariantNumeric: 'tabular-nums',
                              mb: 0.4,
                            }}
                          >
                            {String(idx + 1).padStart(2, '0')}
                            {item.categoria ? ` · ${item.categoria.nombre}` : ''}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: MIT_FONTS.display,
                              fontSize: '0.86rem',
                              fontWeight: isCurrent ? 700 : 500,
                              color: isCurrent ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                              lineHeight: 1.3,
                            }}
                          >
                            {item.titulo}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>
                )}
              </Box>
            </Reveal>
          )}

          {!loading && !error && filteredImages.length === 0 && (
            <Typography sx={{ textAlign: 'center', color: MIT_COLORS.textOnDarkMuted, py: 6 }}>
              {t('projects.emptyCategory')}
            </Typography>
          )}
        </Container>
      </Box>

      {/* Cinematographic Project Lightbox Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedIndex(null)}
        maxWidth="lg"
        fullWidth
        sx={{
          '& .MuiBackdrop-root': {
            bgcolor: 'rgba(4, 20, 39, 0.88)',
            backdropFilter: 'blur(6px)',
          },
          '& .MuiDialog-paper': {
            bgcolor: MIT_COLORS.navy,
            color: MIT_COLORS.textOnDark,
            borderRadius: '4px',
            overflow: 'hidden',
            border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
          },
        }}
      >
        {selectedProject && selectedIndex !== null && (
          <Box sx={{ position: 'relative' }}>
            <IconButton
              onClick={() => setSelectedIndex(null)}
              aria-label={t('projects.closeModal')}
              sx={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 10,
                width: 40,
                height: 40,
                borderRadius: '4px',
                bgcolor: 'rgba(4, 20, 39, 0.82)',
                border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                color: MIT_COLORS.white,
                transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                '&:hover': { bgcolor: MIT_COLORS.crimson },
              }}
            >
              <CloseRoundedIcon />
            </IconButton>

            <Grid container>
              <Grid
                size={{ xs: 12, md: 7.5 }}
                sx={{
                  bgcolor: MIT_COLORS.navyDeep,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: { xs: 260, sm: 380, md: 480 },
                }}
              >
                <SmartImage
                  src={selectedProject.image_url}
                  alt={selectedProject.titulo}
                  widthHint={1400}
                  objectFit="cover"
                  surface="dark"
                  sx={{
                    maxHeight: { xs: 340, md: 540 },
                    height: '100%',
                  }}
                />
              </Grid>

              <Grid
                size={{ xs: 12, md: 4.5 }}
                sx={{
                  p: { xs: 3, md: 4 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderLeft: { md: `1px solid ${MIT_COLORS.borderDark}` },
                }}
              >
                <Box>
                  {selectedProject.categoria && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 2 }}>
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 20,
                          height: 2,
                          bgcolor: getCategoryAccent(selectedProject.categoria.id),
                        }}
                      />
                      <Typography
                        component="span"
                        sx={{
                          fontSize: '0.8rem',
                          fontWeight: 600,
                          color: getCategoryAccent(selectedProject.categoria.id),
                        }}
                      >
                        {selectedProject.categoria.nombre}
                      </Typography>
                    </Box>
                  )}

                  <Typography
                    component="h3"
                    sx={{
                      fontFamily: MIT_FONTS.display,
                      fontSize: { xs: '1.45rem', md: '1.7rem' },
                      fontWeight: 700,
                      color: MIT_COLORS.white,
                      lineHeight: 1.2,
                      mb: 2,
                    }}
                  >
                    {selectedProject.titulo}
                  </Typography>

                  <Typography
                    sx={{
                      color: MIT_COLORS.textOnDarkMuted,
                      lineHeight: 1.75,
                      fontSize: '0.96rem',
                    }}
                  >
                    {selectedProject.descripcion || t('projects.noDescription')}
                  </Typography>
                </Box>

                {filteredImages.length > 1 && (
                  <Box
                    sx={{
                      mt: 4,
                      pt: 2.5,
                      borderTop: `1px solid ${MIT_COLORS.borderDark}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: '0.82rem',
                        color: MIT_COLORS.textOnDarkMuted,
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredImages.length).padStart(2, '0')}
                    </Typography>

                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <IconButton
                        size="small"
                        aria-label={t('common.previous')}
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + filteredImages.length) % filteredImages.length,
                          )
                        }
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: '4px',
                          border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                          color: MIT_COLORS.white,
                          '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
                        }}
                      >
                        <ChevronLeftRoundedIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        aria-label={t('common.next')}
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % filteredImages.length)
                        }
                        sx={{
                          width: 38,
                          height: 38,
                          borderRadius: '4px',
                          border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                          color: MIT_COLORS.white,
                          '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
                        }}
                      >
                        <ChevronRightRoundedIcon />
                      </IconButton>
                    </Box>
                  </Box>
                )}
              </Grid>
            </Grid>
          </Box>
        )}
      </Dialog>
    </>
  );
};

export default Projects;
