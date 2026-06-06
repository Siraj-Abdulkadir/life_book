import { useState } from "react"
import useSWR from "swr"
import {
  UserGroupIcon,
  ClipboardDocumentCheckIcon,
  LockClosedIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
} from "@heroicons/react/24/outline"
import { therapistApi } from "@/services/api"
import { useUser } from "@/context/UserContext"
import { Button } from "@/components/common/Button"
import { Skeleton } from "@/components/common/Skeleton"
import type { Patient } from "@/types"
import { cn } from "@/lib/cn"

export function TherapistPortalPage() {
  const { isProfessional, switchRole } = useUser()
  const { data: patients, isLoading } = useSWR(
    isProfessional ? "patients" : null,
    therapistApi.listPatients,
  )
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<Patient | null>(null)

  if (!isProfessional) {
    return (
      <div className="grid place-items-center py-24 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-teal/30 text-gold">
          <LockClosedIcon className="h-8 w-8" />
        </span>
        <h1 className="mt-5 font-serif text-2xl text-alabaster">Therapist Portal</h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-alabaster-muted">
          This area is reserved for verified mental health professionals. Switch to a professional
          account to continue.
        </p>
        <Button className="mt-5" onClick={switchRole}>
          View as Therapist
        </Button>
      </div>
    )
  }

  const filtered =
    patients?.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())) ?? []

  const totalPending = patients?.reduce((s, p) => s + p.pendingReview, 0) ?? 0

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-alabaster text-balance md:text-4xl">
            Therapist Portal
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-alabaster-muted text-pretty">
            Review your patients&apos; memory work and build guided reconstruction sessions in a
            secure, private space.
          </p>
        </div>
        <Button>
          <PlusIcon className="h-5 w-5" />
          New Session
        </Button>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={<UserGroupIcon className="h-6 w-6" />}
          label="Assigned patients"
          value={patients?.length ?? 0}
          loading={isLoading}
        />
        <StatCard
          icon={<ClipboardDocumentCheckIcon className="h-6 w-6" />}
          label="Pending reviews"
          value={totalPending}
          loading={isLoading}
          accent
        />
        <StatCard
          icon={<LockClosedIcon className="h-6 w-6" />}
          label="Secure & encrypted"
          value="Active"
          loading={isLoading}
        />
      </div>

      {/* Search */}
      <div className="relative mt-8 max-w-sm">
        <MagnifyingGlassIcon className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-alabaster-dim" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search patients..."
          className="w-full rounded-xl border border-teal/40 bg-midnight/50 py-2.5 pl-10 pr-4 text-alabaster placeholder:text-alabaster-dim focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/30"
        />
      </div>

      {/* Patient list */}
      <div className="mt-5 overflow-hidden rounded-2xl ring-1 ring-teal/30">
        {isLoading ? (
          <div className="space-y-px">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="bg-teal/15 p-4">
                <Skeleton className="h-14 w-full" />
              </div>
            ))}
          </div>
        ) : (
          <ul className="divide-y divide-teal/20">
            {filtered.map((p) => (
              <li
                key={p.id}
                className="flex flex-col gap-4 bg-teal/10 p-4 transition hover:bg-teal/20 sm:flex-row sm:items-center"
              >
                <img
                  src={p.avatarUrl || "/placeholder.svg"}
                  alt={p.name}
                  className="h-12 w-12 rounded-full object-cover ring-1 ring-teal/40"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-alabaster">{p.name}</p>
                    <StatusPill status={p.status} />
                  </div>
                  <p className="text-sm text-alabaster-muted">
                    {p.condition} · Age {p.age}
                  </p>
                </div>
                <div className="flex items-center gap-6 sm:gap-8">
                  <div className="text-center">
                    <p className="text-sm font-semibold text-alabaster">{p.memoriesCount}</p>
                    <p className="text-xs text-alabaster-dim">Memories</p>
                  </div>
                  <div className="text-center">
                    <p
                      className={cn(
                        "text-sm font-semibold",
                        p.pendingReview > 0 ? "text-gold" : "text-alabaster",
                      )}
                    >
                      {p.pendingReview}
                    </p>
                    <p className="text-xs text-alabaster-dim">To review</p>
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => setSelected(p)}>
                    <EyeIcon className="h-4 w-4" />
                    Review
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {selected && <ReviewPanel patient={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  loading,
  accent,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
  loading?: boolean
  accent?: boolean
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-teal/15 p-5 ring-1 ring-teal/30">
      <span
        className={cn(
          "grid h-12 w-12 place-items-center rounded-xl",
          accent ? "bg-gold/15 text-gold" : "bg-teal/40 text-alabaster",
        )}
      >
        {icon}
      </span>
      <div>
        {loading ? (
          <Skeleton className="h-7 w-12" />
        ) : (
          <p className="font-serif text-2xl text-alabaster">{value}</p>
        )}
        <p className="text-xs text-alabaster-muted">{label}</p>
      </div>
    </div>
  )
}

function StatusPill({ status }: { status: Patient["status"] }) {
  const map: Record<Patient["status"], string> = {
    Active: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/30",
    "On Hold": "bg-alabaster/10 text-alabaster-muted ring-alabaster/20",
    New: "bg-gold/15 text-gold ring-gold/40",
  }
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        map[status],
      )}
    >
      {status}
    </span>
  )
}

function ReviewPanel({ patient, onClose }: { patient: Patient; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden />
      <div className="relative flex h-full w-full max-w-md animate-fade-in flex-col border-l border-teal/40 bg-midnight-800 p-6">
        <div className="flex items-center gap-4">
          <img
            src={patient.avatarUrl || "/placeholder.svg"}
            alt={patient.name}
            className="h-14 w-14 rounded-full object-cover ring-1 ring-teal/40"
          />
          <div>
            <h2 className="font-serif text-xl text-alabaster">{patient.name}</h2>
            <p className="text-sm text-alabaster-muted">{patient.condition}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-teal/15 p-4 ring-1 ring-teal/30">
          <p className="flex items-center gap-2 text-sm text-alabaster-muted">
            <LockClosedIcon className="h-4 w-4 text-gold" />
            Patient data is access-controlled and encrypted.
          </p>
        </div>

        <h3 className="mt-6 font-serif text-lg text-alabaster">Submitted memories</h3>
        <div className="mt-3 space-y-3 overflow-y-auto scrollbar-thin">
          {["Childhood Home", "Wedding Day", "Last Summer"].map((title, i) => (
            <div
              key={title}
              className="flex items-center justify-between rounded-xl bg-teal/10 p-3 ring-1 ring-teal/30"
            >
              <div>
                <p className="text-sm font-medium text-alabaster">{title}</p>
                <p className="text-xs text-alabaster-dim">
                  {i === 0 ? "Awaiting your review" : "Reviewed"}
                </p>
              </div>
              <Button variant="ghost" size="sm">
                Open
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-auto space-y-3 pt-6">
          <Button className="w-full">
            <PlusIcon className="h-5 w-5" />
            Create Guided Session
          </Button>
          <Button variant="secondary" className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  )
}
