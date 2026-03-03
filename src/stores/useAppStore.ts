import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AppState {
  activeWeekOverride: number | null
  darkMode: boolean
  setActiveWeek: (week: number | null) => void
  toggleDarkMode: () => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activeWeekOverride: null,
      darkMode: false,
      setActiveWeek: (activeWeekOverride) => set({ activeWeekOverride }),
      toggleDarkMode: () =>
        set((state) => {
          const newMode = !state.darkMode
          if (newMode) {
            document.documentElement.classList.add('dark')
          } else {
            document.documentElement.classList.remove('dark')
          }
          return { darkMode: newMode }
        }),
    }),
    {
      name: 'pregnant-ai-app',
      onRehydrateStorage: () => (state) => {
        if (state?.darkMode) {
          document.documentElement.classList.add('dark')
        }
      },
    }
  )
)
