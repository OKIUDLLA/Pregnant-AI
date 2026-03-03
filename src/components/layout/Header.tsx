import { Link } from 'react-router-dom'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { useMotherStore } from '@/stores/useMotherStore'
import { getTrimesterName } from '@/lib/pregnancyUtils'
import { Baby, Settings } from 'lucide-react'

export function Header() {
  const isOnboarded = useMotherStore((s) => s.isOnboarded)
  const { currentWeek, trimester, progress } = usePregnancyWeek()

  if (!isOnboarded) return null

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-primary-100 dark:border-gray-800">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center">
            <Baby className="w-4 h-4 text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-primary-700 dark:text-primary-300">
              {currentWeek}. týden
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">{getTrimesterName(trimester)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-primary-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{Math.round(progress)}%</span>
          </div>
          <Link
            to="/nastaveni"
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-500 transition-colors"
          >
            <Settings className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
