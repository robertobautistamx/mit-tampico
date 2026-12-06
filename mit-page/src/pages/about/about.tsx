import React, { useEffect, useMemo, useState } from 'react';
import { Box, Card as MuiCard, Container, Grid, Skeleton, Typography } from '@mui/material';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import TrackChangesRoundedIcon from '@mui/icons-material/TrackChangesRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import VerifiedUserRoundedIcon from '@mui/icons-material/VerifiedUserRounded';
import { useAppTranslation } from '../../i18n/translate';
import { useImageGallery } from '../../hooks/useImageGallery';
import { getImageUrl } from '../../utils/imageUrl';
import Button from '../../components/buttons/Button';
import { navigateToSection } from '../../utils/navigation';

interface AboutProps {
  isFull?: boolean;
}

const About: React.FC<AboutProps> = ({ isFull = false }) => {
  const { t } = useAppTranslation();
  const { images, loading } = useImageGallery();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const validImages = useMemo(
    () => images.filter((img) => Boolean(img.image_url)),
    [images],
  );

  useEffect(() => {
    if (validImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % validImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [validImages.length]);

  const defaultImage =
    'https://images.unsplash.com/photo-1581092921461-7031e4bf0e5c?q=80&w=2070&auto=format&fit=crop';

  const bulletPoints = [
    t('about.bullet1'),
    t('about.bullet2'),
    t('about.bullet3'),
    t('about.bullet4'),
    t('about.bullet5'),
    t('about.bullet6'),
  ];

  const valueCards = [
    {
      accent: '#2563EB',
      tagBg: 'rgba(59, 130, 246, 0.08)',
      shadow: 'rgba(37, 99, 235, 0.14)',
      icon: <TrackChangesRoundedIcon sx={{ fontSize: 30 }} />,
      tag: t('about.missionTag'),
      title: t('about.missionTitle'),
      text: t('about.missionText'),
    },
    {
      accent: '#4F46E5',
      tagBg: 'rgba(99, 102, 241, 0.08)',
      shadow: 'rgba(99, 102, 241, 0.14)',
      icon: <VisibilityRoundedIcon sx={{ fontSize: 30 }} />,
      tag: t('about.visionTag'),
      title: t('about.visionTitle'),
      text: t('about.visionText'),
    },
    {
      accent: '#0284C7',
      tagBg: 'rgba(14, 165, 233, 0.08)',
      shadow: 'rgba(14, 165, 233, 0.14)',
      icon: <VerifiedUserRoundedIcon sx={{ fontSize: 30 }} />,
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
        py: isFull ? 0 : { xs: 8, md: 12 },
        pb: isFull ? { xs: 8, md: 12 } : undefined,
        bgcolor: '#FFFFFF',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {isFull && (
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            minHeight: 260,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            pt: 13,
            pb: 5,
            px: 3,
            mb: 8,
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              backgroundImage:
                'linear-gradient(rgba(15, 23, 42, 0.72), rgba(15, 23, 42, 0.88)), url("https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop")',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'blur(6px) brightness(0.6)',
              transform: 'scale(1.08)',
              zIndex: 1,
            }}
          />
          <Box sx={{ position: 'relative', zIndex: 2, maxWidth: 850 }}>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: '1.65rem', md: '2.35rem' },
                fontWeight: 800,
                lineHeight: 1.25,
                color: '#FFFFFF',
              }}
            >
              {t('about.heroPre')}{' '}
              <Box
                component="span"
                sx={{
                  backgroundImage: 'linear-gradient(90deg, #3B82F6 0%, #60A5FA 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t('about.heroHighlight1')}
              </Box>{' '}
              {t('about.heroMiddle')}{' '}
              <Box
                component="span"
                sx={{
                  backgroundImage: 'linear-gradient(90deg, #3B82F6 0%, #60A5FA 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t('about.heroHighlight2')}
              </Box>
            </Typography>
          </Box>
        </Box>
      )}

      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 5, md: 7 }} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 6 }}>
            {isFull ? (
              <Typography
                component="h2"
                sx={{
                  fontSize: { xs: '2rem', md: '2.5rem' },
                  fontWeight: 800,
                  lineHeight: 1.2,
                  color: '#0F172A',
                  mb: 3,
                }}
              >
                {t('about.whoWeArePre')}{' '}
                <Box component="span" sx={{ color: '#2563EB' }}>
                  {t('about.whoWeAreHighlight')}
                </Box>
              </Typography>
            ) : (
              <>
                <Box
                  component="span"
                  sx={{
                    display: 'inline-block',
                    px: 2,
                    py: 0.75,
                    bgcolor: 'rgba(37, 99, 235, 0.08)',
                    color: '#2563EB',
                    borderRadius: 1,
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    mb: 2.5,
                  }}
                >
                  {t('about.badge')}
                </Box>
                <Typography
                  component="h2"
                  sx={{
                    fontSize: { xs: '2rem', md: '2.5rem' },
                    fontWeight: 800,
                    lineHeight: 1.2,
                    color: '#0F172A',
                    mb: 3,
                  }}
                >
                  <Box component="span" sx={{ color: '#2563EB' }}>
                    {t('about.expHighlight')}
                  </Box>{' '}
                  {t('about.expRest')}
                </Typography>
              </>
            )}

            <Typography
              sx={{
                fontSize: '1.04rem',
                color: '#475569',
                lineHeight: 1.8,
                mb: 2.5,
              }}
            >
              {t('about.desc1')}
            </Typography>

            {isFull ? (
              <>
                <Typography
                  sx={{
                    fontSize: '1.04rem',
                    color: '#475569',
                    lineHeight: 1.8,
                    mb: 3,
                  }}
                >
                  {t('about.desc2')}
                </Typography>

                <Grid container spacing={2}>
                  {bulletPoints.map((item, idx) => (
                    <Grid key={idx} size={{ xs: 12, sm: 6 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25 }}>
                        <CheckRoundedIcon sx={{ color: '#2563EB', fontSize: 20, mt: 0.25, flexShrink: 0 }} />
                        <Typography sx={{ fontSize: '0.94rem', color: '#1E293B', fontWeight: 600 }}>
                          {item}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </>
            ) : (
              <Box sx={{ mt: 3.5 }}>
                <Button
                  href="#acerca"
                  variant="primary"
                  onClick={(e) => navigateToSection(e, 'acerca')}
                >
                  {t('about.readMoreBtn')}
                </Button>
              </Box>
            )}
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: 'relative' }}>
              <Box
                sx={{
                  position: 'absolute',
                  top: 14,
                  left: -14,
                  right: 14,
                  bottom: -14,
                  bgcolor: 'rgba(37, 99, 235, 0.05)',
                  border: '2px dashed rgba(37, 99, 235, 0.2)',
                  borderRadius: 4,
                  zIndex: 1,
                }}
              />

              {loading ? (
                <Skeleton
                  variant="rectangular"
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    borderRadius: 4,
                    width: '100%',
                    height: isFull ? 440 : 360,
                  }}
                />
              ) : (
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    borderRadius: 4,
                    overflow: 'hidden',
                    boxShadow: '0 25px 30px -5px rgba(0, 0, 0, 0.08)',
                    height: isFull ? { xs: 320, md: 440 } : { xs: 280, md: 360 },
                    width: '100%',
                  }}
                >
                  {validImages.length === 0 ? (
                    <Box
                      component="img"
                      src={defaultImage}
                      alt={t('about.imageAlt')}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    validImages.map((img, index) => (
                      <Box
                        key={img.id}
                        component="img"
                        src={getImageUrl(img.image_url)}
                        alt={img.titulo || t('about.imageAlt')}
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          position: 'absolute',
                          inset: 0,
                          opacity: index === currentImageIndex ? 1 : 0,
                          transition: 'opacity 1.2s ease-in-out',
                        }}
                      />
                    ))
                  )}

                  {validImages.length > 1 && (
                    <Box
                      sx={{
                        position: 'absolute',
                        bottom: 16,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        display: 'flex',
                        gap: 0.75,
                        zIndex: 10,
                        bgcolor: 'rgba(15, 23, 42, 0.55)',
                        backdropFilter: 'blur(6px)',
                        px: 1.5,
                        py: 0.75,
                        borderRadius: 5,
                      }}
                    >
                      {validImages.map((_, idx) => (
                        <Box
                          key={idx}
                          onClick={() => setCurrentImageIndex(idx)}
                          sx={{
                            width: idx === currentImageIndex ? 18 : 6,
                            height: 6,
                            borderRadius: 3,
                            bgcolor:
                              idx === currentImageIndex ? '#3B82F6' : 'rgba(255, 255, 255, 0.6)',
                            transition: 'all 0.25s ease',
                            cursor: 'pointer',
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>

        {isFull && (
          <Grid container spacing={3.5} sx={{ mt: 8 }}>
            {valueCards.map((vc, idx) => (
              <Grid key={idx} size={{ xs: 12, md: 4 }}>
                <MuiCard
                  elevation={0}
                  sx={{
                    position: 'relative',
                    height: '100%',
                    borderRadius: 5,
                    p: 4,
                    border: '1px solid #E2E8F0',
                    borderTop: `5px solid ${vc.accent}`,
                    boxShadow: '0 10px 30px -15px rgba(15, 23, 42, 0.06)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: `0 25px 40px -15px ${vc.shadow}`,
                      '& .about-val-icon': {
                        bgcolor: vc.accent,
                        color: '#FFFFFF',
                      },
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                    <Box
                      className="about-val-icon"
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3.5,
                        bgcolor: vc.tagBg,
                        color: vc.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s ease',
                      }}
                    >
                      {vc.icon}
                    </Box>
                    <Box>
                      <Box
                        component="span"
                        sx={{
                          display: 'inline-block',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          px: 1.25,
                          py: 0.4,
                          borderRadius: 50,
                          bgcolor: vc.tagBg,
                          color: vc.accent,
                          mb: 0.5,
                        }}
                      >
                        {vc.tag}
                      </Box>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: '#0F172A' }}>
                        {vc.title}
                      </Typography>
                    </Box>
                  </Box>

                  <Typography sx={{ color: '#475569', lineHeight: 1.75, fontSize: '0.96rem' }}>
                    {vc.text}
                  </Typography>
                </MuiCard>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default About;
