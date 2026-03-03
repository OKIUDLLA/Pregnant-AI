import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { ToastProvider } from '@/components/ToastProvider'
import { useMotherStore } from '@/stores/useMotherStore'
import './index.css'

const HomePage = lazy(() => import('@/pages/HomePage').then((m) => ({ default: m.HomePage })))
const QuestionnairePage = lazy(() => import('@/pages/QuestionnairePage').then((m) => ({ default: m.QuestionnairePage })))
const DevelopmentPage = lazy(() => import('@/pages/DevelopmentPage').then((m) => ({ default: m.DevelopmentPage })))
const DietPage = lazy(() => import('@/pages/DietPage').then((m) => ({ default: m.DietPage })))
const WarningsPage = lazy(() => import('@/pages/WarningsPage').then((m) => ({ default: m.WarningsPage })))
const RecordsPage = lazy(() => import('@/pages/RecordsPage').then((m) => ({ default: m.RecordsPage })))
const AssistantPage = lazy(() => import('@/pages/AssistantPage').then((m) => ({ default: m.AssistantPage })))
const CalendarPage = lazy(() => import('@/pages/CalendarPage').then((m) => ({ default: m.CalendarPage })))
const ExtrasPage = lazy(() => import('@/pages/ExtrasPage').then((m) => ({ default: m.ExtrasPage })))
const SettingsPage = lazy(() => import('@/pages/SettingsPage').then((m) => ({ default: m.SettingsPage })))
const PhotoDiaryPage = lazy(() => import('@/pages/PhotoDiaryPage').then((m) => ({ default: m.PhotoDiaryPage })))

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-3 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
    </div>
  )
}

function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const isOnboarded = useMotherStore((s) => s.isOnboarded)
  if (!isOnboarded) return <Navigate to="/dotaznik" replace />
  return <>{children}</>
}

function GuardedPage({ children }: { children: React.ReactNode }) {
  return (
    <OnboardingGuard>
      <Suspense fallback={<PageLoader />}>{children}</Suspense>
    </OnboardingGuard>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route
                path="/dotaznik"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <QuestionnairePage />
                  </Suspense>
                }
              />
              <Route path="/" element={<GuardedPage><HomePage /></GuardedPage>} />
              <Route path="/vyvoj" element={<GuardedPage><DevelopmentPage /></GuardedPage>} />
              <Route path="/jidelnicek" element={<GuardedPage><DietPage /></GuardedPage>} />
              <Route path="/upozorneni" element={<GuardedPage><WarningsPage /></GuardedPage>} />
              <Route path="/zaznamy" element={<GuardedPage><RecordsPage /></GuardedPage>} />
              <Route path="/asistentka" element={<GuardedPage><AssistantPage /></GuardedPage>} />
              <Route path="/kalendar" element={<GuardedPage><CalendarPage /></GuardedPage>} />
              <Route path="/extras" element={<GuardedPage><ExtrasPage /></GuardedPage>} />
              <Route path="/nastaveni" element={<GuardedPage><SettingsPage /></GuardedPage>} />
              <Route path="/fotodenik" element={<GuardedPage><PhotoDiaryPage /></GuardedPage>} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ErrorBoundary>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
