import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useSWRConfig } from "swr"
import {
  SparklesIcon,
  ChevronDownIcon,
  PlusIcon,
  TrashIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline"
import { Dropzone, type DropzoneFile } from "@/components/create/Dropzone"
import { GeneratingOverlay } from "@/components/common/GeneratingOverlay"
import { Button } from "@/components/common/Button"
import { memoriesApi } from "@/services/api"
import { cn } from "@/lib/cn"

interface Perspective {
  id: string
  relation: string
  name: string
  description: string
}

export function CreateMemoryPage() {
  const navigate = useNavigate()
  const { mutate } = useSWRConfig()

  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const [story, setStory] = useState("")
  const [files, setFiles] = useState<DropzoneFile[]>([])
  const [empathyOpen, setEmpathyOpen] = useState(false)
  const [perspectives, setPerspectives] = useState<Perspective[]>([])
  const [generating, setGenerating] = useState(false)

  const canSubmit = title.trim() && date && story.trim()

  const addPerspective = () =>
    setPerspectives((p) => [
      ...p,
      { id: `${Date.now()}`, relation: "", name: "", description: "" },
    ])

  const updatePerspective = (id: string, key: keyof Perspective, value: string) =>
    setPerspectives((p) => p.map((item) => (item.id === id ? { ...item, [key]: value } : item)))

  const removePerspective = (id: string) =>
    setPerspectives((p) => p.filter((item) => item.id !== id))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canSubmit) return
    setGenerating(true)
    const created = await memoriesApi.create({
      title,
      date,
      description: story,
      media: files.map(({ name, url, type }) => ({ name, url, type })),
      perspectives: empathyOpen
        ? perspectives.filter((p) => p.description.trim())
        : [],
    })
    const generated = await memoriesApi.generate(created.id)
    await mutate("memories")
    setGenerating(false)
    navigate(`/memory/${generated.id}`)
  }

  return (
    <>
      <GeneratingOverlay open={generating} />
      <div className="mx-auto max-w-2xl animate-fade-in">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-semibold text-alabaster text-balance md:text-4xl">
            Create a New Memory
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-alabaster-muted text-pretty">
            Share a moment you cherish. Add a few photos and tell us the story, and we will turn it
            into a film you can watch.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-7">
          {/* Title */}
          <Field label="Event Title">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Family Picnic"
              className={inputClass}
              required
            />
          </Field>

          {/* Date */}
          <Field label="Event Date">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={cn(inputClass, "[color-scheme:dark]")}
              required
            />
          </Field>

          {/* Uploads */}
          <Field label="Photos & Clips" hint="These help our AI picture your moment.">
            <Dropzone files={files} onChange={setFiles} />
          </Field>

          {/* Story prompt */}
          <Field label="Tell Us Your Story">
            <textarea
              value={story}
              onChange={(e) => setStory(e.target.value)}
              rows={5}
              placeholder="Tell us your story... Describe this memory in detail, and our AI will bring it to life."
              className={cn(inputClass, "resize-none leading-relaxed")}
              required
            />
          </Field>

          {/* Empathy Bridge */}
          <div className="overflow-hidden rounded-2xl border border-teal/40 bg-teal/10">
            <button
              type="button"
              onClick={() => setEmpathyOpen((o) => !o)}
              className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-teal/40 text-gold">
                  <UserPlusIcon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-medium text-alabaster">Empathy Bridge</span>
                  <span className="block text-xs text-alabaster-muted">
                    Optional — add how others remember this moment
                  </span>
                </span>
              </span>
              <ChevronDownIcon
                className={cn(
                  "h-5 w-5 text-alabaster-muted transition-transform",
                  empathyOpen && "rotate-180",
                )}
              />
            </button>

            {empathyOpen && (
              <div className="space-y-4 border-t border-teal/30 p-4">
                {perspectives.length === 0 && (
                  <p className="text-sm text-alabaster-muted">
                    Add a family member&apos;s perspective so the memory can be told through their
                    eyes too.
                  </p>
                )}
                {perspectives.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl bg-midnight/40 p-3 ring-1 ring-teal/30"
                  >
                    <div className="flex gap-3">
                      <input
                        value={p.name}
                        onChange={(e) => updatePerspective(p.id, "name", e.target.value)}
                        placeholder="Name"
                        className={cn(inputClass, "h-10 text-sm")}
                      />
                      <input
                        value={p.relation}
                        onChange={(e) => updatePerspective(p.id, "relation", e.target.value)}
                        placeholder="Relation (Mom)"
                        className={cn(inputClass, "h-10 text-sm")}
                      />
                      <button
                        type="button"
                        onClick={() => removePerspective(p.id)}
                        aria-label="Remove perspective"
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-alabaster-dim hover:bg-red-500/15 hover:text-red-300"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    <textarea
                      value={p.description}
                      onChange={(e) => updatePerspective(p.id, "description", e.target.value)}
                      rows={2}
                      placeholder="What do they remember about this moment?"
                      className={cn(inputClass, "mt-3 resize-none text-sm")}
                    />
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addPerspective}
                  className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:text-gold-light"
                >
                  <PlusIcon className="h-4 w-4" />
                  Add a perspective
                </button>
              </div>
            )}
          </div>

          {/* CTA */}
          <Button type="submit" size="lg" disabled={!canSubmit} className="w-full">
            <SparklesIcon className="h-5 w-5" />
            Watch Memory
          </Button>
          <p className="-mt-3 text-center text-xs text-alabaster-dim">
            Your memory will be saved as a draft and a film will be created for you.
          </p>
        </form>
      </div>
    </>
  )
}

const inputClass =
  "w-full rounded-xl border border-teal/40 bg-midnight/50 px-4 py-3 text-alabaster placeholder:text-alabaster-dim focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/30"

function Field({
  label,
  hint,
  children,
}: {
  label: string
  hint?: string
  children: React.ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-medium text-alabaster">{label}</span>
      {hint && <span className="mb-2 block text-xs text-alabaster-muted">{hint}</span>}
      {children}
    </label>
  )
}
