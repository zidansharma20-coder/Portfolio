import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json({ experiences })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch experience entries" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const experience = await prisma.experience.create({
      data: {
        period: data.period,
        role: data.role,
        company: data.company,
        description: data.description,
        order: Number.isFinite(Number(data.order)) ? Number(data.order) : 0,
      },
    })
    revalidatePath('/')
    return NextResponse.json({ experience })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create experience"
    console.error("Experience creation error:", error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const { id, period, role, company, description, order } = data

    const experience = await prisma.experience.update({
      where: { id },
      data: {
        period,
        role,
        company,
        description,
        order: Number.isFinite(Number(order)) ? Number(order) : 0,
      },
    })
    revalidatePath('/')
    return NextResponse.json({ experience })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update experience" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    await prisma.experience.delete({
      where: { id },
    })
    revalidatePath('/')
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete experience" }, { status: 500 })
  }
}
