'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

const FLIP_EASE = [0.22, 1, 0.36, 1] as const

export function FramerFlipLink({
  label,
  href,
  isActive = false,
  external = false,
  className,
}: {
  label: string
  href: string
  isActive?: boolean
  external?: boolean
  className?: string
}) {
  const [hovered, setHovered] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        'relative inline-flex h-[20px] flex-col justify-start overflow-hidden text-[14px] uppercase leading-[1.3em] tracking-[-0.01em] transition-colors md:text-[16px]',
        isActive ? 'text-white' : 'text-[#9e9e9e] hover:text-white',
        className,
      )}
      style={{
        fontFamily: 'var(--font-sans)',
        perspective: '400px',
      }}
    >
      <motion.span
        animate={
          prefersReducedMotion
            ? {}
            : hovered
              ? { y: '-100%', rotateX: 90, opacity: 0 }
              : { y: '0%', rotateX: 0, opacity: 1 }
        }
        transition={{ duration: 0.3, ease: FLIP_EASE }}
        className="block leading-[20px]"
        style={{ transformOrigin: '50% 0%' }}
      >
        {label}
      </motion.span>
      <motion.span
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? {}
            : hovered
              ? { y: '-100%', rotateX: 0, opacity: 1 }
              : { y: '0%', rotateX: -90, opacity: 0 }
        }
        transition={{ duration: 0.3, ease: FLIP_EASE }}
        className="block leading-[20px] text-white"
        style={{ transformOrigin: '50% 100%' }}
      >
        {label}
      </motion.span>
    </a>
  )
}
