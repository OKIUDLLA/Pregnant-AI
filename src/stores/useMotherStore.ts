import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { MotherProfile } from '@/types/mother'

interface MotherState {
  profile: MotherProfile | null
  isOnboarded: boolean
  setProfile: (profile: MotherProfile) => void
  updateProfile: (updates: Partial<MotherProfile>) => void
  clearProfile: () => void
}

export const useMotherStore = create<MotherState>()(
  persist(
    (set) => ({
      profile: null,
      isOnboarded: false,
      setProfile: (profile) => set({ profile, isOnboarded: true }),
      updateProfile: (updates) =>
        set((state) => ({
          profile: state.profile ? { ...state.profile, ...updates } : null,
        })),
      clearProfile: () => set({ profile: null, isOnboarded: false }),
    }),
    { name: 'pregnant-ai-mother' }
  )
)
