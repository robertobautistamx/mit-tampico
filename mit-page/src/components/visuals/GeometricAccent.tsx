import React from 'react';
import { Box, SxProps, Theme } from '@mui/material';

export type GeometricVariant = 'arcs' | 'angular' | 'gridNodes' | 'orbital';

interface GeometricAccentProps {
  variant: GeometricVariant;
  strokeColor?: string;
  accentColor?: string;
  sx?: SxProps<Theme>;
}

const GeometricAccent: React.FC<GeometricAccentProps> = ({
  variant,
  strokeColor = 'rgba(126, 184, 247, 0.14)',
  accentColor = 'rgba(59, 147, 255, 0.35)',
  sx,
}) => {
  return (
    <Box
      aria-hidden="true"
      sx={[
        {
          position: 'absolute',
          pointerEvents: 'none',
          userSelect: 'none',
          zIndex: 0,
          lineHeight: 0,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {variant === 'arcs' && (
        <svg width="460" height="460" viewBox="0 0 460 460" fill="none">
          <circle cx="460" cy="0" r="390" stroke={strokeColor} strokeWidth="1" />
          <circle cx="460" cy="0" r="290" stroke={strokeColor} strokeWidth="1" />
          <circle cx="460" cy="0" r="190" stroke={strokeColor} strokeWidth="1" strokeDasharray="6 6" />
          <line x1="70" y1="0" x2="460" y2="390" stroke={strokeColor} strokeWidth="1" />
          <circle cx="170" cy="100" r="4" fill={accentColor} />
          <circle cx="255" cy="185" r="3" fill={strokeColor} />
        </svg>
      )}

      {variant === 'angular' && (
        <svg width="540" height="420" viewBox="0 0 540 420" fill="none">
          <polygon
            points="120,0 540,0 540,420 280,420"
            fill="rgba(59, 147, 255, 0.04)"
          />
          <line x1="120" y1="0" x2="280" y2="420" stroke={strokeColor} strokeWidth="1" />
          <line x1="210" y1="0" x2="370" y2="420" stroke={strokeColor} strokeWidth="1" />
          <path
            d="M320 40 A140 140 0 0 1 460 180"
            stroke={accentColor}
            strokeWidth="1.5"
          />
          <rect
            x="388"
            y="84"
            width="64"
            height="64"
            rx="8"
            transform="rotate(15 388 84)"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <circle cx="192" cy="190" r="4" fill={accentColor} />
        </svg>
      )}

      {variant === 'gridNodes' && (
        <svg width="360" height="320" viewBox="0 0 360 320" fill="none">
          {[0, 1, 2, 3, 4, 5].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={40 + col * 52}
                cy={32 + row * 48}
                r="1.8"
                fill={strokeColor}
              />
            )),
          )}
          <rect
            x="144"
            y="80"
            width="104"
            height="96"
            rx="10"
            stroke={strokeColor}
            strokeWidth="1"
          />
          <line x1="92" y1="224" x2="296" y2="32" stroke={strokeColor} strokeWidth="1" />
          <circle cx="248" cy="80" r="4" fill={accentColor} />
        </svg>
      )}

      {variant === 'orbital' && (
        <svg width="440" height="440" viewBox="0 0 440 440" fill="none">
          <circle cx="220" cy="220" r="196" stroke={strokeColor} strokeWidth="1" />
          <circle cx="220" cy="220" r="132" stroke={strokeColor} strokeWidth="1" strokeDasharray="5 7" />
          <line x1="20" y1="320" x2="420" y2="120" stroke={strokeColor} strokeWidth="1" />
          <rect
            x="208"
            y="208"
            width="24"
            height="24"
            rx="4"
            transform="rotate(45 220 220)"
            stroke={accentColor}
            strokeWidth="1.2"
          />
          <circle cx="338" cy="161" r="4" fill={accentColor} />
        </svg>
      )}
    </Box>
  );
};

export default GeometricAccent;
