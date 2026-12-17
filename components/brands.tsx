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
      className="w-full bg-transparent py-8 md:py-10"
      aria-label="Brands I worked with"
    >
      <Reveal>
        {items.length === 0 ? (
          <div className="mx-4 border-y border-white/10 py-8 text-center text-sm text-[#8d9984] sm:mx-6 md:mx-8">
            No brand logos added yet. Upload logos from the admin dashboard.
          </div>
        ) : (
          <div
            className="relative overflow-hidden py-2"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            }}
          >

            <div className="animate-brands-marquee flex w-max items-center gap-4 will-change-transform hover:[animation-play-state:paused]">
              {track.map((brand, idx) => (
                <div
                  key={`${brand.id}-${idx}`}
                  className="group relative flex h-16 w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white px-5 py-3 shadow-sm transition-transform duration-300 hover:scale-[1.03]"
                  title={brand.name}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={brand.logoUrl}
                      alt={brand.name}
                      fill
                      sizes="176px"
                      className="object-contain grayscale transition-all duration-300 ease-out group-hover:grayscale-0"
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
