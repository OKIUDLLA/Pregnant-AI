import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type {
  WeightRecord,
  MoodRecord,
  SymptomRecord,
  DoctorVisit,
  KickRecord,
  ContractionRecord,
} from '@/types/records'

interface RecordsState {
  weights: WeightRecord[]
  moods: MoodRecord[]
  symptoms: SymptomRecord[]
  doctorVisits: DoctorVisit[]
  kicks: KickRecord[]
  contractions: ContractionRecord[]
  addWeight: (record: WeightRecord) => void
  addMood: (record: MoodRecord) => void
  addSymptom: (record: SymptomRecord) => void
  addDoctorVisit: (record: DoctorVisit) => void
  addKick: (record: KickRecord) => void
  addContraction: (record: ContractionRecord) => void
  deleteRecord: (type: string, id: string) => void
}

export const useRecordsStore = create<RecordsState>()(
  persist(
    (set) => ({
      weights: [],
      moods: [],
      symptoms: [],
      doctorVisits: [],
      kicks: [],
      contractions: [],
      addWeight: (record) =>
        set((state) => ({ weights: [...state.weights, record] })),
      addMood: (record) =>
        set((state) => ({ moods: [...state.moods, record] })),
      addSymptom: (record) =>
        set((state) => ({ symptoms: [...state.symptoms, record] })),
      addDoctorVisit: (record) =>
        set((state) => ({ doctorVisits: [...state.doctorVisits, record] })),
      addKick: (record) =>
        set((state) => ({ kicks: [...state.kicks, record] })),
      addContraction: (record) =>
        set((state) => ({ contractions: [...state.contractions, record] })),
      deleteRecord: (type, id) =>
        set((state) => {
          const key = type as keyof Pick<
            RecordsState,
            'weights' | 'moods' | 'symptoms' | 'doctorVisits' | 'kicks' | 'contractions'
          >
          return {
            [key]: (state[key] as Array<{ id: string }>).filter((r) => r.id !== id),
          }
        }),
    }),
    { name: 'pregnant-ai-records' }
  )
)
