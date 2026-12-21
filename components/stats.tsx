'use client'

import { Fragment } from 'react'
import { Reveal } from '@/components/reveal'

export type StatItem = {
  id?: string
  target: number
  suffix: string
  label: string
}

/* Tuning */
const CHANCE = 45 // % of word gaps that get extra space (0-100)
const MIN_EXTRA = 0.2 // smallest extra gap, in em
const MAX_EXTRA = 0.9 // largest extra gap, in em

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
  const headline =
    profile?.aboutText?.trim() ||
    'Creating striking visuals, compositions and creative experiences that stand out.'
  const subtext =
    profile?.bio?.trim() ||
    'From concept development to final art direction, every visual system is crafted to help brands, campaigns, and ideas communicate with clarity and impact.'

  return (
    <section
      id="about"
      className="flex w-full flex-col items-start justify-between gap-[32px] bg-transparent px-[20px] pt-[48px] pb-[24px] text-[#131313] min-[900px]:flex-row min-[900px]:gap-0 min-[900px]:px-[48px] min-[900px]:pt-[90px] min-[900px]:pb-[24px]"
      aria-label="About"
    >
      <Reveal className="shrink-0">
        <p className="m-0 text-[32px] font-medium leading-none tracking-[-0.04em] text-[#131313]">
          /About.
        </p>
      </Reveal>

      <div className="flex w-full max-w-[750px] flex-col">
        <Reveal>
          <div className="flex flex-col gap-[20px]">
            <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
              <SpacedText text={headline} block={0} />
            </p>
            <p className="m-0 whitespace-pre-line text-left text-[24px] font-medium leading-[1.1] tracking-[-0.06em] text-[#131313] min-[900px]:text-justify min-[900px]:text-[40px]">
              <SpacedText text={subtext} block={1} />
            </p>
          </div>
        </Reveal>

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