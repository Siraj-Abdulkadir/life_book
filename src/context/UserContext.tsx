import { createContext, useContext, useState, type ReactNode } from "react"
import type { User } from "@/types"
import { currentUser, therapistUser } from "@/data/mock"

interface UserContextValue {
  user: User
  isProfessional: boolean
  switchRole: () => void
}

const UserContext = createContext<UserContextValue | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(currentUser)

  const switchRole = () =>
    setUser((prev) => (prev.type === "professional" ? currentUser : therapistUser))

  return (
    <UserContext.Provider
      value={{ user, isProfessional: user.type === "professional", switchRole }}
    >
      {children}
    </UserContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUser() {
  const ctx = useContext(UserContext)
  if (!ctx) throw new Error("useUser must be used within a UserProvider")
  return ctx
}
