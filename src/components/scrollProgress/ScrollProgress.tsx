import { motion, useScroll, useSpring } from 'framer-motion';
import { color } from '../../styles/tokens';

/**
 * Thin progress bar pinned to the top of the viewport that fills
 * as the user scrolls the page — scroll-driven, GPU-friendly (scaleX).
 */
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        transformOrigin: '0%',
        scaleX,
        background: `linear-gradient(90deg, ${color.accent}, ${color.accentHi})`,
        zIndex: 1100,
      }}
    />
  );
};

export default ScrollProgress;
