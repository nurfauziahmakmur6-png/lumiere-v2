import { motion } from 'framer-motion'

const variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
}

/**
 * Wraps a page in a Framer Motion div for smooth route transitions.
 * AnimatePresence in App.jsx handles mounting/unmounting.
 */
export default function PageTransition({ children, className = '' }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`page-wrapper ${className}`}
    >
      {children}
    </motion.div>
  )
}
