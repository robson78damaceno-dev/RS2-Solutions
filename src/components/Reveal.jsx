import { motion } from 'framer-motion'

export const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0 },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
}

const ease = [0.22, 1, 0.36, 1]

/**
 * Elemento que aparece ao entrar na viewport (scroll reveal).
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 36,
  as = 'div',
  amount = 0.2,
}) {
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </Component>
  )
}

/**
 * Container que anima filhos em cascata ao scroll.
 */
export function RevealGroup({ children, className = '', amount = 0.12 }) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className = '', as = 'div' }) {
  const Component = motion[as] || motion.div

  return (
    <Component
      className={className}
      variants={fadeUp}
      transition={{ duration: 0.55, ease }}
    >
      {children}
    </Component>
  )
}
