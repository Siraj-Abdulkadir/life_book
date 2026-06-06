import { cn } from "@/lib/cn"
import type { MemoryStatus } from "@/types"

const styles: Record<MemoryStatus, string> = {
  Draft: "bg-alabaster/10 text-alabaster-muted ring-alabaster/20",
  Generated: "bg-gold/15 text-gold ring-gold/40",
  "Therapist Review": "bg-teal-light/25 text-alabaster ring-teal-light/50",
}

export function StatusBadge({ status }: { status: MemoryStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        styles[status],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}
