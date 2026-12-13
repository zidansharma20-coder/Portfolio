import { Reveal } from '@/components/reveal'

const steps = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand the idea, audience and objective.',
  },
  {
    number: '02',
    title: 'Concept',
    description: 'Turn the brief into a strong visual direction.',
  },
  {
    number: '03',
    title: 'Visualize',
    description: 'Build and refine the visual experience.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Create polished, purposeful final work.',
  },
]

export function Process() {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-3 py-16 sm:px-5 md:py-24">
      <Reveal>
        <h2
          className="text-balance text-center text-[32px] font-normal uppercase leading-[1.1em] tracking-[0.04em] text-white md:text-[40px]"
          style={{ fontFamily: 'var(--font-display-medium)' }}
        >
          From Idea to Impact
        </h2>
        <p className="mx-auto mt-3 max-w-md text-center text-[14px] leading-[130%] tracking-[-0.01em] text-[#9e9e9e]">
          A simple, deliberate process behind every project.
        </p>
      </Reveal>

      <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
        <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-[#4a4a4a] md:block" />
        {steps.map((step, i) => (
          <Reveal key={step.number} delay={i * 120} as="div" className="relative">
            <li className="group flex flex-col items-start gap-4 md:items-center md:text-center">
              <span
                className="relative z-10 flex size-14 items-center justify-center rounded-full border border-[#4a4a4a] bg-black text-base text-white transition-colors group-hover:border-white"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {step.number}
              </span>
              <div>
                <h3 className="text-lg font-medium uppercase tracking-wide text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9e9e9e]">
                  {step.description}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
