import { cn } from "@/lib/cn"

/**
 * The LifeBook "AI Spark" — a stylized four-point spark shown while the
 * LTX video engine generates a memory.
 */
export function AiSpark({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-full w-full animate-spark-rotate text-gold"
        aria-hidden="true"
      >
        <path
          d="M12 0c.6 5.4 1.6 9.4 4.2 12C13.6 14.6 12.6 18.6 12 24c-.6-5.4-1.6-9.4-4.2-12C10.4 9.4 11.4 5.4 12 0Z"
          fill="currentColor"
        />
        <path
          d="M24 12c-5.4.6-9.4 1.6-12 4.2C9.4 13.6 5.4 12.6 0 12c5.4-.6 9.4-1.6 12-4.2C14.6 10.4 18.6 11.4 24 12Z"
          fill="currentColor"
          opacity="0.55"
        />
      </svg>
      <span className="absolute inset-0 animate-spark-pulse rounded-full bg-gold/20 blur-md" />
    </span>
  )
}
