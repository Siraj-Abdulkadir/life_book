import { Link } from "react-router-dom"
import { PlayCircleIcon, CalendarDaysIcon } from "@heroicons/react/24/solid"
import type { Memory } from "@/types"
import { StatusBadge } from "@/components/common/StatusBadge"
import { formatShortDate } from "@/lib/date"

export function MemoryCard({ memory }: { memory: Memory }) {
  const hasVideo = Boolean(memory.videoUrl)

  return (
    <Link
      to={`/memory/${memory.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-teal/15 ring-1 ring-teal/30 transition duration-200 hover:-translate-y-1 hover:ring-gold/40 hover:shadow-xl hover:shadow-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={memory.thumbnailUrl || "/placeholder.svg"}
          alt={memory.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-transparent to-transparent" />
        {hasVideo && (
          <span className="absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
            <PlayCircleIcon className="h-14 w-14 text-alabaster drop-shadow-lg" />
          </span>
        )}
        <div className="absolute left-3 top-3">
          <StatusBadge status={memory.status} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-serif text-lg font-semibold leading-snug text-alabaster text-balance">
          {memory.title}
        </h3>
        <p className="flex items-center gap-1.5 text-xs text-alabaster-dim">
          <CalendarDaysIcon className="h-4 w-4" />
          {formatShortDate(memory.date)}
        </p>
        <p className="line-clamp-2 text-sm leading-relaxed text-alabaster-muted">
          {memory.description}
        </p>
      </div>
    </Link>
  )
}
