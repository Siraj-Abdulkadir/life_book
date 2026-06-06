import { Routes, Route } from "react-router-dom"
import { UserProvider } from "@/context/UserContext"
import { MainLayout } from "@/components/layout/MainLayout"
import { FeedPage } from "@/pages/FeedPage"
import { CreateMemoryPage } from "@/pages/CreateMemoryPage"
import { MemoryDetailPage } from "@/pages/MemoryDetailPage"
import { WellBeingPage } from "@/pages/WellBeingPage"
import { TherapistPortalPage } from "@/pages/TherapistPortalPage"
import { NotFoundPage } from "@/pages/NotFoundPage"

export default function App() {
  return (
    <UserProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<FeedPage />} />
          <Route path="/create" element={<CreateMemoryPage />} />
          <Route path="/memory/:id" element={<MemoryDetailPage />} />
          <Route path="/well-being" element={<WellBeingPage />} />
          <Route path="/therapist" element={<TherapistPortalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </UserProvider>
  )
}
