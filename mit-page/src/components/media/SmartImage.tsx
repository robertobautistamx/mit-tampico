import React, { useEffect, useState } from 'react';
import { Box, SxProps, Theme, Typography } from '@mui/material';
import BrokenImageOutlinedIcon from '@mui/icons-material/BrokenImageOutlined';
import { MIT_COLORS } from '../../theme/tokens';
import { getImageUrl } from '../../utils/imageUrl';
import { useAppTranslation } from '../../i18n/translate';

interface SmartImageProps {
  src: string;
  alt: string;
  widthHint?: number;
  priority?: boolean;
  objectFit?: 'cover' | 'contain';
  objectPosition?: string;
  adaptPortrait?: boolean;
  className?: string;
  surface?: 'dark' | 'light';
  sx?: SxProps<Theme>;
}

const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  widthHint,
  priority = false,
  objectFit = 'cover',
  objectPosition = 'center',
  adaptPortrait = true,
  className,
  surface = 'dark',
  sx,
}) => {
  const { t } = useAppTranslation();
  const [hasError, setHasError] = useState(false);
  const [useRawFallback, setUseRawFallback] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    setHasError(false);
    setUseRawFallback(false);
    setIsPortrait(false);
  }, [src]);

  const safeBaseUrl = getImageUrl(src);
  const optimizedUrl = getImageUrl(src, widthHint ? { width: widthHint } : undefined);
  const resolvedSrc = useRawFallback ? safeBaseUrl : optimizedUrl;
  const isDark = surface === 'dark';

  const handleLoad = (event: React.SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      setIsPortrait(img.naturalHeight > img.naturalWidth * 1.04);
    }
  };

  const handleError = () => {
    if (!useRawFallback && safeBaseUrl && optimizedUrl !== safeBaseUrl) {
      setUseRawFallback(true);
    } else {
      setHasError(true);
    }
  };

  if (!resolvedSrc || hasError) {
    return (
      <Box
        role="img"
        aria-label={alt}
        sx={[
          {
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 1,
            p: 3,
            textAlign: 'center',
            bgcolor: isDark ? MIT_COLORS.navyElevated : MIT_COLORS.mineral,
            color: isDark ? MIT_COLORS.textOnDarkMuted : MIT_COLORS.slate,
            border: `1px solid ${isDark ? MIT_COLORS.borderDark : MIT_COLORS.border}`,
          },
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      >
        <BrokenImageOutlinedIcon sx={{ fontSize: 30, opacity: 0.7 }} aria-hidden="true" />
        <Typography sx={{ fontSize: '0.84rem', fontWeight: 500 }}>
          {t('common.imageUnavailable')}
        </Typography>
      </Box>
    );
  }

  const usePortraitStage = adaptPortrait && objectFit === 'cover' && isPortrait;

  if (usePortraitStage) {
    return (
      <Box
        sx={[
          {
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: isDark ? '#061931' : '#EEF3F9',
          },
          ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
        ]}
      >
        <Box
          component="img"
          src={resolvedSrc}
          alt=""
          aria-hidden="true"
          data-backdrop="true"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.16)',
            filter: isDark
              ? 'blur(24px) brightness(0.42) saturate(1.1)'
              : 'blur(24px) brightness(0.96)',
            opacity: isDark ? 0.72 : 0.28,
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'relative',
            zIndex: 1,
            width: '100%',
            height: '100%',
            py: { xs: 1.25, md: 1.75 },
            px: { xs: 1.5, md: 2.5 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Box
            component="img"
            className={className}
            src={resolvedSrc}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding={priority ? 'sync' : 'async'}
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={handleLoad}
            onError={handleError}
            sx={{
              height: '100%',
              width: 'auto',
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              borderRadius: '10px',
              boxShadow: isDark
                ? '0 14px 36px rgba(0, 0, 0, 0.48), 0 0 0 1px rgba(255, 255, 255, 0.14)'
                : '0 12px 30px rgba(6, 30, 56, 0.16), 0 0 0 1px rgba(6, 30, 56, 0.08)',
              display: 'block',
            }}
          />
        </Box>
      </Box>
    );
  }

  return (
    <Box
      component="img"
      className={className}
      src={resolvedSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onLoad={handleLoad}
      onError={handleError}
      sx={[
        {
          width: '100%',
          height: '100%',
          objectFit,
          objectPosition,
          display: 'block',
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    />
  );
};

export default SmartImage;
