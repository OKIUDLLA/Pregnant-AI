import { useState } from 'react'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { dietRecommendations } from '@/data/dietRecommendations'
import { getTrimesterName } from '@/lib/pregnancyUtils'
import { Check, X, Flame, Apple, AlertCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type View = 'nutrients' | 'recommended' | 'avoid' | 'mealplan'

export function DietPage() {
  const { trimester } = usePregnancyWeek()
  const [selectedTrimester, setSelectedTrimester] = useState(trimester)
  const [view, setView] = useState<View>('nutrients')

  const data = dietRecommendations.find((d) => d.trimester === selectedTrimester)

  if (!data) return null

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-bold text-gray-800">Jídelníček</h2>

      {/* Trimester selector */}
      <div className="flex gap-2">
        {([1, 2, 3] as const).map((t) => (
          <button
            key={t}
            onClick={() => setSelectedTrimester(t)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
              selectedTrimester === t
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            {getTrimesterName(t)}
          </button>
        ))}
      </div>

      {/* Calorie info */}
      <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-xl p-4 border border-orange-100">
        <div className="flex items-center gap-2 mb-1">
          <Flame className="w-5 h-5 text-orange-500" />
          <span className="font-bold text-gray-800">Kalorický příjem</span>
        </div>
        <p className="text-sm text-gray-600">
          V {getTrimesterName(selectedTrimester).toLowerCase()}u potřebujete navíc přibližně{' '}
          <strong>{data.calorieIncrease} kcal</strong> denně oproti období před těhotenstvím.
        </p>
      </div>

      {/* View tabs */}
      <div className="flex gap-1 overflow-x-auto">
        {([
          { id: 'nutrients' as const, label: 'Živiny' },
          { id: 'recommended' as const, label: 'Doporučené' },
          { id: 'avoid' as const, label: 'Vyhnout se' },
          { id: 'mealplan' as const, label: 'Jídelníček' },
        ]).map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              view === id
                ? 'bg-primary-500 text-white'
                : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="space-y-3"
        >
          {view === 'nutrients' && data.keyNutrients.map((nutrient, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-gray-800">{nutrient.name}</h4>
                <span className="px-2 py-0.5 bg-primary-50 text-primary-600 rounded-full text-xs font-medium">
                  {nutrient.dailyAmount}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{nutrient.importance}</p>
              <div className="flex flex-wrap gap-1">
                {nutrient.sources.map((source, j) => (
                  <span key={j} className="px-2 py-0.5 bg-green-50 text-green-600 rounded text-xs">
                    {source}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {view === 'recommended' && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
              <div className="flex items-center gap-2 mb-3">
                <Check className="w-5 h-5 text-green-500" />
                <h3 className="font-bold text-gray-800">Doporučené potraviny</h3>
              </div>
              <div className="space-y-2">
                {data.recommendedFoods.map((food, i) => (
                  <div key={i} className="flex items-start gap-2 py-1.5 border-b border-gray-50 last:border-0">
                    <Apple className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">{food.name}</p>
                      <p className="text-xs text-gray-500">{food.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'avoid' && (
            <div className="bg-white rounded-xl p-4 shadow-sm border border-red-100">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <h3 className="font-bold text-gray-800">Čemu se vyhnout</h3>
              </div>
              <div className="space-y-2">
                {data.avoidFoods.map((food, i) => (
                  <div key={i} className="flex items-start gap-2 py-1.5 border-b border-gray-50 last:border-0">
                    <X className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">{food.name}</p>
                      <p className="text-xs text-gray-500">{food.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'mealplan' && data.sampleMealPlan.map((day, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
              <h4 className="font-bold text-gray-800 mb-3">{day.day}</h4>
              <div className="space-y-2">
                {day.meals.map((meal, j) => (
                  <div key={j} className="flex items-start gap-3 py-1">
                    <span className="text-xs font-medium text-primary-500 w-24 flex-shrink-0 capitalize">
                      {meal.type}
                    </span>
                    <p className="text-sm text-gray-600">{meal.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Tips */}
      {data.tips.length > 0 && (
        <div className="bg-primary-50 rounded-xl p-4 border border-primary-100">
          <h4 className="font-bold text-primary-800 mb-2">Tipy pro výživu</h4>
          <div className="space-y-1">
            {data.tips.map((tip, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-primary-400">✦</span>
                <p className="text-sm text-primary-700">{tip}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
