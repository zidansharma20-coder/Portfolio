import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import prisma from '@/lib/prisma'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-dynamic'
export const revalidate = 0

function normalizeExternalUrl(raw?: string | null): string | null {
  const trimmed = raw?.trim()
  if (!trimmed) return null
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed
  return `https://${trimmed}`
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  // Validate MongoDB ObjectId format before querying
  const isValidObjectId = /^[0-9a-fA-F]{24}$/.test(slug)
  if (!isValidObjectId) notFound()

  const [project, profile] = await Promise.all([
    prisma.project.findUnique({ where: { id: slug } }),
    prisma.profile.findFirst(),
  ])

  if (!project) notFound()

  const servicesLabel =
    project.services?.trim() ||
    (project.tags && project.tags.length > 0 ? project.tags.join(', ') : 'Design & Art Direction')
  const clientLabel = project.client?.trim() || '—'
  const yearLabel =
    project.year?.trim() || new Date(project.createdAt).getFullYear().toString()
  const overviewText = project.overview?.trim() || project.description?.trim() || ''
  const ctaHref = normalizeExternalUrl(project.link)
  const ctaLabel = project.ctaLabel?.trim() || 'View website'

  // Build gallery list (exact 1080 × 1350 px / 4:5 portrait boxes)
  const gallery: string[] =
    project.galleryImages && project.galleryImages.length > 0
      ? project.galleryImages
      : project.imageUrl
        ? [project.imageUrl]
        : []

  return (
    <>
      <main className="w-full bg-[var(--bg)] text-[var(--text)]">
        <section className="w-full bg-transparent px-[32px] pt-[36px] pb-[64px] max-[700px]:px-[20px] max-[700px]:pt-[28px] max-[700px]:pb-[48px]">
          {/* Top Breadcrumb: Works | Services */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-[12px] font-medium leading-none tracking-[-0.02em]"
          >
            <Link
              href="/#work"
              className="!text-[var(--text)] transition-opacity hover:opacity-60"
            >
              Works
            </Link>
            <span className="!text-[var(--muted)]">|</span>
            <span className="!text-[var(--muted)]">{servicesLabel}</span>
          </nav>

          {/* Project Title */}
          <h1 className="mt-[10px] text-[clamp(32px,3.8vw,56px)] font-medium leading-[1.02] tracking-[-0.04em] !text-[var(--text)]">
            {project.title}
          </h1>

          {/* Editorial Overview Paragraph */}
          {overviewText && (
            <p className="mt-[22px] max-w-[740px] whitespace-pre-line text-[clamp(18px,1.85vw,28px)] font-medium leading-[1.2] tracking-[-0.03em] !text-[var(--text)]">
              {overviewText}
            </p>
          )}

          {/* 4-Column Metadata Row */}
          <div className="mt-[32px] grid grid-cols-2 items-end gap-x-8 gap-y-6 sm:grid-cols-4">
            <div>
              <p className="text-[11px] font-medium leading-none tracking-[-0.01em] !text-[var(--muted)]">
                Services
              </p>
              <p className="mt-1.5 text-[13px] font-medium leading-[1.3] tracking-[-0.02em] !text-[var(--text)]">
                {servicesLabel}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium leading-none tracking-[-0.01em] !text-[var(--muted)]">
                Client
              </p>
              <p className="mt-1.5 text-[13px] font-medium leading-[1.3] tracking-[-0.02em] !text-[var(--text)]">
                {clientLabel}
              </p>
            </div>

            <div>
              <p className="text-[11px] font-medium leading-none tracking-[-0.01em] !text-[var(--muted)]">
                Year
              </p>
              <p className="mt-1.5 text-[13px] font-medium leading-[1.3] tracking-[-0.02em] tabular-nums !text-[var(--text)]">
                {yearLabel}
              </p>
            </div>

            <div className="flex sm:justify-end">
              {ctaHref ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[38px] items-center gap-2 rounded-none bg-[var(--dark)] px-5 text-[12px] font-medium tracking-[-0.02em] !text-[var(--on-dark)] transition-opacity hover:opacity-80"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="size-3.5" />
                </a>
              ) : (
                <Link
                  href="/#work"
                  className="inline-flex h-[38px] items-center gap-2 rounded-none bg-[var(--dark)] px-5 text-[12px] font-medium tracking-[-0.02em] !text-[var(--on-dark)] transition-opacity hover:opacity-80"
                >
                  <span>Back to Works</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* 3-Column 1080 × 1350 (4:5 Portrait) Gallery Grid */}
          {gallery.length > 0 && (
            <div className="mt-[48px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((imgSrc, idx) => (
                <div
                  key={`${imgSrc}-${idx}`}
                  className="relative aspect-[1080/1350] w-full overflow-hidden rounded-none bg-[#D4D4D4]"
                >
                  <img
                    src={imgSrc}
                    alt={`${project.title} — visual ${idx + 1}`}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="block h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      <SiteFooter profile={profile} />
    </>
  )
}
