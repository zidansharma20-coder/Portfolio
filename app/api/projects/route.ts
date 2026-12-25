import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { order: 'asc' }
    })
    return NextResponse.json({ projects })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const project = await prisma.project.create({
      data: {
        title: data.title,
        description: data.description,
        overview: data.overview || null,
        client: data.client || null,
        services: data.services || null,
        ctaLabel: data.ctaLabel || null,
        imageUrl: data.imageUrl || null,
        galleryImages: Array.isArray(data.galleryImages)
          ? data.galleryImages.map((u: string) => u.trim()).filter(Boolean)
          : [],
        link: data.link || null,
        repoUrl: data.repoUrl || null,
        tags: Array.isArray(data.tags) ? data.tags : [],
        year: data.year || new Date().getFullYear().toString(),
        order: Number.isFinite(data.order) ? data.order : 0,
      }
    })
    revalidatePath('/')
    revalidatePath(`/work/${project.id}`)
    return NextResponse.json({ project })
  } catch (error: any) {
    console.error("Project creation error:", error)
    return NextResponse.json({ error: error.message || "Failed to create project" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const { id, createdAt, updatedAt, ...rest } = data

    const updateData: Record<string, any> = {
      ...rest,
      overview: rest.overview || null,
      client: rest.client || null,
      services: rest.services || null,
      ctaLabel: rest.ctaLabel || null,
      imageUrl: rest.imageUrl || null,
      link: rest.link || null,
      repoUrl: rest.repoUrl || null,
      galleryImages: Array.isArray(rest.galleryImages)
        ? rest.galleryImages.map((u: string) => u.trim()).filter(Boolean)
        : [],
      tags: Array.isArray(rest.tags) ? rest.tags : [],
      order: Number.isFinite(rest.order) ? rest.order : 0,
    }

    const project = await prisma.project.update({
      where: { id },
      data: updateData
    })
    revalidatePath('/')
    revalidatePath(`/work/${id}`)
    return NextResponse.json({ project })
  } catch (error: any) {
    console.error("Project update error:", error)
    return NextResponse.json({ error: error.message || "Failed to update project" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    await prisma.project.delete({
      where: { id }
    })
    revalidatePath('/')
    revalidatePath(`/work/${id}`)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 })
  }
}
