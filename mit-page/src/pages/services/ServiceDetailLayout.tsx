import React, { useEffect, useMemo, useState } from 'react';
import { Box, Breadcrumbs, Button as MuiButton, Container, Grid, Link, Typography } from '@mui/material';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import SmartImage from '../../components/media/SmartImage';
import GeometricAccent from '../../components/visuals/GeometricAccent';
import Reveal, { TextMaskReveal } from '../../components/motion/Reveal';
import { useImageGallery } from '../../hooks/useImageGallery';
import { navigateToSection } from '../../utils/navigation';
import {
  DIVISION_THEMES,
  DivisionKey,
  MIT_COLORS,
  MIT_FONTS,
  MIT_RADII,
  MIT_SHADOWS,
} from '../../theme/tokens';

export interface ServiceDetailLayoutProps {
  division: DivisionKey;
  categoryId: number;
  preferredImageId?: number;
  breadcrumbLabel: string;
  heroPre: string;
  heroHighlight: string;
  sectionTitle: string;
  sectionDesc: string;
  items: string[];
  ctaTitle: string;
  ctaDesc: string;
  heroExtra?: React.ReactNode;
  sectionExtra?: React.ReactNode;
  ctaExtra?: React.ReactNode;
}

const INITIAL_DIVISION_VISIBLE = 6;
const DIVISION_LOAD_STEP = 6;

