import { motion, useReducedMotion } from 'framer-motion';

/** Scroll-into-view reveal wrapper (respects reduced motion). */
export default function Reveal({ children, delay = 0, y = 26, ...rest }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay, ease: [0.21, 0.6, 0.35, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
