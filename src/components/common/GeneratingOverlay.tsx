import { useEffect, useState } from "react"
import { AiSpark } from "@/components/common/AiSpark"

const steps = [
  "Gathering your photos and words...",
  "Understanding the feeling of this moment...",
  "Painting the scene with light and color...",
  "Bringing your memory to life...",
]

export function GeneratingOverlay({ open }: { open: boolean }) {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (!open) {
      setStep(0)
      return
    }
    const id = setInterval(() => setStep((s) => (s + 1) % steps.length), 1100)
    return () => clearInterval(id)
  }, [open])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-midnight/90 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-6 px-6 text-center">
        <AiSpark className="h-20 w-20" />
        <div>
          <h2 className="font-serif text-2xl text-alabaster">Creating your memory</h2>
          <p className="mt-2 min-h-[1.5rem] text-sm text-alabaster-muted transition-all">
            {steps[step]}
          </p>
        </div>
        <div className="h-1 w-56 overflow-hidden rounded-full bg-teal/40">
          <div className="h-full w-1/3 animate-shimmer rounded-full bg-gold" />
        </div>
      </div>
    </div>
  )
}
