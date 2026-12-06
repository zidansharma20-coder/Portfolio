"use client"

import { useState, useEffect } from "react"
import { Pencil, Trash2, Plus } from "lucide-react"

type StatItem = {
  id: string
  target: number
  suffix: string
  label: string
  order: number
}

const emptyForm: Partial<StatItem> = {
  target: 0,
  suffix: "+",
  label: "",
  order: 0,
}

export default function StatsAdminPage() {
  const [stats, setStats] = useState<StatItem[]>([])
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<StatItem>>(emptyForm)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    setLoading(true)
    const res = await fetch("/api/stats")
    const data = await res.json()
    if (data.stats) setStats(data.stats)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this stat?")) return
    await fetch(`/api/stats?id=${id}`, { method: "DELETE" })
    fetchStats()
  }

  const handleEdit = (stat: StatItem) => {
    setFormData(stat)
    setIsEditing(stat.id)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const res =
        isEditing && isEditing !== "new"
          ? await fetch("/api/stats", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: isEditing, ...formData }),
            })
          : await fetch("/api/stats", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(formData),
            })

      const data = await res.json()
      if (!res.ok) {
        alert("Failed to save stat: " + (data.error || "Unknown error"))
        return
      }

      setIsEditing(null)
      setFormData(emptyForm)
      fetchStats()
    } catch (err) {
      alert("Network error. Check console.")
      console.error(err)
    }
  }

  if (loading) return <div>Loading stats...</div>

  return (
    <div className="max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stats</h1>
          <p className="text-sm text-neutral-400 mt-1">
            When no custom stats are saved, the default 4 stats are displayed on the homepage.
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
            <Plus size={18} /> Add Stat
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl space-y-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 border-b border-neutral-800 pb-2">
            {isEditing === "new" ? "New Stat" : "Edit Stat"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Number</label>
              <input
                required
                type="number"
                placeholder="e.g. 50"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.target ?? 0}
                onChange={e => setFormData({ ...formData, target: parseInt(e.target.value, 10) || 0 })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Suffix (e.g. + or %)</label>
              <input
                type="text"
                placeholder="+"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.suffix ?? "+"}
                onChange={e => setFormData({ ...formData, suffix: e.target.value })}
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

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Title / Label</label>
            <input
              required
              type="text"
              placeholder="e.g. Visual Projects"
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.label || ""}
              onChange={e => setFormData({ ...formData, label: e.target.value })}
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-neutral-800">
            <button type="submit" className="bg-white text-black font-semibold rounded-md px-6 py-2 hover:bg-neutral-200 transition">
              Save Stat
            </button>
            <button type="button" onClick={() => setIsEditing(null)} className="bg-neutral-800 text-white font-semibold rounded-md px-6 py-2 hover:bg-neutral-700 transition">
              Cancel
            </button>
          </div>
        </form>
      ) : null}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.length === 0 && !isEditing && (
          <div className="col-span-full text-center py-10 text-neutral-500 bg-neutral-900 border border-neutral-800 rounded-xl">
            No custom stats added yet. Add stats to override the defaults.
          </div>
        )}

        {stats.map(stat => (
          <div key={stat.id} className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl flex items-center justify-between gap-4">
            <div>
              <p className="text-3xl font-bold tracking-tight">
                {stat.target}
                {stat.suffix}
              </p>
              <p className="text-sm text-neutral-400 mt-1">{stat.label}</p>
            </div>

            <div className="flex gap-1 shrink-0">
              <button onClick={() => handleEdit(stat)} className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md transition" title="Edit">
                <Pencil size={18} />
              </button>
              <button onClick={() => handleDelete(stat.id)} className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/30 rounded-md transition" title="Delete">
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
