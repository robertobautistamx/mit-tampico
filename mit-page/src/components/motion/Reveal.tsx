import React, { useRef } from 'react';
import { Box, SxProps, Theme } from '@mui/material';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { MIT_COLORS } from '../../theme/tokens';

export const MIT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  offsetY?: number;
  sx?: SxProps<Theme>;
}

const Reveal: React.FC<RevealProps> = ({ children, delayMs = 0, offsetY = 18, sx }) => (
  <Box
    component={motion.div}
    initial={{ opacity: 0, y: offsetY }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 'some' }}
    transition={{
      duration: 0.56,
      delay: delayMs / 1000,
      ease: MIT_EASE,
    }}
    sx={sx}
  >
    {children}
  </Box>
);

interface TextMaskRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  immediate?: boolean;
  sx?: SxProps<Theme>;
}

export const TextMaskReveal: React.FC<TextMaskRevealProps> = ({
  children,
  delayMs = 0,
  immediate = false,
  sx,
}) => (
  <Box
    component={motion.span}
    initial={{ opacity: 0, y: 14 }}
    animate={immediate ? { opacity: 1, y: 0 } : undefined}
    whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
    viewport={immediate ? undefined : { once: true, amount: 'some' }}
    transition={{
      duration: 0.58,
      delay: delayMs / 1000,
      ease: MIT_EASE,
    }}
    sx={[{ display: 'block' }, ...(Array.isArray(sx) ? sx : sx ? [sx] : [])]}
  >
    {children}
  </Box>
);

interface ParallaxFrameProps {
  children: React.ReactNode;
  distance?: number;
  sx?: SxProps<Theme>;
}

export const ParallaxFrame: React.FC<ParallaxFrameProps> = ({
  children,
  distance = 24,
  sx,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <Box ref={ref} sx={sx}>
      <motion.div style={{ y, willChange: 'transform' }}>{children}</motion.div>
    </Box>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 2,
        bgcolor: 'transparent',
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      <motion.div
        style={{
          scaleX,
          transformOrigin: '0% 50%',
          height: '100%',
          width: '100%',
          background: `linear-gradient(90deg, ${MIT_COLORS.cobaltBright} 0%, ${MIT_COLORS.cobalt} 65%, ${MIT_COLORS.crimson} 100%)`,
        }}
      />
    </Box>
  );
};

export default Reveal;
