export interface WeightRecord {
  id: string
  date: string
  weightKg: number
  week: number
}

export interface MoodRecord {
  id: string
  date: string
  mood: 1 | 2 | 3 | 4 | 5
  notes: string
  week: number
}

export interface SymptomRecord {
  id: string
  date: string
  symptoms: string[]
  week: number
}

export interface DoctorVisit {
  id: string
  date: string
  type: 'kontrola' | 'ultrazvuk' | 'odber_krve' | 'jine'
  doctor: string
  notes: string
  bloodPressure: string
  babyHeartRate: string
  week: number
}

export interface KickRecord {
  id: string
  date: string
  startTime: string
  kicks: number
  durationMinutes: number
  week: number
}

export interface ContractionRecord {
  id: string
  date: string
  contractions: {
    startTime: string
    endTime: string
    durationSeconds: number
    intensity: 1 | 2 | 3
  }[]
}
