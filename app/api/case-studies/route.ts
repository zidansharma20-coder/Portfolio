import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "case-study"
  )
}

async function generateUniqueSlug(baseInput: string, excludeId?: string): Promise<string> {
  const base = slugify(baseInput)
  let candidate = base
  let counter = 2

  while (true) {
    const existing = await prisma.caseStudy.findFirst({
      where: {
        slug: candidate,
        ...(excludeId ? { NOT: { id: excludeId } } : {}),
      },
      select: { id: true },
    })
    if (!existing) return candidate
    candidate = `${base}-${counter}`
    counter++
  }
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return []
  return value.map((item) => String(item ?? "").trim()).filter(Boolean)
}

function sanitizeStats(value: unknown): { value: string; label: string }[] {
  if (!Array.isArray(value)) return []
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null
      const obj = item as { value?: unknown; label?: unknown }
      const val = String(obj.value ?? "").trim()
      const lbl = String(obj.label ?? "").trim()
      if (!val && !lbl) return null
      return { value: val, label: lbl }
    })
    .filter((x): x is { value: string; label: string } => x !== null)
}

function toBool(value: unknown, fallback = true): boolean {
  if (typeof value === "boolean") return value
  return fallback
}

function buildPayload(data: Record<string, unknown>, slug: string) {
  return {
    slug,
    brand: String(data.brand ?? "").trim(),
    title: String(data.title ?? "").trim(),
    year: String(data.year ?? "").trim() || new Date().getFullYear().toString(),
    metric: String(data.metric ?? "").trim(),
    metricLabel: String(data.metricLabel ?? "").trim(),
    imageUrl: String(data.imageUrl ?? "").trim(),
    mark: data.mark === "orbital" ? "orbital" : "monet",
    link: String(data.link ?? "").trim(),
    order: Number.isFinite(Number(data.order)) ? Number(data.order) : 0,

    // Section 1: Header & About the Client
    labelText: String(data.labelText ?? "").trim() || "Case Study",
    subtitle: String(data.subtitle ?? "").trim(),
    aboutClientLabel: String(data.aboutClientLabel ?? "").trim() || "About the Client",
    clientName: String(data.clientName ?? "").trim(),
    clientDescription: String(data.clientDescription ?? "").trim(),

    // Section 2: Info Bar
    clientLogoUrl: String(data.clientLogoUrl ?? "").trim(),
    clientLabel: String(data.clientLabel ?? "").trim() || "Client",
    industryLabel: String(data.industryLabel ?? "").trim() || "Industry",
    industry: String(data.industry ?? "").trim(),
    yearLabel: String(data.yearLabel ?? "").trim() || "Year",
    servicesLabel: String(data.servicesLabel ?? "").trim() || "Services",
    services: sanitizeStringArray(data.services),

    // Sections 3 & 4: Imagery
    heroBannerUrl: String(data.heroBannerUrl ?? "").trim(),
    galleryImageLeftUrl: String(data.galleryImageLeftUrl ?? "").trim(),
    galleryImageRightUrl: String(data.galleryImageRightUrl ?? "").trim(),

    // Section 5: Testimonial
    testimonialQuote: String(data.testimonialQuote ?? "").trim(),
    testimonialAuthor: String(data.testimonialAuthor ?? "").trim(),
    testimonialRole: String(data.testimonialRole ?? "").trim(),

    // Section 6: Challenges
    challengesHeading: String(data.challengesHeading ?? "").trim() || "The Challenges",
    challengesParagraphs: sanitizeStringArray(data.challengesParagraphs),

    // Section 7: Stats
    detailStats: sanitizeStats(data.detailStats),

    // Section 8: Solution Approach
    solutionHeading: String(data.solutionHeading ?? "").trim() || "Solution Approach",
    solutionParagraphs: sanitizeStringArray(data.solutionParagraphs),

    // Section 9: Results & Outlook
    resultsHeading: String(data.resultsHeading ?? "").trim() || "Results & Outlook",
    resultsIntro: String(data.resultsIntro ?? "").trim(),
    resultsBullets: sanitizeStringArray(data.resultsBullets),

    // Section visibility toggles
    showHeader: toBool(data.showHeader, true),
    showInfoBar: toBool(data.showInfoBar, true),
    showHeroImage: toBool(data.showHeroImage, true),
    showGallery: toBool(data.showGallery, true),
    showTestimonial: toBool(data.showTestimonial, true),
    showChallenges: toBool(data.showChallenges, true),
    showStats: toBool(data.showStats, true),
    showSolution: toBool(data.showSolution, true),
    showResults: toBool(data.showResults, true),
  }
}

export async function GET() {
  try {
    const caseStudies = await prisma.caseStudy.findMany({
      orderBy: { order: "asc" },
    })
    return NextResponse.json({ caseStudies })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch case studies" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    if (!data.brand?.trim() || !data.title?.trim() || !data.imageUrl?.trim()) {
      return NextResponse.json(
        { error: "Brand, title, and card background image are required" },
        { status: 400 },
      )
    }

    const slug = await generateUniqueSlug(data.slug?.trim() || data.title)
    const caseStudy = await prisma.caseStudy.create({
      data: buildPayload(data, slug),
    })

    revalidatePath("/")
    revalidatePath(`/case-studies/${slug}`)
    return NextResponse.json({ caseStudy })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create case study"
    console.error("Case study creation error:", error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const id = String(data.id ?? "").trim()
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    if (!data.brand?.trim() || !data.title?.trim() || !data.imageUrl?.trim()) {
      return NextResponse.json(
        { error: "Brand, title, and card background image are required" },
        { status: 400 },
      )
    }

    const existing = await prisma.caseStudy.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: "Case study not found" }, { status: 404 })
    }

    const desiredSlug = String(data.slug ?? "").trim() || existing.slug || data.title
    const slug = await generateUniqueSlug(desiredSlug, id)

    const caseStudy = await prisma.caseStudy.update({
      where: { id },
      data: buildPayload(data, slug),
    })

    revalidatePath("/")
    if (existing.slug) revalidatePath(`/case-studies/${existing.slug}`)
    revalidatePath(`/case-studies/${slug}`)
    return NextResponse.json({ caseStudy })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update case study"
    console.error("Case study update error:", error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const id = searchParams.get("id")

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    const deleted = await prisma.caseStudy.delete({
      where: { id },
    })
    revalidatePath("/")
    if (deleted.slug) revalidatePath(`/case-studies/${deleted.slug}`)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete case study" }, { status: 500 })
  }
}
