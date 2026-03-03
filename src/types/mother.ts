export interface MotherProfile {
  name: string
  dueDate: string
  dateOfBirth: string
  heightCm: number
  prePregnancyWeightKg: number
  isFirstPregnancy: boolean
  multiplePregnancy: boolean
  bloodType: string
  healthConditions: string[]
  allergies: string[]
  medications: string[]
  dietPreference: 'omnivore' | 'vegetarian' | 'vegan'
  exerciseLevel: 'none' | 'light' | 'moderate' | 'active'
  gynecologist: string
  hospital: string
}

export const HEALTH_CONDITIONS = [
  'Diabetes',
  'Gestační diabetes',
  'Hypertenze',
  'Anémie',
  'Epilepsie',
  'Astma',
  'Onemocnění štítné žlázy',
  'Srdeční onemocnění',
  'Autoimunitní onemocnění',
  'Deprese/úzkosti',
] as const

export const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', '0+', '0-', 'Nevím'] as const
