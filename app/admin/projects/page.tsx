"use client"

import { useState, useEffect, useMemo } from "react"
import { ImageUpload } from "@/components/image-upload"
import { Pencil, Trash2, Plus, Search, Loader2 } from "lucide-react"

type Project = {
  id: string
  title: string
  description: string
  imageUrl: string | null
  link: string | null
  repoUrl: string | null
  tags: string[]
  year: string | null
  order: number
}

const PAGE_SIZE = 12

function getThumbUrl(url: string | null, width = 320): string | null {
  if (!url) return null
  if (url.includes("res.cloudinary.com") && url.includes("/upload/")) {
    return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width},c_limit/`)
  }
  return url
}

const emptyForm: Partial<Project> = {
  title: "",
  description: "",
  imageUrl: "",
  link: "",
  repoUrl: "",
  tags: [],
  year: new Date().getFullYear().toString(),
  order: 0,
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [isEditing, setIsEditing] = useState<string | null>(null)
  const [search, setSearch] = useState("")
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [formData, setFormData] = useState<Partial<Project>>(emptyForm)

  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      setLoading(true)
      try {
        const res = await fetch("/api/projects", { signal: controller.signal })
        const data = await res.json()
        if (data.projects) setProjects(data.projects)
      } catch (err: any) {
        if (err.name !== "AbortError") console.error("Failed to fetch projects:", err)
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [])

  const filteredProjects = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return projects
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q)) ||
        (p.year && p.year.includes(q)),
    )
  }, [projects, search])

  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount],
  )

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return
    setDeletingId(id)
    try {
      const res = await fetch(`/api/projects?id=${id}`, { method: "DELETE" })
      if (res.ok) {
        setProjects((prev) => prev.filter((p) => p.id !== id))
      } else {
        alert("Failed to delete project.")
      }
    } catch (err) {
      console.error(err)
      alert("Network error while deleting project.")
    } finally {
      setDeletingId(null)
    }
  }

  const handleEdit = (project: Project) => {
    setFormData(project)
    setIsEditing(project.id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (saving) return
    setSaving(true)

    try {
      const isUpdate = Boolean(isEditing && isEditing !== "new")
      const res = await fetch("/api/projects", {
        method: isUpdate ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(isUpdate ? { id: isEditing, ...formData } : formData),
      })

      const data = await res.json()
      if (!res.ok) {
        alert("Failed to save project: " + (data.error || "Unknown error"))
        return
      }

      if (data.project) {
        setProjects((prev) => {
          const next = isUpdate
            ? prev.map((p) => (p.id === data.project.id ? data.project : p))
            : [...prev, data.project]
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

  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tagsArray = e.target.value
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
    setFormData({ ...formData, tags: tagsArray })
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-neutral-400">
        <Loader2 className="size-4 animate-spin" />
        Loading projects...
      </div>
    )
  }

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-sm text-neutral-400 mt-1">
            {projects.length} total project{projects.length === 1 ? "" : "s"}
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
            <Plus size={18} /> Add Project
          </button>
        )}
      </div>

      {!isEditing && projects.length > 0 && (
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Search projects by title, tag, or year..."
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
            {isEditing === "new" ? "New Project" : "Edit Project"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Title</label>
              <input
                required
                type="text"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.title || ""}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">Description</label>
            <textarea
              required
              rows={3}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Behance Link</label>
              <input
                type="url"
                placeholder="https://www.behance.net/gallery/..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.link || ""}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">Year</label>
              <input
                type="text"
                placeholder="e.g. 2024"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.year || ""}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              placeholder="Branding, 3D, Art Direction..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.tags?.join(", ") || ""}
              onChange={handleTagsChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-2">Project Image</label>
            <ImageUpload
              value={formData.imageUrl || ""}
              onChange={(url) => setFormData({ ...formData, imageUrl: url })}
            />
          </div>

          <div className="flex gap-4 pt-4 border-t border-neutral-800">
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-white text-black font-semibold rounded-md px-6 py-2 hover:bg-neutral-200 transition disabled:opacity-50"
            >
              {saving && <Loader2 className="size-4 animate-spin" />}
              {saving ? "Saving..." : "Save Project"}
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

      <div className="grid grid-cols-1 gap-4">
        {filteredProjects.length === 0 && !isEditing && (
          <div className="text-center py-10 text-neutral-500 bg-neutral-900 border border-neutral-800 rounded-xl">
            {search ? "No matching projects found." : "No projects found. Add one to get started!"}
          </div>
        )}

        {visibleProjects.map((project) => {
          const thumb = getThumbUrl(project.imageUrl, 320)
          return (
            <div
              key={project.id}
              className="bg-neutral-900 border border-neutral-800 p-5 rounded-xl flex gap-6 items-center"
            >
              <div className="w-32 h-24 bg-neutral-950 rounded-md overflow-hidden flex-shrink-0">
                {thumb ? (
                  <img
                    src={thumb}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-neutral-600 text-xs">
                    No image
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold truncate">{project.title}</h3>
                <p className="text-neutral-400 text-sm line-clamp-2 mt-1">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {project.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs bg-neutral-800 text-neutral-300 px-2 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button
                  onClick={() => handleEdit(project)}
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md transition"
                  title="Edit"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => handleDelete(project.id)}
                  disabled={deletingId === project.id}
                  className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900/30 rounded-md transition disabled:opacity-50"
                  title="Delete"
                >
                  {deletingId === project.id ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Trash2 size={18} />
                  )}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {visibleCount < filteredProjects.length && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-md border border-neutral-700 bg-neutral-900 px-5 py-2 text-sm font-medium text-white hover:bg-neutral-800 transition"
          >
            Load More ({filteredProjects.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  )
}
