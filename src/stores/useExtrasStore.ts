import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface ExtrasState {
  hospitalBagChecked: string[]
  birthPlanSelections: Record<string, string>
  favoriteNames: string[]
  toggleBagItem: (item: string) => void
  setBirthPlanSelection: (category: string, option: string) => void
  toggleFavoriteName: (name: string) => void
  clearExtras: () => void
}

export const useExtrasStore = create<ExtrasState>()(
  persist(
    (set) => ({
      hospitalBagChecked: [],
      birthPlanSelections: {},
      favoriteNames: [],
      toggleBagItem: (item) =>
        set((state) => ({
          hospitalBagChecked: state.hospitalBagChecked.includes(item)
            ? state.hospitalBagChecked.filter((i) => i !== item)
            : [...state.hospitalBagChecked, item],
        })),
      setBirthPlanSelection: (category, option) =>
        set((state) => ({
          birthPlanSelections: { ...state.birthPlanSelections, [category]: option },
        })),
      toggleFavoriteName: (name) =>
        set((state) => ({
          favoriteNames: state.favoriteNames.includes(name)
            ? state.favoriteNames.filter((n) => n !== name)
            : [...state.favoriteNames, name],
        })),
      clearExtras: () =>
        set({ hospitalBagChecked: [], birthPlanSelections: {}, favoriteNames: [] }),
    }),
    { name: 'pregnant-ai-extras' }
  )
)
