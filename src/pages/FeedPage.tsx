import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import useSWR from "swr"
import {
  PlusIcon,
  Squares2X2Icon,
  ListBulletIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/outline"
import { memoriesApi } from "@/services/api"
import type { Memory, MemoryStatus } from "@/types"
import { MemoryCard } from "@/components/feed/MemoryCard"
import { MemoryCardSkeleton } from "@/components/common/Skeleton"
import { StatusBadge } from "@/components/common/StatusBadge"
import { Button } from "@/components/common/Button"
import { formatShortDate } from "@/lib/date"
import { cn } from "@/lib/cn"

type Filter = "All" | MemoryStatus
const filters: Filter[] = ["All", "Generated", "Therapist Review", "Draft"]

export function FeedPage() {
  const { data: memories, isLoading } = useSWR("memories", memoriesApi.list)
  const [filter, setFilter] = useState<Filter>("All")
  const [view, setView] = useState<"grid" | "timeline">("grid")

  const filtered = useMemo(() => {
    if (!memories) return []
    return filter === "All" ? memories : memories.filter((m) => m.status === filter)
  }, [memories, filter])

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-alabaster text-balance md:text-4xl">
            Your Memories
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-alabaster-muted text-pretty">
            A gentle timeline of the moments you have chosen to keep. Open any memory to watch it
            come to life.
          </p>
        </div>
        <Link to="/create" className="shrink-0">
          <Button size="md">
            <PlusIcon className="h-5 w-5" />
            Create New Memory
          </Button>
        </Link>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition ring-1 ring-inset",
                filter === f
                  ? "bg-gold/15 text-gold ring-gold/40"
                  : "text-alabaster-muted ring-teal/40 hover:bg-teal/30 hover:text-alabaster",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-teal/20 p-1 ring-1 ring-teal/30">
          <button
            onClick={() => setView("grid")}
            aria-label="Grid view"
            className={cn(
              "grid h-8 w-8 place-items-center rounded-lg transition",
              view === "grid" ? "bg-teal text-alabaster" : "text-alabaster-dim hover:text-alabaster",
            )}
          >
            <Squares2X2Icon className="h-5 w-5" />
          </button>
          <button
            onClick={() => setView("timeline")}
            aria-label="Timeline view"
            className={cn(
              "grid h-8 w-8 place-items-center rounded-lg transition",
              view === "timeline"
                ? "bg-teal text-alabaster"
                : "text-alabaster-dim hover:text-alabaster",
            )}
          >
            <ListBulletIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mt-6">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <MemoryCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : view === "grid" ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((m) => (
              <MemoryCard key={m.id} memory={m} />
            ))}
          </div>
        ) : (
          <Timeline memories={filtered} />
        )}
      </div>
    </div>
  )
}

function Timeline({ memories }: { memories: Memory[] }) {
  return (
    <ol className="relative ml-3 border-l border-teal/40">
      {memories.map((m) => (
        <li key={m.id} className="mb-8 ml-6">
          <span className="absolute -left-[9px] mt-1.5 grid h-4 w-4 place-items-center rounded-full bg-gold ring-4 ring-midnight" />
          <Link
            to={`/memory/${m.id}`}
            className="group flex flex-col gap-4 rounded-2xl bg-teal/15 p-4 ring-1 ring-teal/30 transition hover:ring-gold/40 sm:flex-row sm:items-center"
          >
            <img
              src={m.thumbnailUrl || "/placeholder.svg"}
              alt={m.title}
              className="h-28 w-full rounded-xl object-cover sm:h-20 sm:w-32"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h3 className="font-serif text-lg font-semibold text-alabaster">{m.title}</h3>
                <StatusBadge status={m.status} />
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-alabaster-dim">
                <CalendarDaysIcon className="h-4 w-4" />
                {formatShortDate(m.date)}
              </p>
              <p className="mt-1 line-clamp-1 text-sm text-alabaster-muted">{m.description}</p>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  )
}

function EmptyState() {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-teal/40 py-20 text-center">
      <div className="max-w-sm px-6">
        <h3 className="font-serif text-xl text-alabaster">No memories here yet</h3>
        <p className="mt-2 text-sm leading-relaxed text-alabaster-muted">
          When you create a memory, it will appear in your timeline. Let&apos;s begin with your
          first one.
        </p>
        <Link to="/create" className="mt-5 inline-block">
          <Button>
            <PlusIcon className="h-5 w-5" />
            Create New Memory
          </Button>
        </Link>
      </div>
    </div>
  )
}
