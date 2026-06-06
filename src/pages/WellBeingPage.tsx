import { useState } from "react"
import { Link } from "react-router-dom"
import {
  HeartIcon,
  SunIcon,
  MoonIcon,
  SparklesIcon,
  PlayIcon,
} from "@heroicons/react/24/outline"
import { Button } from "@/components/common/Button"
import { cn } from "@/lib/cn"

const moods = [
  { label: "Calm", emoji: "calm" },
  { label: "Grateful", emoji: "grateful" },
  { label: "Nostalgic", emoji: "nostalgic" },
  { label: "Tender", emoji: "tender" },
  { label: "Heavy", emoji: "heavy" },
]

const exercises = [
  {
    icon: SunIcon,
    title: "Morning Grounding",
    desc: "A gentle 3-minute breathing exercise to start your day with calm.",
    length: "3 min",
  },
  {
    icon: SparklesIcon,
    title: "Revisit a Happy Memory",
    desc: "Choose a cherished memory and let it warm your heart again.",
    length: "5 min",
  },
  {
    icon: MoonIcon,
    title: "Evening Reflection",
    desc: "Look back on your day with kindness before you rest.",
    length: "4 min",
  },
]

export function WellBeingPage() {
  const [mood, setMood] = useState<string | null>(null)

  return (
    <div className="animate-fade-in">
      <div className="rounded-3xl bg-gradient-to-br from-teal/30 to-teal/10 p-8 ring-1 ring-teal/30">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-gold">
          <HeartIcon className="h-6 w-6" />
        </span>
        <h1 className="mt-4 font-serif text-3xl font-semibold text-alabaster text-balance md:text-4xl">
          Mental Well-being
        </h1>
        <p className="mt-2 max-w-lg leading-relaxed text-alabaster-muted text-pretty">
          A quiet corner to check in with yourself. Take a breath, notice how you feel, and let your
          memories support you.
        </p>
      </div>

      {/* Mood check-in */}
      <section className="mt-8">
        <h2 className="font-serif text-xl text-alabaster">How are you feeling today?</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {moods.map((m) => (
            <button
              key={m.label}
              onClick={() => setMood(m.label)}
              className={cn(
                "rounded-2xl px-5 py-3 text-sm font-medium transition ring-1 ring-inset",
                mood === m.label
                  ? "bg-gold/15 text-gold ring-gold/40"
                  : "bg-teal/15 text-alabaster-muted ring-teal/40 hover:bg-teal/30 hover:text-alabaster",
              )}
            >
              {m.label}
            </button>
          ))}
        </div>
        {mood && (
          <p className="mt-4 animate-fade-in rounded-xl bg-teal/15 p-4 text-sm text-alabaster-muted ring-1 ring-teal/30">
            Thank you for sharing that you feel <span className="text-gold">{mood.toLowerCase()}</span>.
            Whatever you&apos;re carrying today, you don&apos;t have to carry it alone.
          </p>
        )}
      </section>

      {/* Exercises */}
      <section className="mt-10">
        <h2 className="font-serif text-xl text-alabaster">Gentle exercises</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {exercises.map((ex) => (
            <div
              key={ex.title}
              className="flex flex-col rounded-2xl bg-teal/15 p-5 ring-1 ring-teal/30"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal/40 text-gold">
                <ex.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-serif text-lg text-alabaster">{ex.title}</h3>
              <p className="mt-1 flex-1 text-sm leading-relaxed text-alabaster-muted">{ex.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-alabaster-dim">{ex.length}</span>
                <Button variant="secondary" size="sm">
                  <PlayIcon className="h-4 w-4" />
                  Begin
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Memory therapy CTA */}
      <section className="mt-10 flex flex-col items-start gap-4 rounded-3xl bg-teal/20 p-8 ring-1 ring-gold/20 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-serif text-2xl text-alabaster">Relive a happy moment</h2>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-alabaster-muted">
            Watching a cherished memory can bring comfort and grounding. Visit your timeline to
            choose one.
          </p>
        </div>
        <Link to="/" className="shrink-0">
          <Button>Open my memories</Button>
        </Link>
      </section>
    </div>
  )
}
