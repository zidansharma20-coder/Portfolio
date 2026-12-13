'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const FRAMER_EASE = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  className,
  delay = 0,
  variant = 'fade',
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  variant?: 'fade' | 'image'
  as?: 'div' | 'section' | 'span' | 'figure'
}) {
  const prefersReducedMotion = useReducedMotion()
  const MotionTag = motion[Tag]

  if (prefersReducedMotion) {
    const StaticTag = Tag
    return <StaticTag className={className}>{children}</StaticTag>
  }

  if (variant === 'image') {
    return (
      <MotionTag
        initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.6 }}
        whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{
          duration: 0.9,
          delay: delay / 1000,
          ease: FRAMER_EASE,
        }}
        className={cn(className)}
      >
        {children}
      </MotionTag>
    )
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.75,
        delay: delay / 1000,
        ease: FRAMER_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </MotionTag>
  )
}
