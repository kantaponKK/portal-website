import { Box } from '@mui/material';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Props {
  children: React.ReactNode;
}

export default function MouseEffect({ children }: Props) {
  const [windowSize, setWindowSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    function updateSize() {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    }
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Always call hooks unconditionally:
  const width = windowSize?.width ?? 0;
  const height = windowSize?.height ?? 0;

  const backgroundX = useTransform(mouseX, [0, width || 1], [-20, 20]);
  const backgroundY = useTransform(mouseY, [0, height || 1], [-20, 20]);

  return (
    <Box
      sx={{
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        position: 'relative',
        background: 'linear-gradient(135deg, #6b73ff 0%, #000dff 100%)',
      }}
    >
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '110vw',
          height: '110vh',
          background: 'radial-gradient(circle at center, rgba(255,255,255,0.2), transparent 80%)',
          x: backgroundX,
          y: backgroundY,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      {children}
    </Box>
  );
}
