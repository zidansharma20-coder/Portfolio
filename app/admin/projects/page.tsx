"use client"

import { useState, useEffect, useMemo } from "react"
import { ImageUpload } from "@/components/image-upload"
import {
  Pencil,
  Trash2,
  Plus,
  Search,
  Loader2,
  ArrowLeft,
  ArrowRight,
  X,
  ExternalLink,
} from "lucide-react"

type Project = {
  id: string
  title: string
  description: string
  overview: string | null
  client: string | null
  services: string | null
  ctaLabel: string | null
  imageUrl: string | null
  galleryImages: string[]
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
  overview: "",
  client: "",
  services: "",
  ctaLabel: "View website",
  imageUrl: "",
  galleryImages: [],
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
  const [newGalleryUrl, setNewGalleryUrl] = useState("")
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
        (p.client && p.client.toLowerCase().includes(q)) ||
        (p.services && p.services.toLowerCase().includes(q)) ||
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
    setFormData({
      ...emptyForm,
      ...project,
      galleryImages: Array.isArray(project.galleryImages) ? project.galleryImages : [],
    })
    setNewGalleryUrl("")
    setIsEditing(project.id)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleAddGalleryImage = (url: string) => {
    const trimmed = url.trim()
    if (!trimmed) return
    setFormData((prev) => ({
      ...prev,
      galleryImages: [...(prev.galleryImages || []), trimmed],
    }))
  }

  const handleRemoveGalleryImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: (prev.galleryImages || []).filter((_, i) => i !== index),
    }))
  }

  const handleMoveGalleryImage = (index: number, direction: -1 | 1) => {
    setFormData((prev) => {
      const list = [...(prev.galleryImages || [])]
      const target = index + direction
      if (target < 0 || target >= list.length) return prev
      const [item] = list.splice(index, 1)
      list.splice(target, 0, item)
      return { ...prev, galleryImages: list }
    })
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
      setNewGalleryUrl("")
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

  const gallery = formData.galleryImages || []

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
              setNewGalleryUrl("")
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
            placeholder="Search projects by title, client, service, tag, or year..."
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
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
            <h2 className="text-xl font-semibold">
              {isEditing === "new" ? "New Project" : "Edit Project"}
            </h2>
            {isEditing !== "new" && (
              <a
                href={`/work/${isEditing}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white transition"
              >
                Preview Page <ExternalLink size={14} />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                Project Title
              </label>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                Services / Category
              </label>
              <input
                type="text"
                placeholder="e.g. Brand Identity & Packaging"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.services || ""}
                onChange={(e) => setFormData({ ...formData, services: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                Client
              </label>
              <input
                type="text"
                placeholder="e.g. Matias Silva"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.client || ""}
                onChange={(e) => setFormData({ ...formData, client: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                Year
              </label>
              <input
                type="text"
                placeholder="e.g. 2025"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.year || ""}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">
              Short Description (Card caption)
            </label>
            <textarea
              required
              rows={2}
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">
              Case Study Overview{" "}
              <span className="text-xs text-neutral-500">
                (Shown at the top of the project page; press Enter for new line)
              </span>
            </label>
            <textarea
              rows={5}
              placeholder="Write the full project story, goals, and design direction..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.overview || ""}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                External Project / Behance Link
              </label>
              <input
                type="url"
                placeholder="https://www.behance.net/gallery/..."
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.link || ""}
                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-400 mb-1">
                CTA Button Label
              </label>
              <input
                type="text"
                placeholder="e.g. View website or View on Behance"
                className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
                value={formData.ctaLabel || ""}
                onChange={(e) => setFormData({ ...formData, ctaLabel: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-1">
              Tags (Comma separated)
            </label>
            <input
              type="text"
              placeholder="Branding, Packaging, Art Direction..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-md p-3 text-white focus:outline-none focus:border-neutral-500"
              value={formData.tags?.join(", ") || ""}
              onChange={handleTagsChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-400 mb-2">
              Cover Thumbnail Image (Shown on Home / Works grid)
            </label>
            <ImageUpload
              value={formData.imageUrl || ""}
              onChange={(url) => setFormData({ ...formData, imageUrl: url })}
            />
          </div>

          {/* 1080 x 1350 Gallery Images Manager */}
          <div className="pt-4 border-t border-neutral-800 space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-200">
                Project Gallery Images (1080 × 1350 px / 4:5 portrait)
              </label>
              <p className="text-xs text-neutral-500 mt-0.5">
                Displayed in the 3-column grid on this project’s dedicated page. Add as many images as you need.
              </p>
            </div>

            {/* Existing gallery previews */}
            {gallery.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {gallery.map((imgUrl, idx) => (
                  <div
                    key={`${imgUrl}-${idx}`}
                    className="group relative bg-neutral-950 border border-neutral-800 overflow-hidden"
                  >
                    <div className="aspect-[1080/1350] w-full overflow-hidden bg-neutral-900">
                      <img
                        src={getThumbUrl(imgUrl, 400) || imgUrl}
                        alt={`Gallery ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between px-2 py-1.5 bg-neutral-950 border-t border-neutral-800">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveGalleryImage(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 text-neutral-400 hover:text-white disabled:opacity-30"
                          title="Move left"
                        >
                          <ArrowLeft size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveGalleryImage(idx, 1)}
                          disabled={idx === gallery.length - 1}
                          className="p-1 text-neutral-400 hover:text-white disabled:opacity-30"
                          title="Move right"
                        >
                          <ArrowRight size={13} />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveGalleryImage(idx)}
                        className="p-1 text-red-400 hover:text-red-300"
                        title="Remove image"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Add new gallery image via Upload or URL */}
            <div className="space-y-3 rounded-lg border border-dashed border-neutral-700 bg-neutral-950/60 p-4">
              <ImageUpload
                value=""
                onChange={(url) => {
                  if (url) handleAddGalleryImage(url)
                }}
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  placeholder="Or paste 1080×1350 image URL and click Add..."
                  className="flex-1 bg-neutral-950 border border-neutral-800 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-neutral-500"
                  value={newGalleryUrl}
                  onChange={(e) => setNewGalleryUrl(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newGalleryUrl.trim()) return
                    handleAddGalleryImage(newGalleryUrl)
                    setNewGalleryUrl("")
                  }}
                  className="bg-neutral-800 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-neutral-700 transition shrink-0"
                >
                  Add Image URL
                </button>
              </div>
            </div>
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
          const galleryCount = project.galleryImages?.length || 0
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
                <p className="text-neutral-400 text-sm line-clamp-2 mt-1">
                  {project.overview || project.description}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  {project.client && (
                    <span className="text-xs bg-neutral-800 text-neutral-200 px-2 py-1 rounded-md">
                      Client: {project.client}
                    </span>
                  )}
                  <span className="text-xs bg-neutral-800/70 text-neutral-400 px-2 py-1 rounded-md">
                    {galleryCount} gallery image{galleryCount === 1 ? "" : "s"}
                  </span>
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
                <a
                  href={`/work/${project.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-md transition"
                  title="Open project page"
                >
                  <ExternalLink size={18} />
                </a>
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
