import React from 'react';
import { Box, Card as MuiCard, Chip, Typography } from '@mui/material';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import { useAppTranslation } from '../../i18n/translate';

export type CardColorScheme = 'cyan' | 'purple' | 'amber' | 'blue';

interface ServiceCardProps {
  id?: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  colorScheme?: CardColorScheme;
  image?: string;
  badge?: string;
  tags?: string[];
}

const schemes: Record<
  CardColorScheme,
  {
    color: string;
    bgHover: string;
    shadow: string;
    tagBg: string;
    tagColor: string;
    borderHover: string;
  }
> = {
  cyan: {
    color: '#0891B2',
    bgHover: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
    shadow: 'rgba(6, 182, 212, 0.2)',
    tagBg: '#ECFEFF',
    tagColor: '#0891B2',
    borderHover: '#06B6D4',
  },
  purple: {
    color: '#7C3AED',
    bgHover: 'linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)',
    shadow: 'rgba(139, 92, 246, 0.2)',
    tagBg: '#F5F3FF',
    tagColor: '#7C3AED',
    borderHover: '#8B5CF6',
  },
  amber: {
    color: '#D97706',
    bgHover: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
    shadow: 'rgba(245, 158, 11, 0.2)',
    tagBg: '#FEF3C7',
    tagColor: '#B45309',
    borderHover: '#F59E0B',
  },
  blue: {
    color: '#2563EB',
    bgHover: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
    shadow: 'rgba(37, 99, 235, 0.2)',
    tagBg: '#EFF6FF',
    tagColor: '#1D4ED8',
    borderHover: '#2563EB',
  },
};

const Card: React.FC<ServiceCardProps> = ({
  id,
  title,
  description,
  icon,
  colorScheme = 'blue',
  image,
  badge,
  tags,
}) => {
  const { t } = useAppTranslation();
  const s = schemes[colorScheme];

  return (
    <MuiCard
      id={id}
      elevation={0}
      sx={{
        borderRadius: 5,
        overflow: 'hidden',
        border: '1px solid #E2E8F0',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        scrollMarginTop: '120px',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.04)',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
          transform: 'translateY(-8px)',
          borderColor: s.borderHover,
          boxShadow: `0 20px 30px -8px ${s.shadow}`,
          '& .card-media-img': {
            transform: 'scale(1.08)',
          },
          '& .card-floating-icon': {
            background: s.bgHover,
            color: '#FFFFFF',
            borderColor: 'transparent',
            boxShadow: `0 10px 20px ${s.shadow}`,
          },
          '& .card-cta-row': {
            gap: 1.25,
          },
        },
      }}
    >
      {image && (
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            height: 195,
            overflow: 'hidden',
            bgcolor: '#F1F5F9',
          }}
        >
          <Box
            component="img"
            className="card-media-img"
            src={image}
            alt={title}
            loading="lazy"
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(15,23,42,0.08) 0%, rgba(15,23,42,0.52) 100%)',
            }}
          />
          {badge && (
            <Chip
              label={badge}
              size="small"
              sx={{
                position: 'absolute',
                top: 14,
                right: 14,
                bgcolor: 'rgba(255,255,255,0.94)',
                color: s.color,
                fontWeight: 700,
                fontSize: '0.72rem',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            />
          )}
          <Box
            className="card-floating-icon"
            sx={{
              position: 'absolute',
              bottom: 14,
              left: 18,
              width: 50,
              height: 50,
              borderRadius: 3.5,
              bgcolor: 'rgba(255, 255, 255, 0.96)',
              color: s.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(15, 23, 42, 0.2)',
              border: '1px solid rgba(255, 255, 255, 0.65)',
              transition: 'all 0.3s ease',
            }}
          >
            {icon}
          </Box>
        </Box>
      )}

      <Box
        sx={{
          p: 3.25,
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '1.35rem' }}>
            {title}
          </Typography>
          <Typography sx={{ color: 'text.secondary', lineHeight: 1.65, fontSize: '0.95rem' }}>
            {description}
          </Typography>

          {tags && tags.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 0.5 }}>
              {tags.map((tag, idx) => (
                <Chip
                  key={idx}
                  label={`✓ ${tag}`}
                  size="small"
                  sx={{
                    bgcolor: s.tagBg,
                    color: s.tagColor,
                    fontWeight: 600,
                    fontSize: '0.76rem',
                    borderRadius: 1.5,
                  }}
                />
              ))}
            </Box>
          )}
        </Box>

        <Box
          className="card-cta-row"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0.75,
            mt: 3,
            pt: 2,
            borderTop: '1px solid #F1F5F9',
            color: s.color,
            fontWeight: 700,
            fontSize: '0.9rem',
            transition: 'gap 0.25s ease',
          }}
        >
          <span>{t('common.exploreService')}</span>
          <ArrowForwardRoundedIcon sx={{ fontSize: 18 }} />
        </Box>
      </Box>
    </MuiCard>
  );
};

export default Card;
