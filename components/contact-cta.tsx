'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function ContactCta({ profile }: { profile: any }) {
  const email = profile?.email || 'hello@zidansharma.com'
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="contact"
      className="border-t border-[#4a4a4a]/60 bg-black py-20 text-white md:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-3 text-center sm:px-5">
        <Reveal>
          <h2
            className="mx-auto max-w-3xl text-balance text-[32px] font-normal uppercase leading-[1.1em] tracking-[0.04em] text-white md:text-[40px]"
            style={{ fontFamily: 'var(--font-display-medium)' }}
          >
            Have an Idea Worth Visualizing?
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <p className="mx-auto mt-6 max-w-md text-pretty text-base leading-relaxed text-[#9e9e9e] md:text-lg">
            Let&apos;s turn your next idea into something people remember.
          </p>
        </Reveal>

        <Reveal delay={220}>
          <motion.a
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            href={`mailto:${email}`}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-medium uppercase tracking-wider text-black transition-colors hover:bg-[#c9c9c9]"
          >
            Start a Conversation
            <ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" />
          </motion.a>
        </Reveal>
      </div>
    </section>
  )
}
