import { useMemo } from 'react'
import { differenceInDays, parseISO } from 'date-fns'
import { useMotherStore } from '@/stores/useMotherStore'
import { useAppStore } from '@/stores/useAppStore'

export function usePregnancyWeek() {
  const profile = useMotherStore((s) => s.profile)
  const activeWeekOverride = useAppStore((s) => s.activeWeekOverride)

  return useMemo(() => {
    if (!profile?.dueDate) {
      return {
        currentWeek: 0,
        currentDay: 0,
        daysRemaining: 0,
        totalDays: 280,
        progress: 0,
        trimester: 1 as const,
      }
    }

    const dueDate = parseISO(profile.dueDate)
    const today = new Date()
    const conceptionDate = new Date(dueDate)
    conceptionDate.setDate(conceptionDate.getDate() - 280)

    const daysSinceConception = differenceInDays(today, conceptionDate)
    const calculatedWeek = Math.floor(daysSinceConception / 7)
    const currentWeek = activeWeekOverride ?? Math.max(1, Math.min(42, calculatedWeek))
    const currentDay = daysSinceConception % 7

    const daysRemaining = Math.max(0, differenceInDays(dueDate, today))
    const daysElapsed = 280 - daysRemaining
    const progress = Math.min(100, Math.max(0, (daysElapsed / 280) * 100))

    const trimester: 1 | 2 | 3 =
      currentWeek <= 13 ? 1 : currentWeek <= 26 ? 2 : 3

    return {
      currentWeek,
      currentDay,
      daysRemaining,
      totalDays: 280,
      progress,
      trimester,
    }
  }, [profile?.dueDate, activeWeekOverride])
}
