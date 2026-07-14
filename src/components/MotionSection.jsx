import { motion } from 'framer-motion'

const defaults = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
}

export default function MotionSection({
  children,
  className = '',
  id,
  delay = 0,
  as = 'section',
}) {
  const Component = motion[as] || motion.section

  return (
    <Component
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -40px 0px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay }}
      variants={defaults}
    >
      {children}
    </Component>
  )
}
