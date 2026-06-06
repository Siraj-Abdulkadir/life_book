import { useState } from "react"
import { Link } from "react-router-dom"
import { Bars3Icon, ArrowsRightLeftIcon } from "@heroicons/react/24/outline"
import { useUser } from "@/context/UserContext"

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  const { user, isProfessional, switchRole } = useUser()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-teal/30 bg-midnight/80 px-4 backdrop-blur-md md:px-8">
      <button
        type="button"
        onClick={onOpenMenu}
        className="grid h-10 w-10 place-items-center rounded-xl text-alabaster-muted hover:bg-teal/30 hover:text-alabaster lg:hidden"
        aria-label="Open navigation menu"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>

      <div className="hidden flex-col lg:flex">
        <p className="font-serif text-lg leading-tight text-alabaster">
          Welcome back, {user.name.split(" ")[0]}
        </p>
        <p className="text-xs text-alabaster-dim">
          {isProfessional ? "Professional account" : "Let's relive a beautiful moment today"}
        </p>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          onClick={switchRole}
          className="hidden items-center gap-2 rounded-xl border border-teal/40 px-3 py-2 text-xs font-medium text-alabaster-muted transition hover:border-gold/40 hover:text-alabaster sm:inline-flex"
          title="Demo: switch between user and therapist views"
        >
          <ArrowsRightLeftIcon className="h-4 w-4" />
          View as {isProfessional ? "Member" : "Therapist"}
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 rounded-full p-0.5 ring-1 ring-teal/40 transition hover:ring-gold/50"
            aria-label="Open profile menu"
            aria-expanded={menuOpen}
          >
            <img
              src={user.avatarUrl || "/placeholder.svg"}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover"
            />
          </button>

          {menuOpen && (
            <>
              <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} aria-hidden />
              <div className="absolute right-0 z-20 mt-2 w-56 animate-fade-in overflow-hidden rounded-2xl border border-teal/40 bg-midnight-800 p-2 shadow-xl shadow-black/40">
                <div className="px-3 py-2">
                  <p className="text-sm font-medium text-alabaster">{user.name}</p>
                  <p className="truncate text-xs text-alabaster-dim">{user.email}</p>
                </div>
                <div className="my-1 h-px bg-teal/30" />
                <Link
                  to="/well-being"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-alabaster-muted hover:bg-teal/30 hover:text-alabaster"
                >
                  Mental Well-being
                </Link>
                <button
                  onClick={() => {
                    switchRole()
                    setMenuOpen(false)
                  }}
                  className="block w-full rounded-lg px-3 py-2 text-left text-sm text-alabaster-muted hover:bg-teal/30 hover:text-alabaster sm:hidden"
                >
                  View as {isProfessional ? "Member" : "Therapist"}
                </button>
                <button className="block w-full rounded-lg px-3 py-2 text-left text-sm text-alabaster-muted hover:bg-teal/30 hover:text-alabaster">
                  Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
