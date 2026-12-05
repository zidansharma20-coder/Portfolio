"use client"

import { useState, useEffect } from "react"
import { Pencil, Trash2, Plus } from "lucide-react"

type ExperienceItem = {
  id: string
  period: string
  role: string
  company: string
  description: string
  order: number
}

const emptyForm: Partial<ExperienceItem> = {
  period: "",
  role: "",
  company: "",
  description: "",
  order: 0,
}

export default function ExperienceAdminPage() {
  const [items, setItems] = useState<ExperienceItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<ExperienceItem>>(emptyForm)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    setLoading(true)
    const res = await fetch("/api/experience")
    const data = await res.json()
    if (data.experiences) setItems(data.experiences)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience entry?")) return
    await fetch(`/api/experience?id=${id}`, { method: "DELETE" })
    fetchItems()
  }

  const handleEdit = (item: ExperienceItem) => {
    setFormData(item)
    setIsEditing(item.id)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const res =
        isEditing && isEditing !== "new"
          ? await fetch("/api/experience", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: isEditing, ...formData }),
            })
          : await fetch("/api/experience", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(formData),
            })

      const data = await res.json()
      if (!res.ok) {
        alert("Failed to save experience: " + (data.error || "Unknown error"))
        return
      }

      setIsEditing(null)
      setFormData(emptyForm)
      fetchItems()
    } catch (err) {
      alert("Network error. Check console.")
      console.error(err)
    }
  }

  if (loading) return <div>Loading experience...</div>

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Experience</h1>
        {!isEditing && (
          <button
            onClick={() => {
              setFormData(emptyForm)
              setIsEditing("new")
            }}
            className="flex items-center gap-2 bg-white text-black font-semibold px-4 py-2 rounded-md hover:bg-neutral-200 transition"
          >
            <Plus size={18} /> Add Experience
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 border-b border-neutral-800 pb-2">
            {isEditing === "new" ? "New Experience" : "Edit Experience"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Period</label>
              <input
                required
                type="text"
                placeholder="e.g. 10.2023 — PRESENT"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.period || ""}
                onChange={e => setFormData({ ...formData, period: e.target.value })}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Role / Title</label>
              <input
                required
                type="text"
                placeholder="e.g. Creative Lead"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.role || ""}
                onChange={e => setFormData({ ...formData, role: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Company</label>
              <input
                required
                type="text"
                placeholder="e.g. WMarketing"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.company || ""}
                onChange={e => setFormData({ ...formData, company: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Description</label>
            <textarea
              required
              rows={3}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.description || ""}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-neutral-800">
            <button type="submit" className="bg-white text-black font-semibold rounded-md px-6 py-2 hover:bg-neutral-200 transition">
              Save Experience
            </button>
            <button type="button" onClick={() => setIsEditing(null)} className="bg-neutral-800 text-white font-semibold rounded-md px-6 py-2 hover:bg-neutral-700 transition">
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="grid grid-cols-1 gap-4">
        {items.length === 0 && !isEditing && (
          <div className="text-center py-10 text-neutral-500 bg-neutral-900 border border-neutral-800 rounded-xl">
            No experience entries found. Add one to get started!
          </div>
        )}

        {items.map(item => (
          <div key={item.id} className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl flex gap-6 items-start justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-wider text-neutral-400">
                <span>{item.period}</span>
                <span>•</span>
                <span className="text-neutral-200 font-medium">{item.company}</span>
              </div>
              <h3 className="text-lg font-semibold mt-1">{item.role}</h3>
              <p className="text-neutral-400 text-sm line-clamp-2 mt-1">{item.description}</p>
            </div>

            <div className="flex flex-col gap-2">
              <button onClick={() => handleEdit(item)} className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md transition" title="Edit">
                <Pencil size={18} />
              </button>
              <button onClick={() => handleDelete(item.id)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/30 rounded-md transition" title="Delete">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
