import { useMemo } from 'react'
import { useMotherStore } from '@/stores/useMotherStore'
import { usePregnancyWeek } from './usePregnancyWeek'

interface WeightRange {
  min: number
  max: number
  totalMin: number
  totalMax: number
  bmiCategory: string
}

export function useWeightRecommendation(): WeightRange {
  const profile = useMotherStore((s) => s.profile)
  const { currentWeek } = usePregnancyWeek()

  return useMemo(() => {
    if (!profile) {
      return { min: 0, max: 0, totalMin: 11.5, totalMax: 16, bmiCategory: 'normální' }
    }

    const heightM = profile.heightCm / 100
    const bmi = profile.prePregnancyWeightKg / (heightM * heightM)

    let totalMin: number, totalMax: number, bmiCategory: string

    if (bmi < 18.5) {
      totalMin = 12.5
      totalMax = 18
      bmiCategory = 'podváha'
    } else if (bmi < 25) {
      totalMin = 11.5
      totalMax = 16
      bmiCategory = 'normální'
    } else if (bmi < 30) {
      totalMin = 7
      totalMax = 11.5
      bmiCategory = 'nadváha'
    } else {
      totalMin = 5
      totalMax = 9
      bmiCategory = 'obezita'
    }

    // Linear interpolation for current week
    const weekFraction = Math.min(currentWeek / 40, 1)
    const min = Math.round(totalMin * weekFraction * 10) / 10
    const max = Math.round(totalMax * weekFraction * 10) / 10

    return { min, max, totalMin, totalMax, bmiCategory }
  }, [profile, currentWeek])
}
