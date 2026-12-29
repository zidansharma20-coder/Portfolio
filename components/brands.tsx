'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export type BrandItem = {
  id: string
  name: string
  logoUrl: string
}

/* Tuning — unified scroll-driven rise + auto-finish final 20% for all brand rows together */
const START_AT = 0.88 // starts rising when the section top reaches 88% of viewport height
const END_AT = 0.25 // target end position as the grid rises into view
const TRAVEL = 0.5 // how far below its final spot the grid starts, in screen heights
const AUTO_FINISH_AT = 0.8 // once scroll reaches 80%, the final 20% completes automatically
const AUTO_RESET_AT = 0.72 // scrolling back above 72% re-engages scroll tracking
const AUTO_DURATION = 450 // ms for the automatic final 20% completion
const SMOOTHING = 0.16

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

type GridCell = BrandItem | { id: '__clients-worldwide__'; isStat: true }

export function Brands({ items = [] }: { items?: BrandItem[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)

  const cells: GridCell[] = [
    ...items,
    { id: '__clients-worldwide__', isStat: true },
  ]

  useEffect(() => {
    const section = sectionRef.current
    const el = wrapRef.current
    const grid = gridRef.current
    if (!section || !el || !grid || items.length === 0) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = 0
    let vh = window.innerHeight
    let startScroll = 0
    let endScroll = 1
    let listening = false
    let autoDone = reduce
    let autoStart = 0
    let autoFrom = 0
    let target = reduce ? 1 : 0
    let current = target

    const apply = (p: number) => {
      if (p >= 1) {
        grid.style.transform = 'translate3d(0, 0, 0)'
        return
      }
      grid.style.transform = `translate3d(0, ${(1 - easeOut(p)) * vh * TRAVEL}px, 0)`
    }

    const measure = () => {
      vh = window.innerHeight
      const top = el.getBoundingClientRect().top + window.scrollY
      startScroll = top - START_AT * vh
      endScroll = Math.max(startScroll + 1, top - END_AT * vh)
    }

    const readTarget = () => {
      if (reduce) return
      const scrollP = clamp01((window.scrollY - startScroll) / (endScroll - startScroll))
      if (!autoDone && scrollP >= AUTO_FINISH_AT) {
        autoDone = true
        autoStart = performance.now()
        autoFrom = current
        target = 1
      } else if (autoDone && scrollP < AUTO_RESET_AT) {
        autoDone = false
        autoStart = 0
        target = scrollP
      } else if (!autoDone) {
        target = scrollP
      }
    }

    const tick = (now: number) => {
      if (autoDone && autoStart) {
        const t = clamp01((now - autoStart) / AUTO_DURATION)
        current = autoFrom + (1 - autoFrom) * easeOut(t)
        apply(current)
        if (t >= 1) {
          current = 1
          apply(1)
          autoStart = 0
          raf = 0
          last = 0
          return
        }
        raf = requestAnimationFrame(tick)
        return
      }

      const dt = last ? Math.min(now - last, 50) : 16.7
      last = now
      const k = 1 - Math.pow(1 - SMOOTHING, dt / 16.7)
      current += (target - current) * k

      if (Math.abs(target - current) < 0.0005) {
        current = target
        apply(current)
        raf = 0
        last = 0
        return
      }
      apply(current)
      raf = requestAnimationFrame(tick)
    }

    const onScroll = () => {
      readTarget()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    let resizeRaf = 0
    const onResize = () => {
      if (resizeRaf) return
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0
        measure()
        readTarget()
        if (!raf) raf = requestAnimationFrame(tick)
      })
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !listening) {
          listening = true
          measure()
          onScroll()
          window.addEventListener('scroll', onScroll, { passive: true })
        } else if (!entry.isIntersecting && listening) {
          listening = false
          window.removeEventListener('scroll', onScroll)
          readTarget()
          current = target
          apply(current)
        }
      },
      { rootMargin: '100% 0px 100% 0px' },
    )

    measure()
    readTarget()
    current = target
    apply(current)
    io.observe(el)

    const ro = new ResizeObserver(onResize)
    ro.observe(section)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [items.length])

  return (
    <section
      ref={sectionRef}
      id="brands"
      className="relative w-full bg-transparent pt-[40px] pb-[clamp(44px,5vw,76px)]"
      aria-label="Brands I've designed for"
    >
      {/* Top metadata header matching other section headings */}
      <div className="mb-[41px]">
        <h2 className="sec-label m-0">
          /Brands I&apos;ve designed for.
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="border border-black/20 bg-white/15 py-12 text-center text-sm !text-[#787878]">
          No brand logos added yet. Upload logos from the admin dashboard.
        </div>
      ) : (
        <div ref={wrapRef}>
          <div
            ref={gridRef}
            className="grid grid-cols-2 gap-[10px] will-change-transform lg:grid-cols-4"
            style={{ transform: 'translate3d(0, 100vh, 0)' }}
          >
            {cells.map((cell) =>
              'isStat' in cell ? (
                <div
                  key={cell.id}
                  className="group flex h-[112px] w-full flex-col items-center justify-center border border-black/20 bg-white/15 px-6 py-5 text-center transition-colors duration-300 hover:border-black/40 sm:h-[126px] lg:h-[140px]"
                >
                  <div className="flex flex-col items-center transition-transform duration-300 ease-out group-hover:scale-[1.04]">
                    <span className="text-[clamp(34px,3vw,46px)] font-medium leading-none tracking-[-0.04em] !text-[#131313]">
                      100+
                    </span>
                    <span className="mt-2 text-[clamp(11px,0.9vw,13px)] font-medium uppercase tracking-[0.12em] !text-[#5A5A5A]">
                      Clients Worldwide
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  key={cell.id}
                  className="group relative flex h-[112px] w-full items-center justify-center border border-black/20 bg-white/15 px-6 py-5 transition-colors duration-300 hover:border-black/40 sm:h-[126px] lg:h-[140px]"
                  title={cell.name}
                >
                  <div className="relative h-full w-full max-w-[168px]">
                    <Image
                      src={cell.logoUrl}
                      alt={cell.name}
                      fill
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      loading="lazy"
                      decoding="async"
                      className="object-contain grayscale transition-all duration-300 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                      unoptimized
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      )}
    </section>
  )
}
