import { format, parseISO, addDays } from 'date-fns'
import { cs } from 'date-fns/locale'

export function formatDateCz(dateStr: string): string {
  return format(parseISO(dateStr), 'd. MMMM yyyy', { locale: cs })
}

export function formatDateShort(dateStr: string): string {
  return format(parseISO(dateStr), 'd. M. yyyy', { locale: cs })
}

export function calculateDueDate(lastPeriodDate: string): string {
  const lmp = parseISO(lastPeriodDate)
  const dueDate = addDays(lmp, 280)
  return dueDate.toISOString().split('T')[0]
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

export function getTrimesterName(trimester: 1 | 2 | 3): string {
  const names = {
    1: '1. trimestr',
    2: '2. trimestr',
    3: '3. trimestr',
  }
  return names[trimester]
}

export function getWeekRangeForTrimester(trimester: 1 | 2 | 3): [number, number] {
  const ranges: Record<number, [number, number]> = {
    1: [1, 13],
    2: [14, 26],
    3: [27, 40],
  }
  return ranges[trimester]
}
