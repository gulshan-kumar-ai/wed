import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

/**
 * Lightweight 3D perspective tilt wrapper that responds smoothly to both mouse and touch
 * pointers without blocking vertical page scrolling (`touch-action: pan-y`).
 *   hoverOnly       tilt only under a mouse (no tilt, and no press-shrink, on touch screens)
 *   innerClassName  classes for the tilting layer, e.g. h-full so a card can fill a grid row
 */
export default function Tilt3D({ children, className = '', innerClassName = '', maxTilt = 6, hoverOnly = false }) {
  const reduce = useReducedMotion();
  const mouse = useMediaQuery('(hover: hover) and (pointer: fine)');
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), { stiffness: 220, damping: 24 });

  if (reduce || (hoverOnly && !mouse)) {
    return (
      <div className={className}>
        <div className={innerClassName}>{children}</div>
      </div>
    );
  }

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set(Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)));
    py.set(Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5)));
  };
  const onReset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className={className} style={{ perspective: '900px' }}>
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', touchAction: 'pan-y' }}
        whileTap={{ scale: 0.985 }}
        onPointerMove={onMove}
        onPointerLeave={onReset}
        onPointerCancel={onReset}
      >
        {children}
      </motion.div>
    </div>
  );
}