const ServiceDetailLayout: React.FC<ServiceDetailLayoutProps> = ({
  division,
  categoryId,
  breadcrumbLabel,
  heroPre,
  heroHighlight,
  sectionTitle,
  sectionDesc,
  items,
  ctaTitle,
  ctaDesc,
  heroExtra,
  sectionExtra,
  ctaExtra,
}) => {
  const { t } = useAppTranslation();
  const { images } = useImageGallery();
  const [visibleCount, setVisibleCount] = useState(INITIAL_DIVISION_VISIBLE);
  const divTheme = DIVISION_THEMES[division];

  useEffect(() => {
    setVisibleCount(INITIAL_DIVISION_VISIBLE);
  }, [categoryId]);

  const divisionImages = useMemo(
    () => images.filter((img) => img.categoria?.id === categoryId),
    [images, categoryId],
  );

  const visibleDivisionImages = useMemo(
    () => divisionImages.slice(0, visibleCount),
    [divisionImages, visibleCount],
  );

  const hasMoreDivisionImages = visibleCount < divisionImages.length;
  const canCollapseDivisionImages =
    divisionImages.length > INITIAL_DIVISION_VISIBLE && !hasMoreDivisionImages;
  const nextDivisionBatch = Math.min(DIVISION_LOAD_STEP, divisionImages.length - visibleCount);

  const geometricVariant =
    division === 'electricidad' ? 'angular' : division === 'sistemas' ? 'orbital' : 'arcs';

  return (
    <Box
      sx={{
        bgcolor: MIT_COLORS.white,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        color: MIT_COLORS.ink,
      }}
    >
      {/* Clean Typographic Dark-Navy Header Matching About Page */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          bgcolor: MIT_COLORS.navyDeep,
          color: MIT_COLORS.textOnDark,
          pt: { xs: 10.5, md: 12.5 },
          pb: { xs: 4, md: 5.5 },
          backgroundImage:
            division === 'electricidad'
              ? 'radial-gradient(ellipse 55% 75% at 88% 18%, rgba(200, 16, 46, 0.16) 0%, transparent 60%), linear-gradient(138deg, #041427 0%, #072244 55%, #0C3262 100%)'
              : 'radial-gradient(ellipse 65% 60% at 85% 20%, rgba(0, 87, 184, 0.24) 0%, transparent 65%), linear-gradient(138deg, #041427 0%, #072244 55%, #0C3262 100%)',
        }}
      >
        <GeometricAccent
          variant={geometricVariant}
          strokeColor="rgba(126, 184, 247, 0.12)"
          accentColor={
            division === 'electricidad'
              ? 'rgba(240, 78, 99, 0.34)'
              : 'rgba(59, 147, 255, 0.38)'
          }
          sx={{
            top: geometricVariant === 'orbital' ? -70 : 0,
            right: geometricVariant === 'orbital' ? -60 : 0,
            opacity: { xs: 0.4, md: 0.95 },
          }}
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
            <Link
              href="#servicios"
              underline="hover"
              onClick={(e) => navigateToSection(e, 'servicios')}
              sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.88rem' }}
            >
              {t('serviceDetail.breadcrumbServices')}
            </Link>
            <Typography sx={{ color: MIT_COLORS.white, fontSize: '0.88rem', fontWeight: 600 }}>
              {breadcrumbLabel}
            </Typography>
          </Breadcrumbs>

          <Box sx={{ maxWidth: '68ch' }}>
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
                  {heroPre}{' '}
                  <Box component="span" sx={{ color: divTheme.accentOnDark }}>
                    {heroHighlight}
                  </Box>
                </span>
              </TextMaskReveal>
            </Typography>

            {heroExtra && (
              <Box sx={{ mt: 2.5, display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
                {heroExtra}
              </Box>
            )}
          </Box>
        </Container>
      </Box>

      {/* Structured Technical Scope Index */}
      <Container maxWidth="xl" sx={{ flex: 1, px: { xs: 2.25, sm: 4, md: 5 }, py: { xs: 5, md: 8 } }}>
        <Reveal>
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'flex-start' }}>
            <Grid size={{ xs: 12, lg: 4 }}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '1.9rem', md: '2.5rem' },
                  fontWeight: 700,
                  color: MIT_COLORS.ink,
                  lineHeight: 1.1,
                  letterSpacing: '-0.028em',
                  mb: 2,
                }}
              >
                {sectionTitle}
              </Typography>
              <Typography
                sx={{
                  color: MIT_COLORS.slate,
                  fontSize: '0.98rem',
                  lineHeight: 1.74,
                  maxWidth: '46ch',
                  textWrap: 'pretty',
                }}
              >
                {sectionDesc}
              </Typography>
              {sectionExtra && <Box sx={{ mt: 3 }}>{sectionExtra}</Box>}
            </Grid>

            <Grid size={{ xs: 12, lg: 8 }}>
              <Typography
                component="h3"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: '0.92rem',
                  fontWeight: 700,
                  color: MIT_COLORS.slate,
                  mb: 2,
                }}
              >
                {t('serviceDetail.scopeHeading')}
              </Typography>

              <Box
                component="ul"
                sx={{
                  listStyle: 'none',
                  p: 0,
                  m: 0,
                  borderTop: `1px solid ${MIT_COLORS.borderStrong}`,
                }}
              >
                {items.map((srv, idx) => (
                  <Box
                    component="li"
                    key={idx}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: { xs: 1.75, sm: 2.25 },
                      py: 2.25,
                      borderBottom: `1px solid ${MIT_COLORS.border}`,
                    }}
                  >
                    <CheckRoundedIcon
                      aria-hidden="true"
                      sx={{
                        color: divTheme.accent,
                        fontSize: 20,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      sx={{
                        fontSize: '1.02rem',
                        color: MIT_COLORS.ink,
                        fontWeight: 500,
                        lineHeight: 1.55,
                      }}
                    >
                      {srv}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Reveal>

        {/* Real Field Work from this Division */}
        {divisionImages.length > 0 && (
          <Reveal delayMs={80}>
            <Box
              sx={{
                mt: { xs: 5.5, md: 11 },
                pt: { xs: 4, md: 7 },
                borderTop: `1px solid ${MIT_COLORS.border}`,
              }}
            >
              <Typography
                component="h3"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '1.4rem', md: '1.75rem' },
                  fontWeight: 700,
                  color: MIT_COLORS.ink,
                  mb: 3.5,
                }}
              >
                {t('serviceDetail.relatedProjectsTitle')}
              </Typography>

              <Grid container spacing={3}>
                {visibleDivisionImages.map((img) => (
                  <Grid
                    key={img.id}
                    size={{
                      xs: 12,
                      sm: 6,
                      md: 4,
                    }}
                  >
                    <Box
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Box
                        sx={{
                          aspectRatio: '16 / 10',
                          width: '100%',
                          borderRadius: MIT_RADII.md,
                          overflow: 'hidden',
                          bgcolor: MIT_COLORS.navyDeep,
                          boxShadow: MIT_SHADOWS.surface,
                          mb: 2,
                        }}
                      >
                        <SmartImage
                          src={img.image_url}
                          alt={img.titulo}
                          widthHint={800}
                          surface="dark"
                        />
                      </Box>
                      <Typography
                        sx={{
                          fontFamily: MIT_FONTS.display,
                          fontWeight: 700,
                          fontSize: '1.04rem',
                          letterSpacing: '-0.015em',
                          color: MIT_COLORS.navy,
                          mb: 0.6,
                        }}
                      >
                        {img.titulo}
                      </Typography>
                      {img.descripcion && (
                        <Typography sx={{ fontSize: '0.92rem', color: MIT_COLORS.slate, lineHeight: 1.64, textWrap: 'pretty' }}>
                          {img.descripcion}
                        </Typography>
                      )}
                    </Box>
                  </Grid>
                ))}
              </Grid>

              {divisionImages.length > INITIAL_DIVISION_VISIBLE && (
                <Box
                  sx={{
                    mt: 4.5,
                    pt: 3,
                    borderTop: `1px solid ${MIT_COLORS.border}`,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.9rem',
                      color: MIT_COLORS.slate,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {t('projects.showingCount', {
                      shown: visibleDivisionImages.length,
                      total: divisionImages.length,
                    })}
                  </Typography>

                  {hasMoreDivisionImages && (
                    <MuiButton
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + DIVISION_LOAD_STEP, divisionImages.length),
                        )
                      }
                      sx={{
                        px: 2.75,
                        py: 1,
                        borderRadius: MIT_RADII.sm,
                        border: `1px solid ${MIT_COLORS.navy}`,
                        color: MIT_COLORS.navy,
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        '&:hover': {
                          bgcolor: MIT_COLORS.navy,
                          color: MIT_COLORS.white,
                        },
                      }}
                    >
                      {t('projects.showMore')} (+{nextDivisionBatch})
                    </MuiButton>
                  )}

                  {canCollapseDivisionImages && (
                    <MuiButton
                      onClick={() => setVisibleCount(INITIAL_DIVISION_VISIBLE)}
                      sx={{
                        px: 2.5,
                        py: 1,
                        borderRadius: MIT_RADII.sm,
                        border: `1px solid ${MIT_COLORS.borderStrong}`,
                        color: MIT_COLORS.slate,
                        fontSize: '0.88rem',
                        fontWeight: 600,
                        '&:hover': {
                          bgcolor: MIT_COLORS.mineral,
                          color: MIT_COLORS.navy,
                        },
                      }}
                    >
                      {t('projects.showLess')}
                    </MuiButton>
                  )}
                </Box>
              )}
            </Box>
          </Reveal>
        )}
      </Container>

      {/* Full-Bleed Institutional CTA Band */}
      <Box
        sx={{
          bgcolor: MIT_COLORS.navy,
          backgroundImage: 'linear-gradient(155deg, #061E38 0%, #041427 100%)',
          color: MIT_COLORS.white,
          py: { xs: 5.5, md: 10 },
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
          <Grid container spacing={3} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '1.85rem', md: '2.55rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: MIT_COLORS.white,
                  mb: 1.25,
                  lineHeight: 1.12,
                }}
              >
                {ctaTitle}
              </Typography>
              <Typography sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '1.02rem', lineHeight: 1.72, maxWidth: '52ch' }}>
                {ctaDesc}
              </Typography>
            </Grid>

            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{
                display: 'flex',
                gap: 1.5,
                flexWrap: 'wrap',
                justifyContent: { xs: 'flex-start', md: 'flex-end' },
              }}
            >
              <Button
                variant="primary"
                href="#contacto"
                onClick={(e) => navigateToSection(e, 'contacto')}
              >
                {t('common.contactNow')}
              </Button>
              {ctaExtra}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default ServiceDetailLayout;
