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
    <section id="brands" className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
      <Reveal>
        <h2 className="text-balance text-center text-3xl font-bold tracking-tight text-foreground md:text-5xl">
          Brands I <span className="font-serif font-normal italic">worked with</span>
        </h2>
      </Reveal>

      <Reveal delay={100}>
        {items.length === 0 ? (
          <div className="mt-10 border-y border-border py-12 text-center text-sm text-muted-foreground">
            No brand logos added yet. Upload logos from the admin dashboard.
          </div>
        ) : (
          <div className="relative mt-10 overflow-hidden py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent md:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent md:w-24"
            />

            <div className="animate-brands-marquee flex w-max gap-6 hover:[animation-play-state:paused]">
              {track.map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl border border-border/70 bg-card px-6 py-4 shadow-xs transition-all duration-300 hover:border-border hover:shadow-sm"
                  title={brand.name}
                >
                  <div className="relative h-10 w-full">
                    <Image
                      src={brand.logoUrl}
                      alt={brand.name}
                      fill
                      sizes="176px"
                      className="object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0"
                      unoptimized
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
