import { Link } from "react-router-dom"
import { Button } from "@/components/common/Button"
import { AiSpark } from "@/components/common/AiSpark"

export function NotFoundPage() {
  return (
    <div className="grid place-items-center py-24 text-center">
      <AiSpark className="h-14 w-14" />
      <h1 className="mt-6 font-serif text-4xl text-alabaster">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-alabaster-muted">
        This page seems to have drifted out of memory. Let&apos;s take you back to your timeline.
      </p>
      <Link to="/" className="mt-6">
        <Button>Back to home</Button>
      </Link>
    </div>
  )
}
