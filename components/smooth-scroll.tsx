'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react'
import Lenis from 'lenis'

type SmoothScrollContextValue = {
  lenis: Lenis | null
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void
}

const HEADER_OFFSET = -72

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lenis: null,
  scrollTo: () => {},
})

export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mediaQuery.matches) return

    const instance = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      anchors: { offset: HEADER_OFFSET },
    })

    lenisRef.current = instance

    let rafId = 0
    const raf = (time: number) => {
      instance.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      instance.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = HEADER_OFFSET) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset })
      return
    }

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' })
    } else if (typeof target === 'string') {
      const el = document.querySelector(target)
      el?.scrollIntoView({ behavior: 'auto' })
    } else {
      target.scrollIntoView({ behavior: 'auto' })
    }
  }, [])

  const value = useMemo(
    () => ({
      get lenis() {
        return lenisRef.current
      },
      scrollTo,
    }),
    [scrollTo],
  )

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  )
}
