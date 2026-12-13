import Image from 'next/image'
import { Reveal } from '@/components/reveal'

export type BrandItem = {
  id: string
  name: string
  logoUrl: string
}

export function Brands({ items = [] }: { items?: BrandItem[] }) {
  const track = items.length > 0 ? [...items, ...items] : []

  return (
    <section
      id="brands"
      className="mx-auto w-full max-w-[1280px] px-3 py-16 sm:px-5 md:py-20"
    >
      <Reveal>
        <h2
          className="text-balance text-[32px] font-normal uppercase leading-[1.1em] tracking-[0.04em] text-white md:text-[40px]"
          style={{ fontFamily: 'var(--font-display-medium)' }}
        >
          Brands I Worked With
        </h2>
      </Reveal>

      <Reveal delay={100}>
        {items.length === 0 ? (
          <div className="mt-8 border-y border-[#4a4a4a] py-10 text-center text-sm text-[#9e9e9e]">
            No brand logos added yet. Upload logos from the admin dashboard.
          </div>
        ) : (
          <div className="relative mt-8 overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-black to-transparent md:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-black to-transparent md:w-24"
            />

            <div className="animate-brands-marquee flex w-max items-center gap-6 hover:[animation-play-state:paused]">
              {track.map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="group relative h-20 w-44 shrink-0 rounded-2xl border border-[#4a4a4a]/70 bg-[#0a0a0a] p-[2px] transition-colors duration-300 hover:border-white/60"
                  title={brand.name}
                >
                  <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-white/5">
                    <Image
                      src={brand.logoUrl}
                      alt={brand.name}
                      fill
                      sizes="176px"
                      className="object-cover transition-transform duration-300 ease-out group-hover:scale-110"
                      unoptimized
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  )
}
