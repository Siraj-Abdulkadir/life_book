import type { Memory, Patient, User } from "@/types"
import { currentUser, memories as seedMemories, patients as seedPatients } from "@/data/mock"

/**
 * API service layer for the LifeBook NestJS backend.
 *
 * The NestJS backend is expected to expose REST resources such as:
 *   GET    /memories
 *   GET    /memories/:id
 *   POST   /memories
 *   POST   /memories/:id/generate     -> triggers the LTX video engine
 *   POST   /memories/:id/reflection
 *   POST   /uploads                   -> multipart file upload
 *   GET    /therapist/patients
 *
 * For now we mock the responses so the UI is fully interactive. Swap the
 * `mockRequest` calls for real `fetch(`${API_BASE_URL}/...`)` calls when the
 * backend is available.
 */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "/api"

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

// In-memory store seeded from mock data (simulates server state).
let memoryStore: Memory[] = [...seedMemories]

export interface CreateMemoryInput {
  title: string
  date: string
  description: string
  media: { name: string; url: string; type: "image" | "video" }[]
  perspectives?: { relation: string; name: string; description: string }[]
}

export const memoriesApi = {
  async list(): Promise<Memory[]> {
    await delay(700)
    return [...memoryStore].sort((a, b) => +new Date(b.date) - +new Date(a.date))
  },

  async get(id: string): Promise<Memory | undefined> {
    await delay(500)
    return memoryStore.find((m) => m.id === id)
  },

  async create(input: CreateMemoryInput): Promise<Memory> {
    await delay(600)
    const memory: Memory = {
      id: `m-${Date.now()}`,
      title: input.title,
      date: input.date,
      description: input.description,
      thumbnailUrl: input.media[0]?.url ?? "/memories/family-picnic.png",
      status: "Draft",
      media: input.media.map((m, i) => ({ id: `a-${Date.now()}-${i}`, ...m })),
      perspectives: (input.perspectives ?? []).map((p, i) => ({
        id: `p-${Date.now()}-${i}`,
        ...p,
      })),
      ownerId: currentUser.id,
    }
    memoryStore = [memory, ...memoryStore]
    return memory
  },

  /** Simulates the LTX video generation engine producing a memory video. */
  async generate(id: string): Promise<Memory> {
    await delay(3200)
    memoryStore = memoryStore.map((m) =>
      m.id === id
        ? {
            ...m,
            status: "Generated",
            videoUrl:
              m.videoUrl ??
              "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
          }
        : m,
    )
    return memoryStore.find((m) => m.id === id)!
  },

  async saveReflection(id: string, reflection: string): Promise<Memory> {
    await delay(400)
    memoryStore = memoryStore.map((m) => (m.id === id ? { ...m, reflection } : m))
    return memoryStore.find((m) => m.id === id)!
  },
}

export const therapistApi = {
  async listPatients(): Promise<Patient[]> {
    await delay(700)
    return [...seedPatients]
  },
}

export const authApi = {
  async me(): Promise<User> {
    await delay(200)
    return currentUser
  },
}
