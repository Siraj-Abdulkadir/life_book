import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import useSWR, { useSWRConfig } from "swr"
import {
  ArrowLeftIcon,
  CalendarDaysIcon,
  SparklesIcon,
  CheckIcon,
} from "@heroicons/react/24/outline"
import { memoriesApi } from "@/services/api"
import type { FamilyPerspective } from "@/types"
import { StatusBadge } from "@/components/common/StatusBadge"
import { Button } from "@/components/common/Button"
import { Skeleton } from "@/components/common/Skeleton"
import { GeneratingOverlay } from "@/components/common/GeneratingOverlay"
import { AiSpark } from "@/components/common/AiSpark"
import { formatDate } from "@/lib/date"
import { cn } from "@/lib/cn"

export function MemoryDetailPage() {
  const { id = "" } = useParams()
  const { mutate } = useSWRConfig()
  const { data: memory, isLoading, mutate: mutateMemory } = useSWR(
    id ? ["memory", id] : null,
    () => memoriesApi.get(id),
  )

  const [activePerspective, setActivePerspective] = useState<string | "main">("main")
  const [reflection, setReflection] = useState("")
  const [savedReflection, setSavedReflection] = useState<string | null>(null)
  const [generating, setGenerating] = useState(false)

  if (isLoading) return <DetailSkeleton />

  if (!memory) {
    return (
      <div className="grid place-items-center py-24 text-center">
        <p className="font-serif text-2xl text-alabaster">Memory not found</p>
        <Link to="/" className="mt-4">
          <Button variant="secondary">Back to feed</Button>
        </Link>
      </div>
    )
  }

  const perspectives: FamilyPerspective[] = memory.perspectives
  const hasPerspectives = perspectives.length > 0
  const currentVideo =
    activePerspective === "main"
      ? memory.videoUrl
      : perspectives.find((p) => p.id === activePerspective)?.videoUrl

  const handleGenerate = async () => {
    setGenerating(true)
    await memoriesApi.generate(memory.id)
    await Promise.all([mutateMemory(), mutate("memories")])
    setGenerating(false)
  }

  const handleSaveReflection = async () => {
    if (!reflection.trim()) return
    await memoriesApi.saveReflection(memory.id, reflection)
    setSavedReflection(reflection)
    setReflection("")
    mutateMemory()
  }

  return (
    <>
      <GeneratingOverlay open={generating} />
      <div className="animate-fade-in">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-alabaster-muted transition hover:text-alabaster"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back to your memories
        </Link>

        {/* Player */}
        <div className="mt-5 overflow-hidden rounded-3xl bg-black ring-1 ring-teal/40 shadow-2xl shadow-black/50">
          {currentVideo ? (
            <video
              key={currentVideo}
              src={currentVideo}
              poster={memory.thumbnailUrl}
              controls
              className="aspect-video w-full bg-black"
            />
          ) : (
            <div className="relative grid aspect-video w-full place-items-center bg-midnight-800">
              <img
                src={memory.thumbnailUrl || "/placeholder.svg"}
                alt={memory.title}
                className="absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="relative flex flex-col items-center gap-4 text-center">
                <AiSpark className="h-12 w-12" />
                <p className="max-w-xs text-sm text-alabaster-muted">
                  This memory hasn&apos;t been brought to life yet.
                </p>
                <Button onClick={handleGenerate}>
                  <SparklesIcon className="h-5 w-5" />
                  Watch Memory
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Perspective toggle */}
        {hasPerspectives && (
          <div className="mt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-alabaster-dim">
              Empathy Bridge — see it through different eyes
            </p>
            <div className="flex flex-wrap gap-2">
              <PerspectiveChip
                active={activePerspective === "main"}
                onClick={() => setActivePerspective("main")}
                label="Your view"
              />
              {perspectives.map((p) => (
                <PerspectiveChip
                  key={p.id}
                  active={activePerspective === p.id}
                  onClick={() => setActivePerspective(p.id)}
                  label={`${p.name} (${p.relation})`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Title + meta */}
        <div className="mt-8 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-alabaster text-balance md:text-4xl">
              {memory.title}
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-alabaster-muted">
              <CalendarDaysIcon className="h-4 w-4" />
              {formatDate(memory.date)}
            </p>
          </div>
          <StatusBadge status={memory.status} />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-lg text-alabaster">The Story</h2>
            <p className="mt-3 leading-relaxed text-alabaster-muted">
              {activePerspective === "main"
                ? memory.description
                : perspectives.find((p) => p.id === activePerspective)?.description}
            </p>

            {/* Reflection */}
            <div className="mt-8 rounded-2xl bg-teal/15 p-5 ring-1 ring-teal/30">
              <h3 className="font-serif text-lg text-alabaster">A moment to reflect</h3>
              <p className="mt-1 text-sm text-alabaster-muted">
                How did watching this make you feel today?
              </p>
              {(savedReflection ?? memory.reflection) && (
                <div className="mt-4 rounded-xl bg-midnight/40 p-4 text-sm italic leading-relaxed text-alabaster">
                  &ldquo;{savedReflection ?? memory.reflection}&rdquo;
                </div>
              )}
              <textarea
                value={reflection}
                onChange={(e) => setReflection(e.target.value)}
                rows={3}
                placeholder="Take your time. Write whatever comes to your heart..."
                className="mt-4 w-full resize-none rounded-xl border border-teal/40 bg-midnight/50 px-4 py-3 text-alabaster placeholder:text-alabaster-dim focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/30"
              />
              <div className="mt-3 flex justify-end">
                <Button size="sm" onClick={handleSaveReflection} disabled={!reflection.trim()}>
                  <CheckIcon className="h-4 w-4" />
                  Save reflection
                </Button>
              </div>
            </div>
          </div>

          {/* Linked media */}
          <aside>
            <h2 className="font-serif text-lg text-alabaster">Photos used</h2>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {memory.media.map((m) => (
                <div
                  key={m.id}
                  className="aspect-square overflow-hidden rounded-xl ring-1 ring-teal/40"
                >
                  <img
                    src={m.url || "/placeholder.svg"}
                    alt={m.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

function PerspectiveChip({
  active,
  onClick,
  label,
}: {
  active: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-3.5 py-1.5 text-sm font-medium transition ring-1 ring-inset",
        active
          ? "bg-gold/15 text-gold ring-gold/40"
          : "text-alabaster-muted ring-teal/40 hover:bg-teal/30 hover:text-alabaster",
      )}
    >
      {label}
    </button>
  )
}

function DetailSkeleton() {
  return (
    <div className="animate-fade-in">
      <Skeleton className="h-4 w-40" />
      <Skeleton className="mt-5 aspect-video w-full rounded-3xl" />
      <Skeleton className="mt-8 h-9 w-2/3" />
      <Skeleton className="mt-3 h-4 w-40" />
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-3 lg:col-span-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    </div>
  )
}
