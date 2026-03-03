import { Link } from 'react-router-dom'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { useMotherStore } from '@/stores/useMotherStore'
import { useRecordsStore } from '@/stores/useRecordsStore'
import { useCalendarStore } from '@/stores/useCalendarStore'
import { weeklyDevelopment } from '@/data/weeklyDevelopment'
import { formatDateCz } from '@/lib/pregnancyUtils'
import {
  Baby,
  Calendar,
  Scale,
  Smile,
  AlertTriangle,
  Gift,
  Timer,
  ChevronRight,
  Camera,
} from 'lucide-react'
import { motion } from 'framer-motion'

export function HomePage() {
  const profile = useMotherStore((s) => s.profile)
  const { currentWeek, daysRemaining, trimester, progress } = usePregnancyWeek()
  const weights = useRecordsStore((s) => s.weights)
  const events = useCalendarStore((s) => s.events)

  const weekData = weeklyDevelopment.find((w) => w.week === currentWeek)
  const lastWeight = weights.length > 0 ? weights[weights.length - 1] : null
  const weightGain = lastWeight && profile
    ? (lastWeight.weightKg - profile.prePregnancyWeightKg).toFixed(1)
    : null

  const upcomingEvents = events
    .filter((e) => !e.completed && new Date(e.date) >= new Date())
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3)

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Dobré ráno'
    if (hour < 18) return 'Dobré odpoledne'
    return 'Dobrý večer'
  }

  return (
    <div className="space-y-4 pb-4">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center pt-2"
      >
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">
          {greeting()}, {profile?.name}!
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Jste v {currentWeek}. týdnu těhotenství
        </p>
      </motion.div>

      {/* Pregnancy timeline */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">1. trimestr</span>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">2. trimestr</span>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">3. trimestr</span>
        </div>
        <div className="relative h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary-300 via-primary-500 to-primary-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
          {/* Trimester markers */}
          <div className="absolute top-0 bottom-0 left-[32.5%] w-px bg-white/50 dark:bg-gray-600" />
          <div className="absolute top-0 bottom-0 left-[65%] w-px bg-white/50 dark:bg-gray-600" />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-400 dark:text-gray-500">1. týden</span>
          <span className="text-xs font-medium text-primary-600 dark:text-primary-400">
            {currentWeek}. týden · {Math.round(progress)}%
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">40. týden</span>
        </div>
      </motion.div>

      {/* Baby card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Link
          to="/vyvoj"
          className="block bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl p-5 text-white shadow-lg shadow-primary-200 dark:shadow-none"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <p className="text-primary-100 text-sm">Vaše miminko</p>
              <p className="text-3xl mt-1">{weekData?.baby.sizeEmoji}</p>
              <p className="font-bold text-lg mt-1">
                Velikost: {weekData?.baby.sizeComparison}
              </p>
              {weekData?.baby.sizeMm && (
                <p className="text-primary-100 text-sm mt-1">
                  {weekData.baby.sizeMm >= 100
                    ? `${(weekData.baby.sizeMm / 10).toFixed(0)} cm`
                    : `${weekData.baby.sizeMm} mm`}
                  {weekData.baby.weightG && ` · ${weekData.baby.weightG >= 1000 ? `${(weekData.baby.weightG / 1000).toFixed(1)} kg` : `${weekData.baby.weightG} g`}`}
                </p>
              )}
            </div>
            <div className="text-right">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-2xl font-bold">{currentWeek}</span>
              </div>
              <p className="text-xs text-primary-100 mt-1">týden</p>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3 text-primary-100 text-sm">
            <span>Více o vývoji</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </Link>
      </motion.div>

      {/* Countdown + stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-3 gap-3"
      >
        <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center shadow-sm border border-primary-100 dark:border-gray-700">
          <Calendar className="w-5 h-5 text-primary-500 mx-auto" />
          <p className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-1">{daysRemaining}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">dní zbývá</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center shadow-sm border border-primary-100 dark:border-gray-700">
          <Scale className="w-5 h-5 text-primary-500 mx-auto" />
          <p className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-1">
            {weightGain ? `${weightGain} kg` : '—'}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">přibráno</p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-3 text-center shadow-sm border border-primary-100 dark:border-gray-700">
          <Baby className="w-5 h-5 text-primary-500 mx-auto" />
          <p className="text-lg font-bold text-gray-800 dark:text-gray-100 mt-1">{trimester}.</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">trimestr</p>
        </div>
      </motion.div>

      {/* This week tip */}
      {weekData && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700"
        >
          <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Tip pro tento týden</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {weekData.mother.tips[0]}
          </p>
          {weekData.medicalNotes.tests.length > 0 && (
            <div className="mt-3 p-2 bg-teal-50 dark:bg-teal-900/20 rounded-lg">
              <p className="text-xs font-medium text-teal-500 dark:text-teal-400">
                Doporučené vyšetření: {weekData.medicalNotes.tests[0]}
              </p>
            </div>
          )}
        </motion.div>
      )}

      {/* Upcoming events */}
      {upcomingEvents.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 dark:text-gray-100">Nadcházející události</h3>
            <Link to="/kalendar" className="text-xs text-primary-500 dark:text-primary-400">Vše</Link>
          </div>
          <div className="space-y-2">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <Calendar className="w-4 h-4 text-primary-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{event.title}</p>
                  <p className="text-xs text-gray-400 dark:text-gray-500">{formatDateCz(event.date)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">Rychlé akce</h3>
        <div className="grid grid-cols-2 gap-3">
          <QuickAction to="/zaznamy" icon={Scale} label="Zapsat váhu" color="bg-blue-50 dark:bg-blue-900/20 text-blue-500" />
          <QuickAction to="/zaznamy" icon={Smile} label="Zapsat náladu" color="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-500" />
          <QuickAction to="/upozorneni" icon={AlertTriangle} label="Upozornění" color="bg-amber-50 dark:bg-amber-900/20 text-amber-500" />
          <QuickAction to="/kalendar" icon={Calendar} label="Kalendář" color="bg-green-50 dark:bg-green-900/20 text-green-500" />
          <QuickAction to="/fotodenik" icon={Camera} label="Foto deník" color="bg-purple-50 dark:bg-purple-900/20 text-purple-500" />
          <QuickAction to="/extras" icon={Gift} label="Bonusy" color="bg-pink-50 dark:bg-pink-900/20 text-pink-500" />
        </div>
      </motion.div>

      {/* Due date */}
      {profile?.dueDate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-accent-100 to-primary-100 dark:from-accent-500/20 dark:to-primary-500/20 rounded-xl p-4 text-center"
        >
          <Timer className="w-6 h-6 text-accent-500 mx-auto mb-1" />
          <p className="text-sm text-gray-600 dark:text-gray-300">Termín porodu</p>
          <p className="text-lg font-bold text-gray-800 dark:text-gray-100">
            {formatDateCz(profile.dueDate)}
          </p>
        </motion.div>
      )}
    </div>
  )
}

function QuickAction({
  to,
  icon: Icon,
  label,
  color,
}: {
  to: string
  icon: React.ComponentType<{ className?: string }>
  label: string
  color: string
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-primary-100 dark:border-gray-700 hover:shadow-md transition-shadow"
    >
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{label}</span>
    </Link>
  )
}
