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
  className,
  surface = 'dark',
  sx,
}) => {
  const { t } = useAppTranslation();
  const [hasError, setHasError] = useState(false);
  const [useRawFallback, setUseRawFallback] = useState(false);

  useEffect(() => {
    setHasError(false);
    setUseRawFallback(false);
  }, [src]);

  const safeBaseUrl = getImageUrl(src);
  const optimizedUrl = getImageUrl(src, widthHint ? { width: widthHint } : undefined);
  const resolvedSrc = useRawFallback ? safeBaseUrl : optimizedUrl;

  if (!resolvedSrc || hasError) {
    const isDark = surface === 'dark';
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

  return (
    <Box
      component="img"
      className={className}
      src={resolvedSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => {
        if (!useRawFallback && safeBaseUrl && optimizedUrl !== safeBaseUrl) {
          setUseRawFallback(true);
        } else {
          setHasError(true);
        }
      }}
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
