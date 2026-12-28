'use client'

import { useEffect, useRef } from 'react'
import { HoverLink } from '@/components/hover-link'

export type ShowcaseProject = {
  slug: string
  title: string
  image: string
}

/* Tuning */
const ABOUT_START = 0.35 // boxes start when the bottom of the About section ("More about me" box) reaches this fraction of the screen height from the top. Lower = starts later
const END_AT = 0.12 // boxes are fully in place when the grid's top edge reaches this fraction of the screen
const TRAVEL = 0.6 // how far below its final spot a column starts, in screen heights
const DELAY = [0.24, 0.12, 0, 0.12, 0.24] // how late each column starts (center first)
const MAX_DELAY = 0.24
const AUTO_FINISH_AT = 0.8 // once scroll reaches 80%, the final 20% runs as a time-based tween independent of scroll
const AUTO_RESET_AT = 0.72 // scrolling back above 72% re-engages scroll tracking
const AUTO_DURATION = 450 // ms for the automatic final 20% completion
const SMOOTHING = 0.16 // 0.08 = floaty and slow, 0.25 = snappy

const GAP = 'clamp(6px,1vw,16px)'

/* Slow, soft zoom: change duration-[1100ms] for speed, scale-[1.06] for how far */
const ZOOM =
  'absolute inset-0 h-full w-full transform-gpu object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100'

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

function Tile({ project }: { project: ShowcaseProject | null }) {
  if (!project) {
    return <div className="aspect-[249/234] w-full overflow-hidden bg-[#dcdcdc]" />
  }

  return (
    <HoverLink
      href={`/work/${project.slug}`}
      label="View case study"
      ariaLabel={`View case study: ${project.title}`}
      hideLabelOnSmall
      className="aspect-[249/234] w-full bg-[#dcdcdc]"
    >
      <img
        src={project.image}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className={ZOOM}
      />
    </HoverLink>
  )
}

export function Showcase({ projects = [] }: { projects?: ShowcaseProject[] }) {
  const wrap = useRef<HTMLDivElement>(null)
  const cols = useRef<(HTMLDivElement | null)[]>([])

  // 10 boxes; if you have fewer projects they repeat
  const slots: (ShowcaseProject | null)[] = Array.from({ length: 10 }, (_, i) =>
    projects.length ? projects[i % projects.length] : null,
  )

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const section = el.closest('section')

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = 0
    let vh = window.innerHeight
    let startScroll = 0 // scroll position where the boxes begin to rise
    let endScroll = 1 // scroll position where they are fully in place
    let listening = false
    let idleTimer: ReturnType<typeof setTimeout> | undefined
    let autoDone = reduce // latches true at 80% so the final 20% finishes on its own timer
    let autoStart = 0
    let autoFrom = 0
    let target = reduce ? 1 : 0
    let current = target

    const apply = (p: number) => {
      cols.current.forEach((c, i) => {
        if (!c) return
        const local = clamp01((p - DELAY[i]) / (1 - MAX_DELAY))
        c.style.transform = `translate3d(0, ${(1 - easeOut(local)) * vh * TRAVEL}px, 0)`
      })
    }

    // measured once (and again on resize), never while scrolling
    const measure = () => {
      vh = window.innerHeight
      const gridTop = el.getBoundingClientRect().top + window.scrollY
      const prev = section?.previousElementSibling as HTMLElement | null // the About section
      const aboutBottom = prev
        ? prev.getBoundingClientRect().bottom + window.scrollY
        : gridTop - 60
      startScroll = aboutBottom - ABOUT_START * vh
      endScroll = Math.max(startScroll + 1, gridTop - END_AT * vh)
    }

    // reads only window.scrollY, which is cheap, so scrolling never forces a layout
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
      // Final 20%: pure time-based tween from autoFrom -> 1, completely independent of scroll
      if (autoDone && autoStart) {
        const t = clamp01((now - autoStart) / AUTO_DURATION)
        current = autoFrom + (1 - autoFrom) * easeOut(t)
        apply(current)
        if (t >= 1) {
          current = 1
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
      const k = 1 - Math.pow(1 - SMOOTHING, dt / 16.7) // same feel at 60Hz and 120Hz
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

      // hover effects are paused while scrolling, so boxes passing under the mouse
      // don't trigger zooms and overlays (that is what made scrolling feel slow)
      el.style.pointerEvents = 'none'
      if (idleTimer) clearTimeout(idleTimer)
      idleTimer = setTimeout(() => {
        el.style.pointerEvents = ''
      }, 140)
    }

    let decoded = false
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

    // the scroll listener only runs while the grid is near the screen
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !listening) {
          listening = true
          if (!decoded) {
            decoded = true
            el.querySelectorAll('img').forEach((img) => {
              img.decode?.().catch(() => {})
            })
          }
          measure()
          onScroll()
          window.addEventListener('scroll', onScroll, { passive: true })
        } else if (!entry.isIntersecting && listening) {
          listening = false
          window.removeEventListener('scroll', onScroll)
          // jump straight to the right end state (handles anchor links that skip past it)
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

    // re-measure only on viewport resize or showcase size change (never on every body mutation)
    const ro = new ResizeObserver(onResize)
    if (section) ro.observe(section)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (raf) cancelAnimationFrame(raf)
      if (resizeRaf) cancelAnimationFrame(resizeRaf)
      if (idleTimer) clearTimeout(idleTimer)
      el.style.pointerEvents = ''
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section
      id="showcase"
      aria-label="Selected visuals"
      className="relative w-full pt-[clamp(48px,6vw,100px)] pb-[clamp(48px,6vw,100px)]"
    >
      {/* clips the bottom edge so columns rise out of it instead of sliding over the next section */}
      <div ref={wrap} className="overflow-hidden">
        <div className="grid grid-cols-5" style={{ gap: GAP }}>
          {[0, 1, 2, 3, 4].map((c) => (
            <div
              key={c}
              ref={(el) => {
                cols.current[c] = el
              }}
              className="flex flex-col will-change-transform"
              style={{
                gap: GAP,
                transform: 'translate3d(0, 100vh, 0)',
              }}
            >
              <Tile project={slots[c]} />
              <Tile project={slots[c + 5]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}