'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type Variant = 'fadeUp' | 'slideLeft' | 'slideRight' | 'clipReveal' | 'scaleIn'

const variants: Record<Variant, { hidden: object; visible: object }> = {
  fadeUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0 },
  },
  clipReveal: {
    hidden: { opacity: 0, clipPath: 'inset(100% 0 0 0)' },
    visible: { opacity: 1, clipPath: 'inset(0% 0 0 0)' },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
  },
}

export default function ScrollAnimator({
  children,
  variant = 'fadeUp',
  delay = 0,
  className = '',
}: {
  children: ReactNode
  variant?: Variant
  delay?: number
  className?: string
}) {
  const v = variants[variant]

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: v.hidden,
        visible: {
          ...v.visible,
          transition: {
            type: 'spring',
            stiffness: 80,
            damping: 20,
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
