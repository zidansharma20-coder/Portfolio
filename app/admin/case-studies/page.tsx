"use client"

import { useState, useEffect } from "react"
import { ImageUpload } from "@/components/image-upload"
import {
  Pencil,
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown,
  ExternalLink,
  Eye,
  EyeOff,
} from "lucide-react"

type StatPair = {
  value: string
  label: string
}

type CaseStudyRecord = {
  id: string
  slug: string | null
  brand: string
  title: string
  year: string
  metric: string
  metricLabel: string
  imageUrl: string
  mark: string
  link: string | null
  order: number

  labelText: string | null
  subtitle: string | null
  aboutClientLabel: string | null
  clientName: string | null
  clientDescription: string | null

  clientLogoUrl: string | null
  clientLabel: string | null
  industryLabel: string | null
  industry: string | null
  yearLabel: string | null
  servicesLabel: string | null
  services: string[]

  heroBannerUrl: string | null
  galleryImageLeftUrl: string | null
  galleryImageRightUrl: string | null

  testimonialQuote: string | null
  testimonialAuthor: string | null
  testimonialRole: string | null

  challengesHeading: string | null
  challengesParagraphs: string[]

  detailStats: StatPair[]

  solutionHeading: string | null
  solutionParagraphs: string[]

  resultsHeading: string | null
  resultsIntro: string | null
  resultsBullets: string[]

  showHeader: boolean | null
  showInfoBar: boolean | null
  showHeroImage: boolean | null
  showGallery: boolean | null
  showTestimonial: boolean | null
  showChallenges: boolean | null
  showStats: boolean | null
  showSolution: boolean | null
  showResults: boolean | null
}

const emptyForm: Partial<CaseStudyRecord> = {
  slug: "",
  brand: "",
  title: "",
  year: "/2025",
  metric: "",
  metricLabel: "",
  imageUrl: "",
  mark: "monet",
  link: "",
  order: 0,

  labelText: "Case Study",
  subtitle: "",
  aboutClientLabel: "About the Client",
  clientName: "",
  clientDescription: "",

  clientLogoUrl: "",
  clientLabel: "Client",
  industryLabel: "Industry",
  industry: "",
  yearLabel: "Year",
  servicesLabel: "Services",
  services: [],

  heroBannerUrl: "",
  galleryImageLeftUrl: "",
  galleryImageRightUrl: "",

  testimonialQuote: "",
  testimonialAuthor: "",
  testimonialRole: "",

  challengesHeading: "The Challenges",
  challengesParagraphs: [],

  detailStats: [],

  solutionHeading: "Solution Approach",
  solutionParagraphs: [],

  resultsHeading: "Results & Outlook",
  resultsIntro: "",
  resultsBullets: [],

  showHeader: true,
  showInfoBar: true,
  showHeroImage: true,
  showGallery: true,
  showTestimonial: true,
  showChallenges: true,
  showStats: true,
  showSolution: true,
  showResults: true,
}

const inputCls =
  "w-full rounded-md border border-neutral-800 bg-neutral-950 p-3 text-sm text-white placeholder:text-neutral-600 focus:border-neutral-500 focus:outline-none"
const labelCls = "mb-1 block text-xs font-medium uppercase tracking-wider text-neutral-400"

