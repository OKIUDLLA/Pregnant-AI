import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { useMotherStore } from '@/stores/useMotherStore'
import './index.css'

import { HomePage } from '@/pages/HomePage'
import { QuestionnairePage } from '@/pages/QuestionnairePage'
import { DevelopmentPage } from '@/pages/DevelopmentPage'
import { DietPage } from '@/pages/DietPage'
import { WarningsPage } from '@/pages/WarningsPage'
import { RecordsPage } from '@/pages/RecordsPage'
import { AssistantPage } from '@/pages/AssistantPage'
import { CalendarPage } from '@/pages/CalendarPage'
import { ExtrasPage } from '@/pages/ExtrasPage'

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const isOnboarded = useMotherStore((s) => s.isOnboarded)
  if (!isOnboarded) return <Navigate to="/dotaznik" replace />
  return <>{children}</>
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/dotaznik" element={<QuestionnairePage />} />
          <Route
            path="/"
            element={
              <OnboardingGuard>
                <HomePage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/vyvoj"
            element={
              <OnboardingGuard>
                <DevelopmentPage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/jidelnicek"
            element={
              <OnboardingGuard>
                <DietPage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/upozorneni"
            element={
              <OnboardingGuard>
                <WarningsPage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/zaznamy"
            element={
              <OnboardingGuard>
                <RecordsPage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/asistentka"
            element={
              <OnboardingGuard>
                <AssistantPage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/kalendar"
            element={
              <OnboardingGuard>
                <CalendarPage />
              </OnboardingGuard>
            }
          />
          <Route
            path="/extras"
            element={
              <OnboardingGuard>
                <ExtrasPage />
              </OnboardingGuard>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
