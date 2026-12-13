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
import GeometricAccent from '../../components/visuals/GeometricAccent';
import SectionTransition from '../../components/visuals/SectionTransition';
import Reveal, { MIT_EASE, TextMaskReveal } from '../../components/motion/Reveal';
import { useImageGallery } from '../../hooks/useImageGallery';
import type { ImageGalleryItem } from '../../interfaces/image_gallery/imageGallery';
import {
  DIVISION_THEMES,
  MIT_COLORS,
  MIT_FONTS,
  MIT_MOTION,
  MIT_RADII,
  MIT_SHADOWS,
} from '../../theme/tokens';

const ALL_CATEGORY_ID = 'all';
const STAGE_DURATION_MS = 6000;
const INITIAL_VISIBLE = 6;
const LOAD_STEP = 6;
const MAX_DOTS = 6;

function getCategoryAccent(categoryId?: number): string {
  if (categoryId === 40) return DIVISION_THEMES.electricidad.accentOnDark;
  if (categoryId === 39) return DIVISION_THEMES.sistemas.accentOnDark;
  return DIVISION_THEMES.refrigeracion.accentOnDark;
}

const Projects: React.FC = () => {
  const { t } = useAppTranslation();
  const { images, loading, error, refetch } = useImageGallery();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(ALL_CATEGORY_ID);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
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

  const visibleImages = useMemo<ImageGalleryItem[]>(
    () => filteredImages.slice(0, visibleCount),
    [filteredImages, visibleCount],
  );

  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
    setStageIndex(0);
  }, [activeCategoryId]);

  useEffect(() => {
    if (isPaused || selectedIndex !== null || visibleImages.length <= 1) return;
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % visibleImages.length);
    }, STAGE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedIndex, visibleImages.length, stageIndex]);

  const featuredItem = visibleImages[stageIndex] ?? visibleImages[0] ?? null;
  const hasMore = visibleCount < filteredImages.length;
  const canCollapse = filteredImages.length > INITIAL_VISIBLE && !hasMore;
  const nextBatchSize = Math.min(LOAD_STEP, filteredImages.length - visibleCount);

  const selectedProject =
    selectedIndex !== null && filteredImages[selectedIndex]
      ? filteredImages[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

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
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, filteredImages.length]);

  const darkControlBtnSx = {
    width: 38,
    height: 38,
    borderRadius: MIT_RADII.xs,
    border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
    color: MIT_COLORS.white,
    bgcolor: 'rgba(255, 255, 255, 0.04)',
    transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
    '&:hover': { bgcolor: MIT_COLORS.cobalt, borderColor: MIT_COLORS.cobalt },
  };

  return (
    <>
      <Box
        component="section"
        id="proyectos"
        sx={{
          position: 'relative',
          pt: { xs: 9.5, md: 13.5 },
          pb: { xs: 11, md: 14.5 },
          bgcolor: MIT_COLORS.navyDeep,
          backgroundImage: 'linear-gradient(160deg, #041427 0%, #071F3E 58%, #041427 100%)',
          color: MIT_COLORS.textOnDark,
          overflow: 'hidden',
          scrollMarginTop: '76px',
        }}
      >
        <SectionTransition
          variant="horizonArch"
          position="top"
          fill="#F4F8FD"
          accentFill="rgba(59, 147, 255, 0.14)"
          strokeColor="rgba(126, 184, 247, 0.28)"
        />
        <GeometricAccent
          variant="orbital"
          strokeColor="rgba(126, 184, 247, 0.1)"
          accentColor="rgba(59, 147, 255, 0.34)"
          sx={{ top: -90, right: -90, opacity: { xs: 0.4, md: 0.9 } }}
        />
        <Container
          maxWidth="xl"
          sx={{ px: { xs: 2.25, sm: 4, md: 5 }, position: 'relative', zIndex: 2 }}
        >
          <Reveal>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', lg: 'row' },
                alignItems: { xs: 'flex-start', lg: 'flex-end' },
                justifyContent: 'space-between',
                gap: { xs: 2.5, lg: 4 },
                pb: { xs: 2.5, md: 3 },
                mb: { xs: 3, md: 4 },
                borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  component="h2"
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: { xs: '2.2rem', sm: '2.85rem', md: '3.45rem' },
                    fontWeight: 800,
                    color: MIT_COLORS.white,
                    lineHeight: 1.05,
                    letterSpacing: '-0.036em',
                    mb: 1.25,
                  }}
                >
                  <TextMaskReveal>{t('projects.title')}</TextMaskReveal>
                </Typography>

                <Typography
                  sx={{
                    color: MIT_COLORS.textOnDarkMuted,
                    fontSize: { xs: '0.96rem', md: '1.02rem' },
                    lineHeight: 1.6,
                    letterSpacing: '0.004em',
                    maxWidth: '64ch',
                    textWrap: 'pretty',
                  }}
                >
                  {t('projects.subtitle')}
                </Typography>
              </Box>

              {/* Unified Segmented Category Filter Bar */}
              {!error && images.length > 0 && (
                <Box
                  role="group"
                  aria-label={t('projects.filterAria')}
                  sx={{
                    display: 'inline-flex',
                    flexWrap: 'wrap',
                    flexShrink: 0,
                    gap: 0.5,
                    p: 0.5,
                    borderRadius: MIT_RADII.sm,
                    bgcolor: 'rgba(255, 255, 255, 0.04)',
                    border: `1px solid ${MIT_COLORS.borderDark}`,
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
                          px: { xs: 1.5, sm: 2 },
                          py: 0.85,
                          borderRadius: MIT_RADII.xs,
                          fontSize: '0.86rem',
                          fontWeight: 600,
                          color: isSelected ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                          bgcolor: 'transparent',
                          gap: 0.85,
                          whiteSpace: 'nowrap',
                          '&:hover': {
                            color: MIT_COLORS.white,
                            bgcolor: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.07)',
                          },
                        }}
                      >
                        {isSelected && (
                          <Box
                            component={motion.span}
                            layoutId="mit-projects-filter-bg"
                            transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                            aria-hidden="true"
                            sx={{
                              position: 'absolute',
                              inset: 0,
                              borderRadius: MIT_RADII.xs,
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
                            fontSize: '0.75rem',
                            fontVariantNumeric: 'tabular-nums',
                            opacity: isSelected ? 0.92 : 0.65,
                          }}
                        >
                          ({tab.count})
                        </Box>
                      </MuiButton>
                    );
                  })}
                </Box>
              )}
            </Box>
          </Reveal>

          {loading && (
            <Skeleton
              variant="rectangular"
              sx={{
                bgcolor: 'rgba(255,255,255,0.08)',
                borderRadius: MIT_RADII.md,
                aspectRatio: '16 / 9',
                width: '100%',
                height: 'auto',
              }}
            />
          )}

          {!loading && error && (
            <Box sx={{ maxWidth: 480, mx: 'auto', textAlign: 'center', py: 4 }}>
              <Alert severity="error" sx={{ mb: 2, borderRadius: MIT_RADII.sm }}>
                {error}
              </Alert>
              <MuiButton variant="outlined" color="error" onClick={refetch}>
                {t('projects.retryBtn')}
              </MuiButton>
            </Box>
          )}

          {!loading && !error && filteredImages.length > 0 && featuredItem && (
            <Reveal delayMs={40}>
              {/* Open Asymmetric Spotlight Stage (Zero Duplicate Photos, Zero Box Wrapper) */}
              <Grid container spacing={{ xs: 3, lg: 5.5 }} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, lg: 6.4 }}>
                  <Box
                    sx={{
                      position: 'relative',
                      aspectRatio: '16 / 10',
                      width: '100%',
                      maxWidth: { lg: 640 },
                      borderRadius: MIT_RADII.md,
                      overflow: 'hidden',
                      bgcolor: MIT_COLORS.navy,
                      border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                      boxShadow: MIT_SHADOWS.darkStage,
                    }}
                  >
                    <AnimatePresence mode="wait">
                      <Box
                        key={featuredItem.id}
                        component={motion.div}
                        initial={{ opacity: 0.35, scale: 1.05, clipPath: 'inset(0 0 6% 0 round 14px)' }}
                        animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0 0% 0 round 14px)' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.52, ease: MIT_EASE }}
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
                        bottom: 16,
                        right: 16,
                        zIndex: 2,
                        width: 40,
                        height: 40,
                        borderRadius: MIT_RADII.sm,
                        bgcolor: 'rgba(4, 20, 39, 0.78)',
                        backdropFilter: 'blur(8px)',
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
                  size={{ xs: 12, lg: 5.6 }}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 3.25,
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
                      {featuredItem.categoria && (
                        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2 }}>
                          <Box
                            aria-hidden="true"
                            sx={{
                              width: 7,
                              height: 7,
                              borderRadius: '50%',
                              bgcolor: getCategoryAccent(featuredItem.categoria.id),
                              flexShrink: 0,
                            }}
                          />
                          <Typography
                            component="span"
                            sx={{
                              fontSize: '0.82rem',
                              fontWeight: 600,
                              color: getCategoryAccent(featuredItem.categoria.id),
                            }}
                          >
                            {featuredItem.categoria.nombre}
                          </Typography>
                        </Box>
                      )}

                      <Typography
                        component="h3"
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontSize: { xs: '1.7rem', md: '2.3rem' },
                          fontWeight: 800,
                          color: MIT_COLORS.white,
                          lineHeight: 1.12,
                          letterSpacing: '-0.03em',
                          mb: 2,
                        }}
                      >
                        {featuredItem.titulo}
                      </Typography>

                      <Typography
                        sx={{
                          color: MIT_COLORS.textOnDarkMuted,
                          lineHeight: 1.74,
                          letterSpacing: '0.004em',
                          fontSize: '1rem',
                          maxWidth: '46ch',
                          textWrap: 'pretty',
                        }}
                      >
                        {featuredItem.descripcion || t('projects.noDescription')}
                      </Typography>
                    </Box>
                  </AnimatePresence>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 2,
                    }}
                  >
                    {visibleImages.length <= MAX_DOTS ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, flexWrap: 'wrap' }}>
                        {visibleImages.map((img, idx) => {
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
                                width: isCurrent ? 26 : 6,
                                borderRadius: MIT_RADII.pill,
                                bgcolor: isCurrent
                                  ? MIT_COLORS.cobaltBright
                                  : 'rgba(214, 223, 232, 0.28)',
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
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          color: MIT_COLORS.textOnDarkMuted,
                          fontVariantNumeric: 'tabular-nums',
                        }}
                      >
                        <Box component="span" sx={{ color: MIT_COLORS.white }}>
                          {String(stageIndex + 1).padStart(2, '0')}
                        </Box>{' '}
                        / {String(visibleImages.length).padStart(2, '0')}
                      </Typography>
                    )}

                    {visibleImages.length > 1 && (
                      <Box sx={{ display: 'flex', gap: 0.9 }}>
                        <IconButton
                          size="small"
                          aria-label={t('common.previous')}
                          onClick={() =>
                            setStageIndex(
                              (stageIndex - 1 + visibleImages.length) % visibleImages.length,
                            )
                          }
                          sx={darkControlBtnSx}
                        >
                          <ChevronLeftRoundedIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          aria-label={
                            isPaused ? t('common.playSlideshow') : t('common.pauseSlideshow')
                          }
                          onClick={() => setIsPaused((prev) => !prev)}
                          sx={darkControlBtnSx}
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
                          onClick={() => setStageIndex((stageIndex + 1) % visibleImages.length)}
                          sx={darkControlBtnSx}
                        >
                          <ChevronRightRoundedIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    )}
                  </Box>
                </Grid>
              </Grid>

              {visibleImages.length > 1 && (
                <Box
                  sx={{
                    mt: { xs: 3.5, md: 4.5 },
                    display: 'grid',
                    gap: { xs: 1.5, md: 2.5 },
                    gridTemplateColumns: {
                      xs: '1fr',
                      sm: 'repeat(2, 1fr)',
                      lg: `repeat(${Math.min(visibleImages.length, 3)}, 1fr)`,
                    },
                  }}
                >
                  {visibleImages.map((item, idx) => {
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
                          p: 0,
                          pt: { xs: 1.5, md: 2.25 },
                          border: 0,
                          borderTop: `1px solid ${MIT_COLORS.borderDark}`,
                          cursor: 'pointer',
                          bgcolor: 'transparent',
                          opacity: isCurrent ? 1 : 0.62,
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
                              bgcolor: 'rgba(255,255,255,0.1)',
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
                            fontSize: '0.74rem',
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
                            fontSize: '0.9rem',
                            fontWeight: isCurrent ? 700 : 500,
                            color: MIT_COLORS.white,
                            lineHeight: 1.32,
                          }}
                        >
                          {item.titulo}
                        </Typography>
                      </Box>
                    );
                  })}
                </Box>
              )}

              {/* Progressive Load More / Show Less Bar (Activates Automatically When > 6 Projects) */}
              {filteredImages.length > INITIAL_VISIBLE && (
                <Box
                  sx={{
                    mt: 4.5,
                    pt: 3,
                    borderTop: `1px solid ${MIT_COLORS.borderDark}`,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.88rem',
                      color: MIT_COLORS.textOnDarkMuted,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {t('projects.showingCount', {
                      shown: visibleImages.length,
                      total: filteredImages.length,
                    })}
                  </Typography>

                  {hasMore && (
                    <MuiButton
                      onClick={() =>
                        setVisibleCount((prev) => Math.min(prev + LOAD_STEP, filteredImages.length))
                      }
                      sx={{
                        px: 2.75,
                        py: 1,
                        borderRadius: MIT_RADII.sm,
                        border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                        color: MIT_COLORS.white,
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        '&:hover': {
                          bgcolor: MIT_COLORS.cobalt,
                          borderColor: MIT_COLORS.cobalt,
                        },
                      }}
                    >
                      {t('projects.showMore')} (+{nextBatchSize})
                    </MuiButton>
                  )}

                  {canCollapse && (
                    <MuiButton
                      onClick={() => {
                        setVisibleCount(INITIAL_VISIBLE);
                        setStageIndex((prev) => Math.min(prev, INITIAL_VISIBLE - 1));
                      }}
                      sx={{
                        px: 2.5,
                        py: 1,
                        borderRadius: MIT_RADII.sm,
                        border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                        color: MIT_COLORS.textOnDarkMuted,
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        '&:hover': {
                          color: MIT_COLORS.white,
                          bgcolor: 'rgba(255, 255, 255, 0.08)',
                        },
                      }}
                    >
                      {t('projects.showLess')}
                    </MuiButton>
                  )}
                </Box>
              )}
            </Reveal>
          )}

          {!loading && !error && filteredImages.length === 0 && (
            <Typography sx={{ textAlign: 'center', color: MIT_COLORS.textOnDarkMuted, py: 6 }}>
              {t('projects.emptyCategory')}
            </Typography>
          )}
        </Container>
        <SectionTransition
          variant="softCrest"
          position="bottom"
          fill={MIT_COLORS.white}
          accentFill="rgba(59, 147, 255, 0.15)"
          strokeColor="rgba(126, 184, 247, 0.3)"
        />
      </Box>

      {/* Cinematographic Project Lightbox Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedIndex(null)}
        maxWidth="lg"
        fullWidth
        sx={{
          '& .MuiBackdrop-root': {
            bgcolor: 'rgba(4, 20, 39, 0.92)',
            backdropFilter: 'blur(10px)',
          },
          '& .MuiDialog-paper': {
            width: '100%',
            maxWidth: 1080,
            height: { md: 520 },
            bgcolor: MIT_COLORS.navy,
            color: MIT_COLORS.textOnDark,
            borderRadius: MIT_RADII.md,
            overflow: 'hidden',
            border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
            outline: 'none',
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
                top: 16,
                right: 16,
                zIndex: 10,
                width: 40,
                height: 40,
                borderRadius: MIT_RADII.sm,
                bgcolor: 'rgba(4, 20, 39, 0.82)',
                border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                color: MIT_COLORS.white,
                transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                '&:hover': { bgcolor: MIT_COLORS.crimson },
              }}
            >
              <CloseRoundedIcon />
            </IconButton>

            <Grid container sx={{ height: { md: 520 } }}>
              <Grid
                size={{ xs: 12, md: 7.5 }}
                sx={{
                  position: 'relative',
                  bgcolor: MIT_COLORS.navyDeep,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  height: { xs: 280, sm: 390, md: 520 },
                  overflow: 'hidden',
                }}
              >
                <SmartImage
                  src={selectedProject.image_url}
                  alt={selectedProject.titulo}
                  widthHint={1400}
                  objectFit="cover"
                  surface="dark"
                  sx={{
                    width: '100%',
                    height: '100%',
                  }}
                />
              </Grid>

              <Grid
                size={{ xs: 12, md: 4.5 }}
                sx={{
                  p: { xs: 3, md: 4.5 },
                  height: { md: 520 },
                  overflowY: { md: 'auto' },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  {selectedProject.categoria && (
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2 }}>
                      <Box
                        aria-hidden="true"
                        sx={{
                          width: 7,
                          height: 7,
                          borderRadius: '50%',
                          bgcolor: getCategoryAccent(selectedProject.categoria.id),
                          flexShrink: 0,
                        }}
                      />
                      <Typography
                        component="span"
                        sx={{
                          fontSize: '0.82rem',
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
                      fontSize: { xs: '1.5rem', md: '1.8rem' },
                      fontWeight: 800,
                      letterSpacing: '-0.025em',
                      color: MIT_COLORS.white,
                      lineHeight: 1.18,
                      mb: 2,
                    }}
                  >
                    {selectedProject.titulo}
                  </Typography>

                  <Typography
                    sx={{
                      color: MIT_COLORS.textOnDarkMuted,
                      lineHeight: 1.75,
                      fontSize: '0.98rem',
                      textWrap: 'pretty',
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
                        fontSize: '0.84rem',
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
                        sx={darkControlBtnSx}
                      >
                        <ChevronLeftRoundedIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        aria-label={t('common.next')}
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % filteredImages.length)
                        }
                        sx={darkControlBtnSx}
                      >
                        <ChevronRightRoundedIcon fontSize="small" />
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
