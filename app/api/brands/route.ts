import { NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"

export async function GET() {
  try {
    const brands = await prisma.brand.findMany({
      orderBy: { order: 'asc' },
    })
    return NextResponse.json({ brands })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch brands" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    if (!data.name || !data.logoUrl) {
      return NextResponse.json({ error: "Brand name and logo are required" }, { status: 400 })
    }

    const brand = await prisma.brand.create({
      data: {
        name: data.name,
        logoUrl: data.logoUrl,
        order: Number.isFinite(Number(data.order)) ? Number(data.order) : 0,
      },
    })
    revalidatePath('/')
    return NextResponse.json({ brand })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to create brand"
    console.error("Brand creation error:", error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const data = await request.json()
    const { id, name, logoUrl, order } = data

    const brand = await prisma.brand.update({
      where: { id },
      data: {
        name,
        logoUrl,
        order: Number.isFinite(Number(order)) ? Number(order) : 0,
      },
    })
    revalidatePath('/')
    return NextResponse.json({ brand })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update brand" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    await prisma.brand.delete({
      where: { id },
    })
    revalidatePath('/')
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete brand" }, { status: 500 })
  }
}

