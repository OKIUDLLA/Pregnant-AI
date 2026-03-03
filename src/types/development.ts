export interface WeeklyDevelopmentData {
  week: number
  trimester: 1 | 2 | 3
  baby: {
    sizeMm: number | null
    weightG: number | null
    sizeComparison: string
    sizeEmoji: string
    milestones: string[]
    description: string
  }
  mother: {
    physicalChanges: string[]
    commonSymptoms: string[]
    tips: string[]
    description: string
  }
  medicalNotes: {
    tests: string[]
    doctorVisitRecommended: boolean
  }
}
