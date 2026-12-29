"use client"

import { useRef, useState } from "react"
import { UploadCloud, X, RefreshCw } from "lucide-react"

interface ImageUploadProps {
  value: string
  onChange: (value: string) => void
  label?: string
  compact?: boolean
}

const ACCEPTED_MIME = "image/jpeg,image/png,image/webp"

export function ImageUpload({
  value,
  onChange,
  label = "Upload Image",
  compact = false,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")

  const previewSrc =
    value && value.includes("res.cloudinary.com") && value.includes("/upload/")
      ? value.replace("/upload/", "/upload/f_auto,q_auto,w_600,c_limit/")
      : value

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError("")
    setUploading(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || "Failed to upload image.")
        return
      }

      if (data.url) {
        onChange(data.url)
      }
    } catch {
      setError("Network error while uploading image.")
    } finally {
      setUploading(false)
      if (inputRef.current) inputRef.current.value = ""
    }
  }

  return (
    <div className="space-y-3">
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_MIME}
        onChange={handleFileChange}
        className="hidden"
      />

      {value && (
        <div
          className={`relative overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950 ${
            compact ? "h-24 w-36" : "h-40 w-64 max-w-full"
          }`}
        >
          <img
            src={previewSrc}
            alt="Preview"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <button
            onClick={() => onChange("")}
            className="absolute right-2 top-2 rounded-md bg-red-600/90 p-1 text-white transition hover:bg-red-500"
            type="button"
            title="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="flex items-center gap-2 rounded-md border border-neutral-700 bg-neutral-950 px-3.5 py-2 text-sm text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {value ? <RefreshCw size={15} /> : <UploadCloud size={15} />}
          {uploading ? "Uploading..." : value ? "Replace Image" : label}
        </button>

        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="rounded-md border border-red-900/60 bg-red-950/30 px-3 py-2 text-xs text-red-300 transition hover:bg-red-900/40"
          >
            Remove
          </button>
        )}

        <span className="text-xs text-neutral-500">JPG, PNG, WebP (max 5 MB)</span>
      </div>

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  )
}
