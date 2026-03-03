import { useState } from 'react'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { weeklyDevelopment } from '@/data/weeklyDevelopment'
import { getTrimesterName } from '@/lib/pregnancyUtils'
import { ChevronLeft, ChevronRight, Baby, Heart, Stethoscope } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function DevelopmentPage() {
  const { currentWeek } = usePregnancyWeek()
  const [selectedWeek, setSelectedWeek] = useState(currentWeek)

  const weekData = weeklyDevelopment.find((w) => w.week === selectedWeek)
  const isCurrentWeek = selectedWeek === currentWeek

  const prevWeek = () => setSelectedWeek((w) => Math.max(1, w - 1))
  const nextWeek = () => setSelectedWeek((w) => Math.min(40, w + 1))

  if (!weekData) {
    return (
      <div className="text-center py-12">
        <Baby className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500">Data pro tento týden nejsou k dispozici</p>
      </div>
    )
  }

  return (
    <div className="space-y-4 pb-4">
      {/* Week selector */}
      <div className="flex items-center justify-between bg-white rounded-xl p-3 shadow-sm border border-primary-100">
        <button
          onClick={prevWeek}
          disabled={selectedWeek <= 1}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="text-center">
          <h2 className="text-lg font-bold text-gray-800">{selectedWeek}. týden</h2>
          <p className="text-xs text-gray-500">
            {getTrimesterName(weekData.trimester)}
            {isCurrentWeek && (
              <span className="ml-1 text-primary-500 font-medium">· aktuální</span>
            )}
          </p>
        </div>
        <button
          onClick={nextWeek}
          disabled={selectedWeek >= 40}
          className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Week quick nav */}
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-hide">
        {weeklyDevelopment.map((w) => (
          <button
            key={w.week}
            onClick={() => setSelectedWeek(w.week)}
            className={`flex-shrink-0 w-8 h-8 rounded-full text-xs font-medium transition-colors ${
              w.week === selectedWeek
                ? 'bg-primary-500 text-white'
                : w.week === currentWeek
                  ? 'bg-primary-100 text-primary-600'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {w.week}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedWeek}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.15 }}
          className="space-y-4"
        >
          {/* Baby size card */}
          <div className="bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl p-5 text-white shadow-lg shadow-primary-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Vaše miminko</p>
                <p className="text-5xl mt-2">{weekData.baby.sizeEmoji}</p>
                <p className="font-bold text-lg mt-2">
                  Jako {weekData.baby.sizeComparison}
                </p>
              </div>
              <div className="text-right space-y-1">
                {weekData.baby.sizeMm && (
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-xs text-primary-100">Délka</p>
                    <p className="font-bold">
                      {weekData.baby.sizeMm >= 100
                        ? `${(weekData.baby.sizeMm / 10).toFixed(0)} cm`
                        : `${weekData.baby.sizeMm} mm`}
                    </p>
                  </div>
                )}
                {weekData.baby.weightG && (
                  <div className="bg-white/20 rounded-lg px-3 py-1">
                    <p className="text-xs text-primary-100">Váha</p>
                    <p className="font-bold">
                      {weekData.baby.weightG >= 1000
                        ? `${(weekData.baby.weightG / 1000).toFixed(1)} kg`
                        : `${weekData.baby.weightG} g`}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Baby description */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
            <div className="flex items-center gap-2 mb-3">
              <Baby className="w-5 h-5 text-primary-500" />
              <h3 className="font-bold text-gray-800">Vývoj miminka</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">{weekData.baby.description}</p>
            <div className="space-y-2">
              {weekData.baby.milestones.map((milestone, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{milestone}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mother changes */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-5 h-5 text-pink-500" />
              <h3 className="font-bold text-gray-800">Jak se cítíte</h3>
            </div>
            <p className="text-sm text-gray-600 mb-3">{weekData.mother.description}</p>

            {weekData.mother.physicalChanges.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-500 uppercase mb-1">Fyzické změny</p>
                <div className="flex flex-wrap gap-1.5">
                  {weekData.mother.physicalChanges.map((change, i) => (
                    <span key={i} className="px-2 py-1 bg-pink-50 text-pink-600 rounded-md text-xs">
                      {change}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {weekData.mother.commonSymptoms.length > 0 && (
              <div className="mb-3">
                <p className="text-xs font-medium text-gray-500 uppercase mb-1">Možné příznaky</p>
                <div className="flex flex-wrap gap-1.5">
                  {weekData.mother.commonSymptoms.map((symptom, i) => (
                    <span key={i} className="px-2 py-1 bg-amber-50 text-amber-600 rounded-md text-xs">
                      {symptom}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {weekData.mother.tips.length > 0 && (
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase mb-1">Tipy</p>
                <div className="space-y-1">
                  {weekData.mother.tips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-primary-400">✦</span>
                      <p className="text-sm text-gray-600">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Medical notes */}
          {(weekData.medicalNotes.tests.length > 0 || weekData.medicalNotes.doctorVisitRecommended) && (
            <div className="bg-teal-50 rounded-xl p-4 border border-teal-100">
              <div className="flex items-center gap-2 mb-3">
                <Stethoscope className="w-5 h-5 text-teal-500" />
                <h3 className="font-bold text-teal-800">Lékařské poznámky</h3>
              </div>
              {weekData.medicalNotes.doctorVisitRecommended && (
                <p className="text-sm text-teal-700 mb-2">
                  V tomto týdnu je doporučena návštěva lékaře.
                </p>
              )}
              {weekData.medicalNotes.tests.map((test, i) => (
                <div key={i} className="flex items-start gap-2 mt-1">
                  <div className="w-2 h-2 rounded-full bg-teal-400 mt-1.5 flex-shrink-0" />
                  <p className="text-sm text-teal-700">{test}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
