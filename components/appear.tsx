'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/* Fades in and rises when it scrolls into view, once. */
export function Appear({
  children,
  y = 24, // how far below its spot it starts, in px
  delay = 0, // ms
  duration = 900, // ms
  ease = 'cubic-bezier(0.22,1,0.36,1)',
  start, // optional: fraction of the screen height from the top where it should trigger (0.84 = 84% down)
  className,
  style,
}: {
  children: ReactNode
  y?: number
  delay?: number
  duration?: number
  ease?: string
  start?: number
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      start === undefined
        ? { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
        : { threshold: 0, rootMargin: `0px 0px -${Math.round((1 - start) * 100)}% 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [start])

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : `translate3d(0, ${y}px, 0)`,
        transition: `opacity ${duration}ms ${ease} ${delay}ms, transform ${duration}ms ${ease} ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  )
}