import React, { useMemo } from 'react';
import { Box, Breadcrumbs, Container, Grid, Link, Typography } from '@mui/material';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import SmartImage from '../../components/media/SmartImage';
import Reveal from '../../components/motion/Reveal';
import { useImageGallery } from '../../hooks/useImageGallery';
import { navigateToSection } from '../../utils/navigation';
import { DIVISION_THEMES, DivisionKey, MIT_COLORS, MIT_FONTS } from '../../theme/tokens';

export interface ServiceDetailLayoutProps {
  division: DivisionKey;
  categoryId: number;
  preferredImageId: number;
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

const ServiceDetailLayout: React.FC<ServiceDetailLayoutProps> = ({
  division,
  categoryId,
  preferredImageId,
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
  const divTheme = DIVISION_THEMES[division];

  const divisionImages = useMemo(
    () => images.filter((img) => img.categoria?.id === categoryId),
    [images, categoryId],
  );

  const heroImage = useMemo(
    () =>
      images.find((img) => img.id === preferredImageId) ||
      divisionImages[0] ||
      images[0],
    [images, preferredImageId, divisionImages],
  );

  return (
    <Box sx={{ bgcolor: MIT_COLORS.white, minHeight: '100vh', color: MIT_COLORS.ink }}>
      {/* Editorial Split Dark-Navy Header with Crisp Real Division Photography */}
      <Box
        sx={{
          bgcolor: MIT_COLORS.navy,
          color: MIT_COLORS.textOnDark,
          pt: { xs: 12.5, md: 15 },
          pb: { xs: 6, md: 9 },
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
            sx={{ mb: 3.5 }}
          >
            <Link
              href="#inicio"
              underline="hover"
              onClick={(e) => navigateToSection(e, 'inicio')}
              sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.86rem' }}
            >
              {t('privacy.breadcrumbHome')}
            </Link>
            <Link
              href="#servicios"
              underline="hover"
              onClick={(e) => navigateToSection(e, 'servicios')}
              sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.86rem' }}
            >
              {t('serviceDetail.breadcrumbServices')}
            </Link>
            <Typography sx={{ color: MIT_COLORS.white, fontSize: '0.86rem', fontWeight: 600 }}>
              {breadcrumbLabel}
            </Typography>
          </Breadcrumbs>

          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 6.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box
                  aria-hidden="true"
                  sx={{ width: 28, height: 2, bgcolor: divTheme.accentOnDark }}
                />
                <Typography
                  component="span"
                  sx={{ fontSize: '0.84rem', fontWeight: 600, color: divTheme.accentOnDark }}
                >
                  {t('common.divisionLabel')} · {breadcrumbLabel}
                </Typography>
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '2.1rem', sm: '2.85rem', md: '3.4rem' },
                  fontWeight: 700,
                  lineHeight: 1.07,
                  color: MIT_COLORS.white,
                  mb: 2.5,
                  textWrap: 'balance',
                }}
              >
                {heroPre}{' '}
                <Box component="span" sx={{ color: divTheme.accentOnDark }}>
                  {heroHighlight}
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  fontSize: { xs: '1rem', md: '1.08rem' },
                  lineHeight: 1.7,
                  maxWidth: 540,
                  mb: 3.5,
                }}
              >
                {sectionDesc}
              </Typography>

              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
                <Button
                  variant="primary"
                  href="#contacto"
                  endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />}
                  onClick={(e) => navigateToSection(e, 'contacto')}
                >
                  {t('common.contactNow')}
                </Button>
                {heroExtra}
              </Box>
            </Grid>

            <Grid size={{ xs: 12, lg: 5.5 }}>
              <Box
                sx={{
                  border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                  borderRadius: '4px',
                  overflow: 'hidden',
                  bgcolor: MIT_COLORS.navyDeep,
                }}
              >
                <Box aria-hidden="true" sx={{ height: 3, bgcolor: divTheme.accent }} />
                <Box sx={{ aspectRatio: '16 / 10', width: '100%' }}>
                  <SmartImage
                    src={heroImage?.image_url || ''}
                    alt={heroImage?.titulo || breadcrumbLabel}
                    widthHint={1200}
                    priority
                    surface="dark"
                  />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Structured Technical Scope Index */}
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 }, py: { xs: 8, md: 11 } }}>
        <Reveal>
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'flex-start' }}>
            <Grid size={{ xs: 12, lg: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box aria-hidden="true" sx={{ width: 24, height: 2, bgcolor: divTheme.accent }} />
                <Typography
                  component="span"
                  sx={{ fontSize: '0.84rem', fontWeight: 600, color: divTheme.accent }}
                >
                  {t('common.whatWeDo')}
                </Typography>
              </Box>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '1.85rem', md: '2.35rem' },
                  fontWeight: 700,
                  color: MIT_COLORS.ink,
                  lineHeight: 1.12,
                  mb: 2,
                }}
              >
                {sectionTitle}
              </Typography>
              <Typography sx={{ color: MIT_COLORS.slate, fontSize: '0.98rem', lineHeight: 1.72 }}>
                {sectionDesc}
              </Typography>
              {sectionExtra && <Box sx={{ mt: 3 }}>{sectionExtra}</Box>}
            </Grid>

            <Grid size={{ xs: 12, lg: 8 }}>
              <Typography
                component="h3"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: MIT_COLORS.slate,
                  mb: 2,
                }}
              >
                {t('serviceDetail.scopeHeading')}
              </Typography>

              <Box
                component="ol"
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
                      alignItems: 'baseline',
                      gap: { xs: 2, sm: 3 },
                      py: 2.25,
                      borderBottom: `1px solid ${MIT_COLORS.border}`,
                    }}
                  >
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: '0.86rem',
                        fontWeight: 700,
                        color: divTheme.accent,
                        fontVariantNumeric: 'tabular-nums',
                        minWidth: 28,
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: '1rem',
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
                mt: { xs: 8, md: 11 },
                pt: { xs: 5, md: 7 },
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

              <Grid container spacing={2.5}>
                {divisionImages.map((img) => (
                  <Grid
                    key={img.id}
                    size={{
                      xs: 12,
                      sm: divisionImages.length === 1 ? 12 : 6,
                      md: divisionImages.length >= 3 ? 4 : divisionImages.length === 2 ? 6 : 7,
                    }}
                  >
                    <Box
                      sx={{
                        border: `1px solid ${MIT_COLORS.border}`,
                        borderRadius: '4px',
                        overflow: 'hidden',
                        bgcolor: MIT_COLORS.mineral,
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                      }}
                    >
                      <Box sx={{ aspectRatio: '16 / 10', width: '100%', bgcolor: MIT_COLORS.navyDeep }}>
                        <SmartImage
                          src={img.image_url}
                          alt={img.titulo}
                          widthHint={900}
                          surface="dark"
                        />
                      </Box>
                      <Box sx={{ p: 2.25, flex: 1 }}>
                        <Typography
                          sx={{
                            fontFamily: MIT_FONTS.display,
                            fontWeight: 700,
                            fontSize: '1.02rem',
                            color: MIT_COLORS.ink,
                            mb: 0.75,
                          }}
                        >
                          {img.titulo}
                        </Typography>
                        {img.descripcion && (
                          <Typography sx={{ fontSize: '0.9rem', color: MIT_COLORS.slate, lineHeight: 1.6 }}>
                            {img.descripcion}
                          </Typography>
                        )}
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Reveal>
        )}
      </Container>

      {/* Bottom Institutional CTA Band */}
      <Box
        sx={{
          bgcolor: MIT_COLORS.navy,
          color: MIT_COLORS.textOnDark,
          py: { xs: 7, md: 9 },
          borderTop: `3px solid ${divTheme.accent}`,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
          <Grid container spacing={3} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                component="h2"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '1.75rem', md: '2.35rem' },
                  fontWeight: 700,
                  color: MIT_COLORS.white,
                  mb: 1.25,
                  lineHeight: 1.15,
                }}
              >
                {ctaTitle}
              </Typography>
              <Typography sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '1rem', lineHeight: 1.7, maxWidth: 560 }}>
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
