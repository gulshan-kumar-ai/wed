import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

/**
 * Lightweight 3D perspective tilt wrapper that responds smoothly to both mouse and touch
 * pointers without blocking vertical page scrolling (`touch-action: pan-y`).
 */
export default function Tilt3D({ children, className = '', maxTilt = 6 }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [maxTilt, -maxTilt]), { stiffness: 220, damping: 24 });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-maxTilt, maxTilt]), { stiffness: 220, damping: 24 });

  if (reduce) return <div className={className}>{children}</div>;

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
