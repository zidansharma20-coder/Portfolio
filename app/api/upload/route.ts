import { NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"
import crypto from "node:crypto"

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
}

const ALLOWED_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"])

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file")

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 })
    }

    const ext = path.extname(file.name || "").toLowerCase()
    const mappedExt = ALLOWED_TYPES[file.type]

    if (!mappedExt || (ext && !ALLOWED_EXTENSIONS.has(ext))) {
      return NextResponse.json(
        { error: "Invalid file type. Only JPG, PNG, and WebP images are allowed." },
        { status: 400 },
      )
    }

    if (file.size <= 0) {
      return NextResponse.json({ error: "Uploaded file is empty." }, { status: 400 })
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File is too large. Maximum allowed size is 5 MB." },
        { status: 400 },
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())

    // Save locally under public/uploads with a sanitized unique filename
    const uploadDir = path.join(process.cwd(), "public", "uploads")
    await mkdir(uploadDir, { recursive: true })

    const baseName = path
      .basename(file.name || "image", ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 40) || "image"

    const uniqueName = `${baseName}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${mappedExt}`
    const targetPath = path.join(uploadDir, uniqueName)

    await writeFile(targetPath, buffer)

    return NextResponse.json({
      url: `/uploads/${uniqueName}`,
      name: uniqueName,
      size: file.size,
      type: file.type,
    })
  } catch (error: unknown) {
    console.error("Image upload error:", error)
    const message = error instanceof Error ? error.message : "Failed to upload image"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