function SectionCard({
  title,
  visible,
  onToggle,
  children,
}: {
  title: string
  visible?: boolean
  onToggle?: () => void
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4 rounded-xl border border-neutral-800 bg-neutral-900 p-6">
      <div className="flex items-center justify-between gap-4 border-b border-neutral-800 pb-3">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition ${
              visible
                ? "border-neutral-700 bg-neutral-800 text-white hover:bg-neutral-700"
                : "border-neutral-800 bg-neutral-950 text-neutral-500 hover:text-neutral-300"
            }`}
          >
            {visible ? <Eye size={14} /> : <EyeOff size={14} />}
            {visible ? "Visible" : "Hidden"}
          </button>
        )}
      </div>
      <div className={visible === false ? "opacity-50" : ""}>{children}</div>
    </div>
  )
}

function StringListEditor({
  items,
  onChange,
  placeholder,
  addLabel,
  multiline = false,
}: {
  items: string[]
  onChange: (next: string[]) => void
  placeholder: string
  addLabel: string
  multiline?: boolean
}) {
  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[idx], next[target]] = [next[target], next[idx]]
    onChange(next)
  }

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-start gap-2">
          {multiline ? (
            <textarea
              rows={3}
              className={inputCls}
              placeholder={placeholder}
              value={item}
              onChange={(e) => {
                const next = [...items]
                next[idx] = e.target.value
                onChange(next)
              }}
            />
          ) : (
            <input
              type="text"
              className={inputCls}
              placeholder={placeholder}
              value={item}
              onChange={(e) => {
                const next = [...items]
                next[idx] = e.target.value
                onChange(next)
              }}
            />
          )}

          <div className="flex shrink-0 flex-col gap-1">
            <button
              type="button"
              onClick={() => move(idx, -1)}
              disabled={idx === 0}
              className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-neutral-400 transition hover:text-white disabled:opacity-30"
              title="Move up"
            >
              <ArrowUp size={14} />
            </button>
            <button
              type="button"
              onClick={() => move(idx, 1)}
              disabled={idx === items.length - 1}
              className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-neutral-400 transition hover:text-white disabled:opacity-30"
              title="Move down"
            >
              <ArrowDown size={14} />
            </button>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="rounded border border-red-900/40 bg-red-950/30 p-1.5 text-red-400 transition hover:bg-red-900/40"
              title="Remove"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...items, ""])}
        className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-neutral-700 px-3 py-2 text-xs font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
      >
        <Plus size={14} />
        {addLabel}
      </button>
    </div>
  )
}

function StatsListEditor({
  items,
  onChange,
}: {
  items: StatPair[]
  onChange: (next: StatPair[]) => void
}) {
  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir
    if (target < 0 || target >= items.length) return
    const next = [...items]
    ;[next[idx], next[target]] = [next[target], next[idx]]
    onChange(next)
  }

  return (
    <div className="space-y-3">
      {items.map((stat, idx) => (
        <div key={idx} className="flex items-start gap-2">
          <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
            <input
              type="text"
              className={inputCls}
              placeholder="e.g. 45%"
              value={stat.value}
              onChange={(e) => {
                const next = [...items]
                next[idx] = { ...stat, value: e.target.value }
                onChange(next)
              }}
            />
            <input
              type="text"
              className={`${inputCls} sm:col-span-2`}
              placeholder="e.g. Revenue lift in 4 months"
              value={stat.label}
              onChange={(e) => {
                const next = [...items]
                next[idx] = { ...stat, label: e.target.value }
                onChange(next)
              }}
            />
          </div>

          <div className="flex shrink-0 gap-1">
            <button
              type="button"
              onClick={() => move(idx, -1)}
              disabled={idx === 0}
              className="rounded border border-neutral-800 bg-neutral-950 p-2 text-neutral-400 transition hover:text-white disabled:opacity-30"
              title="Move up"
            >
              <ArrowUp size={14} />
            </button>
            <button
              type="button"
              onClick={() => move(idx, 1)}
              disabled={idx === items.length - 1}
              className="rounded border border-neutral-800 bg-neutral-950 p-2 text-neutral-400 transition hover:text-white disabled:opacity-30"
              title="Move down"
            >
              <ArrowDown size={14} />
            </button>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="rounded border border-red-900/40 bg-red-950/30 p-2 text-red-400 transition hover:bg-red-900/40"
              title="Remove"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...items, { value: "", label: "" }])}
        className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-neutral-700 px-3 py-2 text-xs font-medium text-neutral-300 transition hover:border-neutral-500 hover:text-white"
      >
        <Plus size={14} />
        Add Stat
      </button>
    </div>
  )
}

export default function CaseStudiesAdminPage() {
  const [items, setItems] = useState<CaseStudyRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState("")
  const [isEditing, setIsEditing] = useState<string | null>(null)
  const [formData, setFormData] = useState<Partial<CaseStudyRecord>>(emptyForm)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    setLoading(true)
    const res = await fetch("/api/case-studies")
    const data = await res.json()
    if (data.caseStudies) setItems(data.caseStudies)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this case study?")) return
    await fetch(`/api/case-studies?id=${id}`, { method: "DELETE" })
    fetchItems()
  }

  const handleEdit = (item: CaseStudyRecord) => {
    setFormData({
      ...emptyForm,
      ...item,
      services: item.services || [],
      challengesParagraphs: item.challengesParagraphs || [],
      detailStats: item.detailStats || [],
      solutionParagraphs: item.solutionParagraphs || [],
      resultsBullets: item.resultsBullets || [],
      showHeader: item.showHeader ?? true,
      showInfoBar: item.showInfoBar ?? true,
      showHeroImage: item.showHeroImage ?? true,
      showGallery: item.showGallery ?? true,
      showTestimonial: item.showTestimonial ?? true,
      showChallenges: item.showChallenges ?? true,
      showStats: item.showStats ?? true,
      showSolution: item.showSolution ?? true,
      showResults: item.showResults ?? true,
    })
    setStatusMessage("")
    setIsEditing(item.id)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.imageUrl?.trim()) {
      alert("Please upload or enter a card background image URL.")
      return
    }

    setSaving(true)
    setStatusMessage("")

    try {
      const res =
        isEditing && isEditing !== "new"
          ? await fetch("/api/case-studies", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: isEditing, ...formData }),
            })
          : await fetch("/api/case-studies", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(formData),
            })

      const data = await res.json()
      if (!res.ok) {
        alert("Failed to save case study: " + (data.error || "Unknown error"))
        return
      }

      if (data.caseStudy) {
        setFormData({ ...emptyForm, ...data.caseStudy })
        setIsEditing(data.caseStudy.id)
      }
      setStatusMessage("Case study saved successfully!")
      fetchItems()
    } catch (err) {
      alert("Network error. Check console.")
      console.error(err)
    } finally {
      setSaving(false)
    }
  }

  const previewSlug =
    formData.slug?.trim() || (isEditing && isEditing !== "new" ? isEditing : "")

  if (loading) return <div>Loading case studies...</div>

  return (
    <div className="max-w-4xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Case Studies</h1>
          <p className="mt-1 text-sm text-neutral-400">
            Manage homepage cards and full 9-section case study detail pages.
          </p>
        </div>

        {!isEditing && (
          <button
            onClick={() => {
              setFormData(emptyForm)
              setStatusMessage("")
              setIsEditing("new")
            }}
            className="flex shrink-0 items-center gap-2 rounded-md bg-white px-4 py-2 font-semibold text-black transition hover:bg-neutral-200"
          >
            <Plus size={18} /> Add Case Study
          </button>
        )}
      </div>

      {isEditing ? (
        <form onSubmit={handleSubmit} className="mb-10 space-y-6">
          {/* Sticky Action Bar */}
          <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-800 bg-neutral-900/95 p-4 backdrop-blur">
            <div>
              <h2 className="text-lg font-semibold">
                {isEditing === "new" ? "New Case Study" : `Editing: ${formData.title || "Case Study"}`}
              </h2>
              {statusMessage && (
                <p className="text-xs text-green-400">{statusMessage}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {previewSlug && (
                <a
                  href={`/case-studies/${previewSlug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-700 bg-neutral-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-800"
                >
                  <ExternalLink size={15} />
                  Preview
                </a>
              )}
              <button
                type="submit"
                disabled={saving}
                className="rounded-md bg-white px-5 py-2 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save Case Study"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(null)
                  setStatusMessage("")
                }}
                className="rounded-md bg-neutral-800 px-4 py-2 text-sm font-medium text-white transition hover:bg-neutral-700"
              >
                Back to List
              </button>
            </div>
          </div>

          {/* Card & Routing Info */}
          <SectionCard title="Homepage Card & URL Slug">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Brand Name</label>
                <input
                  required
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Monet"
                  value={formData.brand || ""}
                  onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Project Title</label>
                <input
                  required
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Monet Glow"
                  value={formData.title || ""}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label className={labelCls}>URL Slug (auto if blank)</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. monet-glow"
                  value={formData.slug || ""}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Year</label>
                <input
                  required
                  type="text"
                  className={inputCls}
                  placeholder="e.g. /2025"
                  value={formData.year || ""}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Order</label>
                <input
                  type="number"
                  className={inputCls}
                  value={formData.order ?? 0}
                  onChange={(e) =>
                    setFormData({ ...formData, order: parseInt(e.target.value, 10) || 0 })
                  }
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div>
                <label className={labelCls}>Card Metric</label>
                <input
                  required
                  type="text"
                  className={inputCls}
                  placeholder="e.g. 45%"
                  value={formData.metric || ""}
                  onChange={(e) => setFormData({ ...formData, metric: e.target.value })}
                />
              </div>
              <div className="md:col-span-2">
                <label className={labelCls}>Card Metric Label</label>
                <input
                  required
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Revenue lift in 4 months"
                  value={formData.metricLabel || ""}
                  onChange={(e) => setFormData({ ...formData, metricLabel: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Brand Mark Style</label>
                <select
                  className={inputCls}
                  value={formData.mark || "monet"}
                  onChange={(e) => setFormData({ ...formData, mark: e.target.value })}
                >
                  <option value="monet">Floral Mark</option>
                  <option value="orbital">Triple Arc Mark</option>
                </select>
              </div>
              <div>
                <label className={labelCls}>External Link (optional)</label>
                <input
                  type="url"
                  className={inputCls}
                  placeholder="https://..."
                  value={formData.link || ""}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className={labelCls}>Homepage Card Background Image</label>
              <ImageUpload
                value={formData.imageUrl || ""}
                onChange={(url) => setFormData({ ...formData, imageUrl: url })}
              />
              <input
                type="text"
                className={inputCls}
                placeholder="Or paste image URL directly (/images/... or https://...)"
                value={formData.imageUrl || ""}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              />
            </div>
          </SectionCard>

          {/* Section 1: Header & About the Client */}
          <SectionCard
            title="1. Header & About the Client"
            visible={formData.showHeader ?? true}
            onToggle={() => setFormData({ ...formData, showHeader: !(formData.showHeader ?? true) })}
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Top Label</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Case Study"
                  value={formData.labelText || ""}
                  onChange={(e) => setFormData({ ...formData, labelText: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>About Client Label</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="About the Client"
                  value={formData.aboutClientLabel || ""}
                  onChange={(e) => setFormData({ ...formData, aboutClientLabel: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-4">
              <label className={labelCls}>Short Subtitle</label>
              <textarea
                rows={2}
                className={inputCls}
                placeholder="Short summary under the large title"
                value={formData.subtitle || ""}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Client Name</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Monet Glow"
                  value={formData.clientName || ""}
                  onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Client Description</label>
                <textarea
                  rows={3}
                  className={inputCls}
                  placeholder="Brief description of the client"
                  value={formData.clientDescription || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, clientDescription: e.target.value })
                  }
                />
              </div>
            </div>
          </SectionCard>

          {/* Section 2: Info Bar */}
          <SectionCard
            title="2. Info Bar (Logo, Industry, Year, Services)"
            visible={formData.showInfoBar ?? true}
            onToggle={() =>
              setFormData({ ...formData, showInfoBar: !(formData.showInfoBar ?? true) })
            }
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Client Label</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Client"
                  value={formData.clientLabel || ""}
                  onChange={(e) => setFormData({ ...formData, clientLabel: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Industry Label</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Industry"
                  value={formData.industryLabel || ""}
                  onChange={(e) => setFormData({ ...formData, industryLabel: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Industry Value</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Skincare / Beauty"
                  value={formData.industry || ""}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                />
              </div>
              <div>
                <label className={labelCls}>Year Label</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Year"
                  value={formData.yearLabel || ""}
                  onChange={(e) => setFormData({ ...formData, yearLabel: e.target.value })}
                />
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <label className={labelCls}>Client Logo (optional)</label>
              <ImageUpload
                compact
                label="Upload Logo"
                value={formData.clientLogoUrl || ""}
                onChange={(url) => setFormData({ ...formData, clientLogoUrl: url })}
              />
              <input
                type="text"
                className={inputCls}
                placeholder="Or paste logo URL directly"
                value={formData.clientLogoUrl || ""}
                onChange={(e) => setFormData({ ...formData, clientLogoUrl: e.target.value })}
              />
            </div>

            <div className="mt-4 space-y-2">
              <label className={labelCls}>Services Label</label>
              <input
                type="text"
                className={inputCls}
                placeholder="Services"
                value={formData.servicesLabel || ""}
                onChange={(e) => setFormData({ ...formData, servicesLabel: e.target.value })}
              />
            </div>

            <div className="mt-4 space-y-2">
              <label className={labelCls}>Services Tags (reorderable)</label>
              <StringListEditor
                items={formData.services || []}
                onChange={(next) => setFormData({ ...formData, services: next })}
                placeholder="e.g. Creative Strategy"
                addLabel="Add Service Tag"
              />
            </div>
          </SectionCard>

          {/* Section 3: Full-Width Hero Image */}
          <SectionCard
            title="3. Full-Width Hero Image"
            visible={formData.showHeroImage ?? true}
            onToggle={() =>
              setFormData({ ...formData, showHeroImage: !(formData.showHeroImage ?? true) })
            }
          >
            <p className="text-xs text-neutral-400">
              Leave blank to reuse the homepage card background image.
            </p>
            <ImageUpload
              value={formData.heroBannerUrl || ""}
              onChange={(url) => setFormData({ ...formData, heroBannerUrl: url })}
            />
            <input
              type="text"
              className={inputCls}
              placeholder="Or paste image URL directly"
              value={formData.heroBannerUrl || ""}
              onChange={(e) => setFormData({ ...formData, heroBannerUrl: e.target.value })}
            />
          </SectionCard>

          {/* Section 4: Two Side-by-Side Images */}
          <SectionCard
            title="4. Side-by-Side Gallery Images"
            visible={formData.showGallery ?? true}
            onToggle={() =>
              setFormData({ ...formData, showGallery: !(formData.showGallery ?? true) })
            }
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className={labelCls}>Left Image</label>
                <ImageUpload
                  value={formData.galleryImageLeftUrl || ""}
                  onChange={(url) => setFormData({ ...formData, galleryImageLeftUrl: url })}
                />
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Or paste left image URL"
                  value={formData.galleryImageLeftUrl || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, galleryImageLeftUrl: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <label className={labelCls}>Right Image</label>
                <ImageUpload
                  value={formData.galleryImageRightUrl || ""}
                  onChange={(url) => setFormData({ ...formData, galleryImageRightUrl: url })}
                />
                <input
                  type="text"
                  className={inputCls}
                  placeholder="Or paste right image URL"
                  value={formData.galleryImageRightUrl || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, galleryImageRightUrl: e.target.value })
                  }
                />
              </div>
            </div>
          </SectionCard>

          {/* Section 5: Testimonial */}
          <SectionCard
            title="5. Highlighted Testimonial"
            visible={formData.showTestimonial ?? true}
            onToggle={() =>
              setFormData({
                ...formData,
                showTestimonial: !(formData.showTestimonial ?? true),
              })
            }
          >
            <div>
              <label className={labelCls}>Quote</label>
              <textarea
                rows={3}
                className={inputCls}
                placeholder="Client quote..."
                value={formData.testimonialQuote || ""}
                onChange={(e) =>
                  setFormData({ ...formData, testimonialQuote: e.target.value })
                }
              />
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Author Name</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Jane Doe"
                  value={formData.testimonialAuthor || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, testimonialAuthor: e.target.value })
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Author Role</label>
                <input
                  type="text"
                  className={inputCls}
                  placeholder="e.g. Head of Marketing"
                  value={formData.testimonialRole || ""}
                  onChange={(e) =>
                    setFormData({ ...formData, testimonialRole: e.target.value })
                  }
                />
              </div>
            </div>
          </SectionCard>

          {/* Section 6: Challenges */}
          <SectionCard
            title="6. The Challenges"
            visible={formData.showChallenges ?? true}
            onToggle={() =>
              setFormData({ ...formData, showChallenges: !(formData.showChallenges ?? true) })
            }
          >
            <div>
              <label className={labelCls}>Heading</label>
              <input
                type="text"
                className={inputCls}
                placeholder="The Challenges"
                value={formData.challengesHeading || ""}
                onChange={(e) =>
                  setFormData({ ...formData, challengesHeading: e.target.value })
                }
              />
            </div>

            <div className="mt-4 space-y-2">
              <label className={labelCls}>Paragraphs (reorderable)</label>
              <StringListEditor
                multiline
                items={formData.challengesParagraphs || []}
                onChange={(next) =>
                  setFormData({ ...formData, challengesParagraphs: next })
                }
                placeholder="Describe a key challenge..."
                addLabel="Add Challenge Paragraph"
              />
            </div>
          </SectionCard>

          {/* Section 7: Three Stats */}
          <SectionCard
            title="7. Stats (Big Number + Label)"
            visible={formData.showStats ?? true}
            onToggle={() =>
              setFormData({ ...formData, showStats: !(formData.showStats ?? true) })
            }
          >
            <StatsListEditor
              items={formData.detailStats || []}
              onChange={(next) => setFormData({ ...formData, detailStats: next })}
            />
          </SectionCard>

          {/* Section 8: Solution Approach */}
          <SectionCard
            title="8. Solution Approach"
            visible={formData.showSolution ?? true}
            onToggle={() =>
              setFormData({ ...formData, showSolution: !(formData.showSolution ?? true) })
            }
          >
            <div>
              <label className={labelCls}>Heading</label>
              <input
                type="text"
                className={inputCls}
                placeholder="Solution Approach"
                value={formData.solutionHeading || ""}
                onChange={(e) =>
                  setFormData({ ...formData, solutionHeading: e.target.value })
                }
              />
            </div>

            <div className="mt-4 space-y-2">
              <label className={labelCls}>Paragraphs (reorderable)</label>
              <StringListEditor
                multiline
                items={formData.solutionParagraphs || []}
                onChange={(next) =>
                  setFormData({ ...formData, solutionParagraphs: next })
                }
                placeholder="Describe the solution approach..."
                addLabel="Add Solution Paragraph"
              />
            </div>
          </SectionCard>

          {/* Section 9: Results & Outlook */}
          <SectionCard
            title="9. Results & Outlook (Dark Block)"
            visible={formData.showResults ?? true}
            onToggle={() =>
              setFormData({ ...formData, showResults: !(formData.showResults ?? true) })
            }
          >
            <div>
              <label className={labelCls}>Heading</label>
              <input
                type="text"
                className={inputCls}
                placeholder="Results & Outlook"
                value={formData.resultsHeading || ""}
                onChange={(e) =>
                  setFormData({ ...formData, resultsHeading: e.target.value })
                }
              />
            </div>

            <div className="mt-4">
              <label className={labelCls}>Intro Text</label>
              <textarea
                rows={2}
                className={inputCls}
                placeholder="Summary sentence introducing the outcomes..."
                value={formData.resultsIntro || ""}
                onChange={(e) => setFormData({ ...formData, resultsIntro: e.target.value })}
              />
            </div>

            <div className="mt-4 space-y-2">
              <label className={labelCls}>Bullet Points (reorderable)</label>
              <StringListEditor
                items={formData.resultsBullets || []}
                onChange={(next) => setFormData({ ...formData, resultsBullets: next })}
                placeholder="e.g. 45% revenue lift within 4 months."
                addLabel="Add Bullet Point"
              />
            </div>
          </SectionCard>
        </form>
      ) : null}

      {!isEditing && (
        <div className="grid grid-cols-1 gap-4">
          {items.length === 0 && (
            <div className="rounded-xl border border-neutral-800 bg-neutral-900 py-10 text-center text-neutral-500">
              No custom case studies added yet. Add one to create and edit full case study pages.
            </div>
          )}

          {items.map((item) => {
            const viewSlug = item.slug || item.id
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-5 rounded-xl border border-neutral-800 bg-neutral-900 p-4"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <div className="h-20 w-32 shrink-0 overflow-hidden rounded-md border border-neutral-800 bg-neutral-950">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="truncate text-lg font-semibold text-white">
                        {item.title}
                      </h3>
                      <span className="text-xs text-neutral-400">{item.year}</span>
                    </div>
                    <p className="truncate text-sm text-neutral-400">
                      {item.brand} &middot;{" "}
                      <span className="font-medium text-white">{item.metric}</span>{" "}
                      {item.metricLabel}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-neutral-500">
                      /case-studies/{viewSlug}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <a
                    href={`/case-studies/${viewSlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md p-2 text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
                    title="Preview page"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <button
                    onClick={() => handleEdit(item)}
                    className="rounded-md p-2 text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
                    title="Edit"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="rounded-md p-2 text-red-400 transition hover:bg-red-900/30 hover:text-red-300"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
