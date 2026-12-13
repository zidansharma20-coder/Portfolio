"use client"

import { useState, useEffect, useMemo } from "react"
import { ImageUpload } from "@/components/image-upload"
import { Pencil, Trash2, Plus, Search, Loader2 } from "lucide-react"

type BrandItem = {
  id: string
  name: string
  logoUrl: string
  order: number
}

const PAGE_SIZE = 16

function getThumbUrl(url: string, width = 240): string {
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width},c_limit/`)
  }
  return url
}

const emptyForm: Partial<BrandItem> = {
  name: "",
  logoUrl: "",
  order: 0,
}

export default function BrandsAdminPage() {
  const [brands, setBrands] = useState<BrandItem[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [formData, setFormData] = useState<Partial<BrandItem>>(emptyForm)

  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/brands", { signal: controller.signal })
        const data = await res.json()
        if (data.brands) setBrands(data.brands)
      } catch (err: any) {
        if (err.name !== "AbortError") console.error("Failed to fetch brands:", err)
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [])

  const filteredBrands = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return brands
    return brands.filter((b) => b.name.toLowerCase().includes(q))
  }, [brands, search])

  const visibleBrands = useMemo(
    () => filteredBrands.slice(0, visibleCount),
    [filteredBrands, visibleCount],
  )

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this brand logo?")) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/brands?id=${id}`, { method: "DELETE" })
      if (res.ok) {
        setBrands((prev) => prev.filter((b) => b.id !== id))
      } else {
        alert("Failed to delete brand.")
      }
    } catch (err) {
      console.error(err)
      alert("Network error while deleting brand.")
    } finally {
      setDeletingId(null)
    }
  }

  const handleEdit = (brand: BrandItem) => {
    setFormData(brand)
    setIsEditing(brand.id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (saving) return
    if (!formData.logoUrl?.trim()) {
      alert("Please upload or enter a brand logo image.")
      return
    }
    setSaving(true)

    try {
      const isUpdate = Boolean(isEditing && isEditing !== "new")
      const res = await fetch("/api/brands", {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isUpdate ? { id: isEditing, ...formData } : formData),
      })

      const data = await res.json()
      if (!res.ok) {
        alert("Failed to save brand: " + (data.error || "Unknown error"))
        return
      }

      if (data.brand) {
        setBrands((prev) => {
          const next = isUpdate
            ? prev.map((b) => (b.id === data.brand.id ? data.brand : b))
            : [...prev, data.brand]
          return next.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        })
      }

      setIsEditing(null)
      setFormData(emptyForm)
    } catch (err) {
      alert("Network error. Check console.")
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-neutral-400">
        <Loader2 className="size-4 animate-spin" />
        Loading brands...
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Brands</h1>
          <p className="text-sm text-neutral-400 mt-1">
            {brands.length} total brand{brands.length === 1 ? "" : "s"}
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => {
              setFormData(emptyForm)
              setIsEditing("new")
            }}
            className="flex items-center gap-2 bg-white text-black font-semibold px-4 py-2 rounded-md hover:bg-neutral-200 transition"
          >
            <Plus size={18} /> Add Brand
          </button>
        )}
      </div>

      {!isEditing && brands.length > 0 && (
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search brands by name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setVisibleCount(PAGE_SIZE)
            }}
            className="w-full bg-neutral-900 border border-neutral-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-neutral-600"
          />
        </div>
      )}

      {isEditing ? (
        <form
          onSubmit={handleSubmit}
          className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-6 mb-8"
        >
          <h2 className="text-xl font-semibold mb-4 border-b border-neutral-800 pb-2">
            {isEditing === "new" ? "New Brand Logo" : "Edit Brand Logo"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Brand Name</label>
              <input
                required
                type="text"
                placeholder="e.g. Nike"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.name || ""}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                Order (Sort index)
              </label>
              <input
                type="number"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.order ?? 0}
                onChange={(e) =>
                  setFormData({ ...formData, order: parseInt(e.target.value, 10) || 0 })
                }
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-neutral-400">Brand Logo Image</label>
            <ImageUpload
              value={formData.logoUrl || ""}
              onChange={(url) => setFormData({ ...formData, logoUrl: url })}
            />
            <div>
              <label className="block text-xs text-neutral-500 mb-1">
                Or paste logo image URL directly
              </label>
              <input
                type="text"
                placeholder="https://... or /images/..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white text-sm focus:outline-none focus:border-neutral-500"
                value={formData.logoUrl || ""}
                onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-neutral-800">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-white text-black font-semibold rounded-md px-6 py-2 hover:bg-neutral-200 transition disabled:opacity-50"
            >
              {saving && <Loader2 className="size-4 animate-spin" />}
              {saving ? "Saving..." : "Save Brand"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => setIsEditing(null)}
              className="bg-neutral-800 text-white font-semibold rounded-md px-6 py-2 hover:bg-neutral-700 transition disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredBrands.length === 0 && !isEditing && (
          <div className="col-span-full text-center py-10 text-neutral-500 bg-neutral-900 border border-neutral-800 rounded-xl">
            {search ? "No matching brands found." : "No brand logos found. Add one to get started!"}
          </div>
        )}

        {visibleBrands.map((brand) => (
          <div
            key={brand.id}
            className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 bg-neutral-950 border border-neutral-800 rounded-md overflow-hidden flex items-center justify-center p-2 shrink-0">
                <img
                  src={getThumbUrl(brand.logoUrl, 240)}
                  alt={brand.name}
                  loading="lazy"
                  decoding="async"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">{brand.name}</h3>
                <p className="text-xs text-neutral-500">Order: {brand.order}</p>
              </div>
            </div>

            <div className="flex gap-1 shrink-0">
              <button
                onClick={() => handleEdit(brand)}
                className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md transition"
                title="Edit"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={() => handleDelete(brand.id)}
                disabled={deletingId === brand.id}
                className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/30 rounded-md transition disabled:opacity-50"
                title="Delete"
              >
                {deletingId === brand.id ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Trash2 size={18} />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredBrands.length && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-md border border-neutral-700 bg-neutral-900 px-5 py-2 text-sm font-medium text-white hover:bg-neutral-800 transition"
          >
            Load More ({filteredBrands.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  )
}
