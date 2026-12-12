import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';

export type SectionTransitionVariant =
  | 'fluidWave'
  | 'angularSlope'
  | 'horizonArch'
  | 'softCrest'
  | 'footerCrown';

interface SectionTransitionProps {
  variant: SectionTransitionVariant;
  fill: string;
  position?: 'top' | 'bottom' | 'inline';
  accentFill?: string;
  secondaryFill?: string;
  strokeColor?: string;
  height?: { xs?: number; sm?: number; md?: number };
  sx?: SxProps<Theme>;
}

const DEFAULT_HEIGHTS: Record<SectionTransitionVariant, { xs: number; sm: number; md: number }> = {
  fluidWave: { xs: 40, sm: 54, md: 68 },
  angularSlope: { xs: 34, sm: 46, md: 58 },
  horizonArch: { xs: 36, sm: 50, md: 62 },
  softCrest: { xs: 34, sm: 44, md: 54 },
  footerCrown: { xs: 28, sm: 38, md: 46 },
};

const SectionTransition: React.FC<SectionTransitionProps> = ({
  variant,
  fill,
  position = 'bottom',
  accentFill = 'rgba(59, 147, 255, 0.16)',
  secondaryFill = 'rgba(255, 255, 255, 0.12)',
  strokeColor = 'rgba(126, 184, 247, 0.34)',
  height,
  sx,
}) => {
  const resolvedHeight = height ?? DEFAULT_HEIGHTS[variant];
  const isTop = position === 'top';

  const positionSx: SxProps<Theme> =
    position === 'inline'
      ? {
          position: 'relative',
          mb: '-1px',
        }
      : {
          position: 'absolute',
          left: 0,
          right: 0,
          zIndex: 2,
          ...(isTop ? { top: '-1px' } : { bottom: '-1px' }),
        };

  return (
    <Box
      aria-hidden="true"
      sx={[
        {
          width: '100%',
          height: resolvedHeight,
          lineHeight: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        },
        positionSx,
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        component="svg"
        viewBox="0 0 1440 88"
        preserveAspectRatio="none"
        sx={{
          display: 'block',
          width: '100%',
          height: '100%',
          transform: isTop ? 'scaleY(-1)' : undefined,
        }}
      >
        {variant === 'fluidWave' && (
          <>
            <path
              d="M0,42 C240,78 480,10 780,38 C1040,62 1260,18 1440,42 L1440,88 L0,88 Z"
              fill={accentFill}
            />
            <path
              d="M0,42 C240,78 480,10 780,38 C1040,62 1260,18 1440,42"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0,56 C300,24 580,76 920,46 C1160,24 1320,58 1440,48 L1440,88 L0,88 Z"
              fill={secondaryFill}
            />
            <path
              d="M0,34 C290,82 600,16 940,54 C1170,80 1330,38 1440,50 L1440,88 L0,88 Z"
              fill={fill}
            />
          </>
        )}

        {variant === 'angularSlope' && (
          <>
            <path d="M0,62 L920,16 L1440,42 L1440,88 L0,88 Z" fill={accentFill} />
            <path
              d="M0,62 L920,16 L1440,42"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M0,40 L560,72 L1440,22 L1440,88 L0,88 Z" fill={fill} />
          </>
        )}

        {variant === 'horizonArch' && (
          <>
            <path d="M0,58 Q560,6 1440,48 L1440,88 L0,88 Z" fill={accentFill} />
            <path
              d="M0,58 Q560,6 1440,48"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path d="M0,72 Q680,12 1440,62 L1440,88 L0,88 Z" fill={fill} />
          </>
        )}

        {variant === 'softCrest' && (
          <>
            <path
              d="M0,46 C380,14 820,76 1440,34 L1440,88 L0,88 Z"
              fill={accentFill}
            />
            <path
              d="M0,46 C380,14 820,76 1440,34"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0,62 C440,22 920,78 1440,42 L1440,88 L0,88 Z"
              fill={fill}
            />
          </>
        )}

        {variant === 'footerCrown' && (
          <>
            <path
              d="M0,56 C420,18 980,18 1440,56 L1440,88 L0,88 Z"
              fill={accentFill}
            />
            <path
              d="M0,66 C460,26 980,26 1440,66"
              fill="none"
              stroke={strokeColor}
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0,66 C460,26 980,26 1440,66 L1440,88 L0,88 Z"
              fill={fill}
            />
          </>
        )}
      </Box>
    </Box>
  );
};

export default SectionTransition;
