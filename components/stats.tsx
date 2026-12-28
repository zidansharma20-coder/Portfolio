'use client'

import { Fragment, useEffect, useRef } from 'react'

export type StatItem = {
  id?: string
  target: number
  suffix: string
  label: string
}

/* Tuning — same scroll-driven rise as Showcase, finishing in half the scroll distance/time */
const START_AT = 0.92 // starts rising when top of #about hits 92% of viewport height
const END_AT = 0.62 // fully settled when top of #about hits 62% of viewport height (short, fast range)
const TRAVEL = 0.26 // vertical rise in screen heights
const SMOOTHING = 0.28 // ~2x faster than Showcase

const CHANCE = 45 // % of word gaps that get extra space (0-100)
const MIN_EXTRA = 0.2 // smallest extra gap, in em
const MAX_EXTRA = 0.9 // largest extra gap, in em

const clamp01 = (n: number) => Math.min(1, Math.max(0, n))
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

/* Same input always gives the same output, so server and browser match */
function extraGap(block: number, line: number, word: number) {
  const h =
    (Math.imul(block + 1, 73856093) ^
      Math.imul(line + 1, 83492791) ^
      Math.imul(word + 1, 19349663)) >>>
    0
  if (h % 100 >= CHANCE) return 0
  const t = ((h >>> 8) % 100) / 100
  return Number((MIN_EXTRA + t * (MAX_EXTRA - MIN_EXTRA)).toFixed(2))
}

function SpacedText({ text, block }: { text: string; block: number }) {
  const lines = text.split(/\r?\n/)
  return (
    <>
      {lines.map((line, l) => {
        const words = line.trim().split(/\s+/).filter(Boolean)
        return (
          <Fragment key={l}>
            {words.map((w, i) => {
              const extra = i < words.length - 1 ? extraGap(block, l, i) : 0
              return (
                <Fragment key={i}>
                  <span style={extra ? { marginRight: `${extra}em` } : undefined}>{w}</span>
                  {i < words.length - 1 ? ' ' : null}
                </Fragment>
              )
            })}
            {l < lines.length - 1 ? <br /> : null}
          </Fragment>
        )
      })}
    </>
  )
}

export function Stats({
  items = [],
  profile,
}: {
  items?: StatItem[]
  profile?: any
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const el = contentRef.current
    if (!section || !el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = 0
    let vh = window.innerHeight
    let startScroll = 0
    let endScroll = 1
    let target = reduce ? 1 : 0
    let current = target

    const apply = (p: number) => {
      el.style.transform = `translate3d(0, ${(1 - easeOut(p)) * vh * TRAVEL}px, 0)`
    }

    const measure = () => {
      vh = window.innerHeight
      const top = section.getBoundingClientRect().top + window.scrollY
      startScroll = top - START_AT * vh
      endScroll = Math.max(startScroll + 1, top - END_AT * vh)
    }

    const readTarget = () => {
      if (reduce) return
      target = clamp01((window.scrollY - startScroll) / (endScroll - startScroll))
    }

    const tick = (now: number) => {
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

    const onResize = () => {
      measure()
      readTarget()
      if (!raf) raf = requestAnimationFrame(tick)
    }

    measure()
    readTarget()
    current = target
    apply(current)

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const headline =
    profile?.aboutText?.trim() ||
    'Creating striking visuals, compositions and creative experiences that stand out.'
  const subtext =
    profile?.bio?.trim() ||
    'From concept development to final art direction, every visual system is crafted to help brands, campaigns, and ideas communicate with clarity and impact.'

  return (
    <section
      ref={sectionRef}
      id="about"
      className="flex w-full flex-col items-start justify-between gap-[32px] bg-transparent px-[20px] pt-[48px] pb-[24px] text-[#131313] min-[900px]:flex-row min-[900px]:gap-0 min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:pb-[24px]"
      aria-label="About"
    >
      <p className="m-0 shrink-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313]">
        /About.
      </p>

      <div
        ref={contentRef}
        className="flex w-full max-w-[750px] flex-col will-change-transform"
        style={{ transform: 'translate3d(0, 0px, 0)' }}
      >
        <div className="flex flex-col gap-[20px]">
          <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
            <SpacedText text={headline} block={0} />
          </p>

          <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
            <SpacedText text={subtext} block={1} />
          </p>
        </div>

        <a
          href="#experience"
          className="mt-[24px] flex h-[59px] items-center gap-[12px] self-end rounded-none bg-[#131313] px-[26px] text-[20px] font-medium tracking-[-0.06em] !text-[#FFFFFF]"
        >
          <span>More about me</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
