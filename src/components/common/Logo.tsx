import { Link } from "react-router-dom"
import { AiSpark } from "./AiSpark"
import { cn } from "@/lib/cn"

export function Logo({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="LifeBook home">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal/40 ring-1 ring-gold/30 transition group-hover:ring-gold/60">
        <AiSpark className="h-5 w-5" />
      </span>
      <span
        className={cn(
          "font-serif text-xl font-semibold tracking-tight text-alabaster transition",
          collapsed && "hidden",
        )}
      >
        Life<span className="text-gold">Book</span>
      </span>
    </Link>
  )
}
