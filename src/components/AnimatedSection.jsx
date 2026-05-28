import { motion } from 'framer-motion'

const directionMap = {
  up:    { y: 40, x: 0 },
  down:  { y: -40, x: 0 },
  left:  { y: 0, x: 50 },
  right: { y: 0, x: -50 },
  none:  { y: 0, x: 0 },
}

export default function AnimatedSection({ children, className = '', delay = 0, direction = 'up' }) {
  const { x, y } = directionMap[direction] ?? directionMap.up

  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
