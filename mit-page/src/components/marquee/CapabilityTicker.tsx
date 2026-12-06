import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { keyframes } from '@mui/system';
import { useAppTranslation } from '../../i18n/translate';
import { MIT_COLORS, MIT_FONTS } from '../../theme/tokens';

const marqueeLeft = keyframes`
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
`;

const CapabilityTicker: React.FC = () => {
  const { t } = useAppTranslation();

  const items = [
    { label: t('hero.tickerItems.ac'), dot: MIT_COLORS.cobalt },
    { label: t('hero.tickerItems.maintenance'), dot: MIT_COLORS.cobalt },
    { label: t('hero.tickerItems.electrical'), dot: MIT_COLORS.crimson },
    { label: t('hero.tickerItems.panels'), dot: MIT_COLORS.crimson },
    { label: t('hero.tickerItems.emergencies'), dot: MIT_COLORS.crimson },
    { label: t('hero.tickerItems.web'), dot: MIT_COLORS.navy },
    { label: t('hero.tickerItems.support'), dot: MIT_COLORS.navy },
    { label: t('hero.tickerItems.warranty'), dot: MIT_COLORS.cobalt },
  ];

  return (
    <Box
      component="section"
      aria-label={t('hero.tickerAria')}
      sx={{
        bgcolor: MIT_COLORS.white,
        borderBottom: `1px solid ${MIT_COLORS.border}`,
        py: { xs: 2.25, md: 2.75 },
        position: 'relative',
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
        <Box
          sx={{
            width: '100%',
            overflow: 'hidden',
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
            '&:hover .mit-ticker-track': {
              animationPlayState: 'paused',
            },
          }}
        >
          <Box
            className="mit-ticker-track"
            sx={{
              display: 'flex',
              width: 'max-content',
              willChange: 'transform',
              animation: `${marqueeLeft} 28s linear infinite`,
            }}
          >
            {[0, 1].map((dupIdx) => (
              <Box
                key={dupIdx}
                aria-hidden={dupIdx === 1}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  flexShrink: 0,
                }}
              >
                {items.map((item, idx) => (
                  <Box
                    key={`${dupIdx}-${idx}`}
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 2.25,
                      pr: { xs: 3.5, md: 5 },
                    }}
                  >
                    <Box
                      aria-hidden="true"
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: '1px',
                        bgcolor: item.dot,
                        flexShrink: 0,
                      }}
                    />
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: MIT_FONTS.display,
                        fontSize: { xs: '0.86rem', md: '0.94rem' },
                        fontWeight: 600,
                        color: MIT_COLORS.ink,
                        letterSpacing: '0.01em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.label}
                    </Typography>
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default CapabilityTicker;
