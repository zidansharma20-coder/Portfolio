import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const stats = await prisma.stat.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json({ stats })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const target = Number(data.target)
    if (!Number.isFinite(target) || !data.label?.trim()) {
      return NextResponse.json({ error: "Number and title are required" }, { status: 400 })
    }

    const stat = await prisma.stat.create({
      data: {
        target,
        suffix: typeof data.suffix === 'string' ? data.suffix : '+',
        label: data.label.trim(),
        order: Number.isFinite(Number(data.order)) ? Number(data.order) : 0,
      },
    })
    revalidatePath('/')
    return NextResponse.json({ stat })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create stat"
    console.error("Stat creation error:", error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const { id, target, suffix, label, order } = data

    const stat = await prisma.stat.update({
      where: { id },
      data: {
        target: Number.isFinite(Number(target)) ? Number(target) : 0,
        suffix: typeof suffix === 'string' ? suffix : '+',
        label: label?.trim() || '',
        order: Number.isFinite(Number(order)) ? Number(order) : 0,
      },
    })
    revalidatePath('/')
    return NextResponse.json({ stat })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update stat" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    await prisma.stat.delete({
      where: { id },
    })
    revalidatePath('/')
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete stat" }, { status: 500 })
  }
}
