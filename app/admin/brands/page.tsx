"use client"

import { useState, useEffect } from "react"
import { ImageUpload } from "@/components/image-upload"
import { Pencil, Trash2, Plus } from "lucide-react"

type BrandItem = {
  id: string
  name: string
  logoUrl: string
  order: number
}

const emptyForm: Partial<BrandItem> = {
  name: "",
  logoUrl: "",
  order: 0,
}

export default function BrandsAdminPage() {
  const [brands, setBrands] = useState<BrandItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<BrandItem>>(emptyForm)

  useEffect(() => {
    fetchBrands()
  }, [])

  const fetchBrands = async () => {
    setLoading(true)
    const res = await fetch("/api/brands")
    const data = await res.json()
    if (data.brands) setBrands(data.brands)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this brand logo?")) return
    await fetch(`/api/brands?id=${id}`, { method: "DELETE" })
    fetchBrands()
  }

  const handleEdit = (brand: BrandItem) => {
    setFormData(brand)
    setIsEditing(brand.id)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.logoUrl?.trim()) {
      alert("Please upload or enter a brand logo image.")
      return
    }

    try {
      const res =
        isEditing && isEditing !== "new"
          ? await fetch("/api/brands", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: isEditing, ...formData }),
            })
          : await fetch("/api/brands", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(formData),
            })

      const data = await res.json()
      if (!res.ok) {
        alert("Failed to save brand: " + (data.error || "Unknown error"))
        return
      }

      setIsEditing(null)
      setFormData(emptyForm)
      fetchBrands()
    } catch (err) {
      alert("Network error. Check console.")
      console.error(err)
    }
  }

  if (loading) return <div>Loading brands...</div>

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Brands</h1>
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

      {isEditing ? (
        <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-6 mb-8">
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
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Order (Sort index)</label>
              <input
                type="number"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.order ?? 0}
                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value, 10) || 0 })}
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
              <label className="block text-xs text-neutral-500 mb-1">Or paste logo image URL directly</label>
              <input
                type="text"
                placeholder="https://... or /images/..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white text-sm focus:outline-none focus:border-neutral-500"
                value={formData.logoUrl || ""}
                onChange={e => setFormData({ ...formData, logoUrl: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-4 pt-4 border-t border-neutral-800">
            <button type="submit" className="bg-white text-black font-semibold rounded-md px-6 py-2 hover:bg-neutral-200 transition">
              Save Brand
            </button>
            <button type="button" onClick={() => setIsEditing(null)} className="bg-neutral-800 text-white font-semibold rounded-md px-6 py-2 hover:bg-neutral-700 transition">
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {brands.length === 0 && !isEditing && (
          <div className="col-span-full text-center py-10 text-neutral-500 bg-neutral-900 border border-neutral-800 rounded-xl">
            No brand logos found. Add one to get started!
          </div>
        )}

        {brands.map(brand => (
          <div key={brand.id} className="bg-neutral-900 border border-neutral-800 p-4 rounded-xl flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-20 h-14 bg-neutral-950 border border-neutral-800 rounded-md overflow-hidden flex items-center justify-center p-2 shrink-0">
                <img src={brand.logoUrl} alt={brand.name} className="max-w-full max-h-full object-contain" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold truncate">{brand.name}</h3>
                <p className="text-xs text-neutral-500">Order: {brand.order}</p>
              </div>
            </div>

            <div className="flex gap-1 shrink-0">
              <button onClick={() => handleEdit(brand)} className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md transition" title="Edit">
                <Pencil size={18} />
              </button>
              <button onClick={() => handleDelete(brand.id)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/30 rounded-md transition" title="Delete">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

