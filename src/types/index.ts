export type UserType = "user" | "professional"

export interface User {
  id: string
  name: string
  email: string
  avatarUrl: string
  type: UserType
}

export type MemoryStatus = "Draft" | "Generated" | "Therapist Review"

export interface MediaAsset {
  id: string
  type: "image" | "video"
  url: string
  name: string
}

export interface FamilyPerspective {
  id: string
  relation: string // e.g. "Mom", "Brother"
  name: string
  description: string
  videoUrl?: string
  thumbnailUrl?: string
}

export interface Memory {
  id: string
  title: string
  date: string // ISO date
  description: string
  thumbnailUrl: string
  videoUrl?: string
  status: MemoryStatus
  media: MediaAsset[]
  perspectives: FamilyPerspective[]
  reflection?: string
  ownerId: string
}

export interface Patient {
  id: string
  name: string
  avatarUrl: string
  age: number
  condition: string
  lastActivity: string
  memoriesCount: number
  pendingReview: number
  status: "Active" | "On Hold" | "New"
}
