import { NavLink, useLocation } from "react-router-dom"
import {
  Squares2X2Icon,
  PlusCircleIcon,
  HeartIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline"
import {
  Squares2X2Icon as Squares2X2Solid,
  PlusCircleIcon as PlusCircleSolid,
  HeartIcon as HeartSolid,
  UserGroupIcon as UserGroupSolid,
} from "@heroicons/react/24/solid"
import { Logo } from "@/components/common/Logo"
import { useUser } from "@/context/UserContext"
import { cn } from "@/lib/cn"

interface NavItem {
  to: string
  label: string
  icon: typeof Squares2X2Icon
  activeIcon: typeof Squares2X2Icon
  professionalOnly?: boolean
}

const navItems: NavItem[] = [
  { to: "/", label: "Chronological Feed", icon: Squares2X2Icon, activeIcon: Squares2X2Solid },
  { to: "/create", label: "Create New Memory", icon: PlusCircleIcon, activeIcon: PlusCircleSolid },
  { to: "/well-being", label: "Mental Well-being", icon: HeartIcon, activeIcon: HeartSolid },
  {
    to: "/therapist",
    label: "Therapist Portal",
    icon: UserGroupIcon,
    activeIcon: UserGroupSolid,
    professionalOnly: true,
  },
]

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { isProfessional } = useUser()
  const { pathname } = useLocation()

  return (
    <nav className="flex h-full flex-col gap-2 p-4" aria-label="Primary">
      <div className="px-2 py-3">
        <Logo />
      </div>

      <ul className="mt-2 flex flex-col gap-1">
        {navItems
          .filter((item) => !item.professionalOnly || isProfessional)
          .map((item) => {
            const active = item.to === "/" ? pathname === "/" : pathname.startsWith(item.to)
            const Icon = active ? item.activeIcon : item.icon
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={onNavigate}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition",
                    active
                      ? "bg-teal/50 text-alabaster ring-1 ring-inset ring-gold/30"
                      : "text-alabaster-muted hover:bg-teal/30 hover:text-alabaster",
                  )}
                >
                  <Icon className={cn("h-5 w-5 shrink-0", active && "text-gold")} />
                  <span className="text-pretty">{item.label}</span>
                </NavLink>
              </li>
            )
          })}
      </ul>

      <div className="mt-auto rounded-2xl bg-teal/20 p-4 ring-1 ring-teal/30">
        <p className="font-serif text-sm text-alabaster">A gentle reminder</p>
        <p className="mt-1 text-xs leading-relaxed text-alabaster-muted">
          Take a slow breath. Your memories are safe here, ready whenever you are.
        </p>
      </div>
    </nav>
  )
}
