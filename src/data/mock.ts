import type { Memory, Patient, User } from "@/types"

export const currentUser: User = {
  id: "u-1",
  name: "Elena Marquez",
  email: "elena@lifebook.app",
  avatarUrl: "/avatars/user.png",
  type: "user",
}

export const therapistUser: User = {
  id: "t-1",
  name: "Dr. Aaron Bell",
  email: "dr.bell@lifebook.app",
  avatarUrl: "/avatars/therapist.png",
  type: "professional",
}

export const memories: Memory[] = [
  {
    id: "m-1",
    title: "Family Picnic",
    date: "2024-06-15",
    description:
      "A bright Saturday in the park with everyone together. The kids ran through the grass while grandpa told his old stories under the big oak tree. We shared sandwiches and laughed until the sun went down.",
    thumbnailUrl: "/memories/family-picnic.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    status: "Generated",
    media: [
      { id: "a-1", type: "image", url: "/memories/family-picnic.png", name: "picnic-1.jpg" },
      { id: "a-2", type: "image", url: "/memories/beach-sunset.png", name: "park-2.jpg" },
    ],
    perspectives: [
      {
        id: "p-1",
        relation: "Mom",
        name: "Rosa",
        description: "I remember packing the basket early that morning, so happy everyone could come.",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
        thumbnailUrl: "/memories/family-picnic.png",
      },
      {
        id: "p-2",
        relation: "Brother",
        name: "Marco",
        description: "The football game in the field is what I'll never forget. We were a real team that day.",
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
        thumbnailUrl: "/memories/beach-sunset.png",
      },
    ],
    reflection: "Watching this reminded me how much I miss our Sunday gatherings.",
    ownerId: "u-1",
  },
  {
    id: "m-2",
    title: "Grandmother's Garden",
    date: "2023-09-02",
    description:
      "Grandma's roses were always the brightest on the street. She taught me the name of every flower and let me water them with the little green can.",
    thumbnailUrl: "/memories/grandmother-garden.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    status: "Generated",
    media: [{ id: "a-3", type: "image", url: "/memories/grandmother-garden.png", name: "garden.jpg" }],
    perspectives: [],
    ownerId: "u-1",
  },
  {
    id: "m-3",
    title: "Sunset at the Beach",
    date: "2024-08-20",
    description:
      "We stayed until the very last light. The kids built a sandcastle and we watched the waves wash it away, laughing.",
    thumbnailUrl: "/memories/beach-sunset.png",
    status: "Therapist Review",
    media: [{ id: "a-4", type: "image", url: "/memories/beach-sunset.png", name: "beach.jpg" }],
    perspectives: [],
    ownerId: "u-1",
  },
  {
    id: "m-4",
    title: "Our First Dance",
    date: "2019-05-11",
    description:
      "Under the string lights, with everyone watching, we danced to our favorite song. It felt like the whole world had paused just for us.",
    thumbnailUrl: "/memories/wedding-dance.png",
    status: "Draft",
    media: [{ id: "a-5", type: "image", url: "/memories/wedding-dance.png", name: "dance.jpg" }],
    perspectives: [],
    ownerId: "u-1",
  },
  {
    id: "m-5",
    title: "Winter at the Cabin",
    date: "2022-12-24",
    description:
      "Snow fell softly outside while we gathered by the fire. Hot cocoa, old blankets, and the warmest laughter.",
    thumbnailUrl: "/memories/winter-cabin.png",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    status: "Generated",
    media: [{ id: "a-6", type: "image", url: "/memories/winter-cabin.png", name: "cabin.jpg" }],
    perspectives: [],
    ownerId: "u-1",
  },
  {
    id: "m-6",
    title: "The Long Road Trip",
    date: "2021-07-30",
    description:
      "Windows down, music up, no real plan. Just the open road and the people I love most beside me.",
    thumbnailUrl: "/memories/road-trip.png",
    status: "Draft",
    media: [{ id: "a-7", type: "image", url: "/memories/road-trip.png", name: "roadtrip.jpg" }],
    perspectives: [],
    ownerId: "u-1",
  },
]

export const patients: Patient[] = [
  {
    id: "pt-1",
    name: "Margaret Lee",
    avatarUrl: "/avatars/patient-1.png",
    age: 74,
    condition: "Early-stage memory care",
    lastActivity: "2 hours ago",
    memoriesCount: 12,
    pendingReview: 2,
    status: "Active",
  },
  {
    id: "pt-2",
    name: "James Okafor",
    avatarUrl: "/avatars/patient-2.png",
    age: 29,
    condition: "Anxiety & grounding therapy",
    lastActivity: "Yesterday",
    memoriesCount: 6,
    pendingReview: 1,
    status: "Active",
  },
  {
    id: "pt-3",
    name: "Sofia Romano",
    avatarUrl: "/avatars/patient-3.png",
    age: 51,
    condition: "Grief & recollection",
    lastActivity: "3 days ago",
    memoriesCount: 9,
    pendingReview: 0,
    status: "On Hold",
  },
]
