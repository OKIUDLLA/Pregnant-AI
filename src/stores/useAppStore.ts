import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  activeWeekOverride: number | null
  setActiveWeek: (week: number | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeWeekOverride: null,
      setActiveWeek: (activeWeekOverride) => set({ activeWeekOverride }),
    }),
    { name: 'pregnant-ai-app' }
  )
)
