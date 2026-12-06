import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button as MuiButton,
  Chip,
  Container,
  Dialog,
  Grid,
  IconButton,
  Skeleton,
  Typography,
} from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useAppTranslation } from '../../i18n/translate';
import ProjectCard from '../../components/card/ProjectCard';
import { useImageGallery } from '../../hooks/useImageGallery';
import { getImageUrl } from '../../utils/imageUrl';
import type { ImageGalleryItem } from '../../interfaces/image_gallery/imageGallery';

const ALL_CATEGORY_ID = 'all';

const Projects: React.FC = () => {
  const { t } = useAppTranslation();
  const { images, loading, error, refetch } = useImageGallery();
  const [activeCategoryId, setActiveCategoryId] = useState<string>(ALL_CATEGORY_ID);
  const [selectedProject, setSelectedProject] = useState<ImageGalleryItem | null>(null);

  const categoryTabs = useMemo(() => {
    const map = new Map<string, string>();
    for (const img of images) {
      if (img.categoria) {
        map.set(String(img.categoria.id), img.categoria.nombre);
      }
    }
    return [
      { id: ALL_CATEGORY_ID, label: t('projects.allCategory') },
      ...Array.from(map.entries()).map(([id, label]) => ({ id, label })),
    ];
  }, [images, t]);

  const filteredImages = useMemo(
    () =>
      activeCategoryId === ALL_CATEGORY_ID
        ? images
        : images.filter((img) => String(img.categoria?.id) === activeCategoryId),
    [images, activeCategoryId],
  );

  return (
    <>
      <Box
        component="section"
        id="proyectos"
        sx={{
          position: 'relative',
          py: { xs: 9, md: 13 },
          px: 2,
          bgcolor: '#0F172A',
          backgroundImage:
            'linear-gradient(rgba(15, 23, 42, 0.90), rgba(15, 23, 42, 0.95)), url("https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 5 }}>
            <Box
              component="span"
              sx={{
                display: 'inline-block',
                px: 2,
                py: 0.75,
                bgcolor: 'rgba(96, 165, 250, 0.15)',
                color: '#60A5FA',
                borderRadius: 1,
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                mb: 2,
              }}
            >
              {t('projects.badge')}
            </Box>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: '2rem', md: '2.5rem' },
                fontWeight: 800,
                color: '#F8FAFC',
                lineHeight: 1.2,
              }}
            >
              {t('projects.title')}
            </Typography>
          </Box>

          {!error && images.length > 0 && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 1.25,
                mb: 6,
              }}
            >
              {categoryTabs.map((tab) => {
                const isSelected = activeCategoryId === tab.id;
                return (
                  <Chip
                    key={tab.id}
                    label={tab.label}
                    clickable
                    onClick={() => setActiveCategoryId(tab.id)}
                    sx={{
                      px: 1.5,
                      py: 2.25,
                      borderRadius: 8,
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      bgcolor: isSelected ? '#2563EB' : 'rgba(255, 255, 255, 0.06)',
                      color: isSelected ? '#FFFFFF' : '#CBD5E1',
                      border: isSelected
                        ? '1px solid #3B82F6'
                        : '1px solid rgba(255, 255, 255, 0.1)',
                      '&:hover': {
                        bgcolor: isSelected ? '#1D4ED8' : 'rgba(255, 255, 255, 0.12)',
                      },
                    }}
                  />
                );
              })}
            </Box>
          )}

          {loading && (
            <Grid container spacing={2.5}>
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Skeleton
                    variant="rectangular"
                    sx={{
                      bgcolor: 'rgba(255,255,255,0.08)',
                      borderRadius: 3,
                      aspectRatio: '4 / 3',
                      width: '100%',
                      height: 'auto',
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          )}

          {!loading && error && (
            <Box sx={{ maxWidth: 480, mx: 'auto', textAlign: 'center' }}>
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
              <MuiButton variant="outlined" color="error" onClick={refetch}>
                {t('projects.retryBtn')}
              </MuiButton>
            </Box>
          )}

          {!loading && !error && (
            <Grid container spacing={2.5}>
              {filteredImages.length > 0 ? (
                filteredImages.map((item) => (
                  <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                    <ProjectCard
                      title={item.titulo}
                      img={getImageUrl(item.image_url)}
                      onClick={() => setSelectedProject(item)}
                    />
                  </Grid>
                ))
              ) : (
                <Grid size={{ xs: 12 }}>
                  <Typography sx={{ textAlign: 'center', color: '#94A3B8', py: 6 }}>
                    {t('projects.emptyCategory')}
                  </Typography>
                </Grid>
              )}
            </Grid>
          )}
        </Container>
      </Box>

      <Dialog
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        maxWidth="md"
        fullWidth
        sx={{
          '& .MuiDialog-paper': {
            bgcolor: '#1E293B',
            color: '#F8FAFC',
            borderRadius: 4,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.08)',
          },
        }}
      >
        {selectedProject && (
          <Box sx={{ position: 'relative' }}>
            <IconButton
              onClick={() => setSelectedProject(null)}
              aria-label={t('projects.closeModal')}
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                zIndex: 10,
                bgcolor: 'rgba(15, 23, 42, 0.7)',
                color: '#FFFFFF',
                '&:hover': { bgcolor: '#EF4444' },
              }}
            >
              <CloseRoundedIcon />
            </IconButton>

            <Grid container>
              <Grid size={{ xs: 12, md: 7 }} sx={{ bgcolor: '#0F172A' }}>
                <Box
                  component="img"
                  src={getImageUrl(selectedProject.image_url)}
                  alt={selectedProject.titulo}
                  sx={{
                    width: '100%',
                    height: { xs: 260, md: 440 },
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </Grid>
              <Grid
                size={{ xs: 12, md: 5 }}
                sx={{
                  p: { xs: 3, md: 4 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                }}
              >
                {selectedProject.categoria && (
                  <Chip
                    label={selectedProject.categoria.nombre}
                    size="small"
                    sx={{
                      alignSelf: 'flex-start',
                      bgcolor: 'rgba(96, 165, 250, 0.15)',
                      color: '#60A5FA',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      fontSize: '0.72rem',
                      mb: 1.5,
                    }}
                  />
                )}
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#F8FAFC', mb: 1.5 }}>
                  {selectedProject.titulo}
                </Typography>
                <Typography sx={{ color: '#94A3B8', lineHeight: 1.65, fontSize: '0.95rem' }}>
                  {selectedProject.descripcion || t('projects.noDescription')}
                </Typography>
              </Grid>
            </Grid>
          </Box>
        )}
      </Dialog>
    </>
  );
};

export default Projects;
