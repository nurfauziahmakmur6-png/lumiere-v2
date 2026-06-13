import { motion } from 'framer-motion'

/**
 * Wraps children in a fade-up reveal triggered when the element
 * enters the viewport. Use `delay` (seconds) to stagger siblings.
 */
export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  distance = 28,
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.65, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
