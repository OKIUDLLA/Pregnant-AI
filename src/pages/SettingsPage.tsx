import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMotherStore } from '@/stores/useMotherStore'
import { useRecordsStore } from '@/stores/useRecordsStore'
import { useCalendarStore } from '@/stores/useCalendarStore'
import { useChatStore } from '@/stores/useChatStore'
import { useExtrasStore } from '@/stores/useExtrasStore'
import { useAppStore } from '@/stores/useAppStore'
import { useToast } from '@/hooks/useToast'
import {
  Download,
  Upload,
  Trash2,
  User,
  Database,
  Info,
  ChevronRight,
  AlertTriangle,
  Moon,
  Sun,
} from 'lucide-react'
import { motion } from 'framer-motion'

export function SettingsPage() {
  const profile = useMotherStore((s) => s.profile)
  const clearProfile = useMotherStore((s) => s.clearProfile)
  const weights = useRecordsStore((s) => s.weights)
  const moods = useRecordsStore((s) => s.moods)
  const symptoms = useRecordsStore((s) => s.symptoms)
  const doctorVisits = useRecordsStore((s) => s.doctorVisits)
  const kicks = useRecordsStore((s) => s.kicks)
  const contractions = useRecordsStore((s) => s.contractions)
  const events = useCalendarStore((s) => s.events)
  const chatMessages = useChatStore((s) => s.messages)
  const darkMode = useAppStore((s) => s.darkMode)
  const toggleDarkMode = useAppStore((s) => s.toggleDarkMode)
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleteStep, setDeleteStep] = useState(0)

  const totalRecords =
    weights.length +
    moods.length +
    symptoms.length +
    doctorVisits.length +
    kicks.length +
    contractions.length

  const handleExport = () => {
    const data = {
      version: 1,
      exportDate: new Date().toISOString(),
      profile: useMotherStore.getState().profile,
      records: {
        weights: useRecordsStore.getState().weights,
        moods: useRecordsStore.getState().moods,
        symptoms: useRecordsStore.getState().symptoms,
        doctorVisits: useRecordsStore.getState().doctorVisits,
        kicks: useRecordsStore.getState().kicks,
        contractions: useRecordsStore.getState().contractions,
      },
      calendar: useCalendarStore.getState().events,
      extras: {
        hospitalBagChecked: useExtrasStore.getState().hospitalBagChecked,
        birthPlanSelections: useExtrasStore.getState().birthPlanSelections,
        favoriteNames: useExtrasStore.getState().favoriteNames,
      },
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `pregnant-ai-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    showToast('Data byla exportována')
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (!file) return

      const reader = new FileReader()
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string)

          if (!data.version || !data.profile) {
            showToast('Neplatný soubor zálohy', 'error')
            return
          }

          if (data.profile) {
            useMotherStore.getState().setProfile(data.profile)
          }
          if (data.records) {
            const store = useRecordsStore.getState()
            data.records.weights?.forEach((r: Parameters<typeof store.addWeight>[0]) => store.addWeight(r))
            data.records.moods?.forEach((r: Parameters<typeof store.addMood>[0]) => store.addMood(r))
            data.records.symptoms?.forEach((r: Parameters<typeof store.addSymptom>[0]) => store.addSymptom(r))
            data.records.doctorVisits?.forEach((r: Parameters<typeof store.addDoctorVisit>[0]) => store.addDoctorVisit(r))
            data.records.kicks?.forEach((r: Parameters<typeof store.addKick>[0]) => store.addKick(r))
            data.records.contractions?.forEach((r: Parameters<typeof store.addContraction>[0]) => store.addContraction(r))
          }
          if (data.calendar) {
            const store = useCalendarStore.getState()
            data.calendar.forEach((e: Parameters<typeof store.addEvent>[0]) => store.addEvent(e))
          }
          if (data.extras) {
            const store = useExtrasStore.getState()
            data.extras.hospitalBagChecked?.forEach((item: string) => {
              if (!store.hospitalBagChecked.includes(item)) store.toggleBagItem(item)
            })
            if (data.extras.birthPlanSelections) {
              Object.entries(data.extras.birthPlanSelections).forEach(([k, v]) => {
                store.setBirthPlanSelection(k, v as string)
              })
            }
            data.extras.favoriteNames?.forEach((name: string) => {
              if (!store.favoriteNames.includes(name)) store.toggleFavoriteName(name)
            })
          }

          showToast('Data byla úspěšně importována')
        } catch {
          showToast('Chyba při importu dat', 'error')
        }
      }
      reader.readAsText(file)
    }
    input.click()
  }

  const handleDeleteAll = () => {
    if (deleteStep < 2) {
      setDeleteStep(deleteStep + 1)
      return
    }

    clearProfile()
    const recordsStore = useRecordsStore.getState()
    ;['weights', 'moods', 'symptoms', 'doctorVisits', 'kicks', 'contractions'].forEach((key) => {
      const records = recordsStore[key as keyof typeof recordsStore] as Array<{ id: string }>
      records.forEach((r) => recordsStore.deleteRecord(key, r.id))
    })
    useChatStore.getState().clearHistory()
    useExtrasStore.getState().clearExtras()
    useAppStore.getState().setActiveWeek(null)

    setShowDeleteConfirm(false)
    setDeleteStep(0)
    showToast('Všechna data byla smazána', 'info')
    navigate('/dotaznik')
  }

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Nastavení</h2>

      {/* Profile summary */}
      {profile && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900 flex items-center justify-center">
              <User className="w-6 h-6 text-primary-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 dark:text-gray-100">{profile.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {profile.isFirstPregnancy ? 'První těhotenství' : 'Opakované těhotenství'}
              </p>
            </div>
            <button
              onClick={() => navigate('/dotaznik')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Appearance */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-primary-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="p-4">
          <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">Vzhled</h3>
          <button
            onClick={toggleDarkMode}
            className="w-full flex items-center justify-between py-2"
          >
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon className="w-5 h-5 text-indigo-500" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {darkMode ? 'Tmavý režim' : 'Světlý režim'}
              </span>
            </div>
            <div
              className={`w-11 h-6 rounded-full transition-colors relative ${
                darkMode ? 'bg-primary-500' : 'bg-gray-300'
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  darkMode ? 'translate-x-5.5' : 'translate-x-0.5'
                }`}
              />
            </div>
          </button>
        </div>
      </motion.div>

      {/* Data stats */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-primary-100 dark:border-gray-700 overflow-hidden"
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Database className="w-5 h-5 text-primary-500" />
            <h3 className="font-bold text-gray-800 dark:text-gray-100">Vaše data</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <DataStat label="Záznamy váhy" count={weights.length} />
            <DataStat label="Záznamy nálad" count={moods.length} />
            <DataStat label="Příznaky" count={symptoms.length} />
            <DataStat label="Návštěvy lékaře" count={doctorVisits.length} />
            <DataStat label="Kopánky" count={kicks.length} />
            <DataStat label="Kontrakce" count={contractions.length} />
            <DataStat label="Události" count={events.length} />
            <DataStat label="Chat zprávy" count={chatMessages.length} />
          </div>
          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Celkem: <span className="font-bold text-primary-600">{totalRecords + events.length + chatMessages.length}</span> záznamů
            </p>
          </div>
        </div>
      </motion.div>

      {/* Export/Import */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-2"
      >
        <button
          onClick={handleExport}
          className="w-full flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-green-50 dark:bg-green-900/30 flex items-center justify-center">
            <Download className="w-5 h-5 text-green-500" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Exportovat data</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Stáhne zálohu ve formátu JSON</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>

        <button
          onClick={handleImport}
          className="w-full flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
            <Upload className="w-5 h-5 text-blue-500" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">Importovat data</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Načte data ze záložního souboru</p>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </button>
      </motion.div>

      {/* Delete data */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="w-full flex items-center gap-3 bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-red-100 dark:border-red-900/30 hover:shadow-md transition-shadow"
          >
            <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-900/30 flex items-center justify-center">
              <Trash2 className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-red-600 dark:text-red-400">Smazat všechna data</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Trvale vymaže všechna uložená data</p>
            </div>
          </button>
        ) : (
          <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-200 dark:border-red-800">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-500" />
              <h4 className="font-bold text-red-700 dark:text-red-400">
                {deleteStep === 0
                  ? 'Opravdu chcete smazat data?'
                  : deleteStep === 1
                    ? 'Jste si jistá? Tato akce je nevratná!'
                    : 'Poslední šance! Opravdu smazat VŠE?'}
              </h4>
            </div>
            <p className="text-sm text-red-600 dark:text-red-300 mb-4">
              Bude smazáno {totalRecords + events.length + chatMessages.length} záznamů, váš profil a všechna nastavení.
              {deleteStep < 2 && ' Doporučujeme nejdříve data exportovat.'}
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false)
                  setDeleteStep(0)
                }}
                className="flex-1 py-2 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 text-sm font-medium"
              >
                Zrušit
              </button>
              <button
                onClick={handleDeleteAll}
                className="flex-1 py-2 rounded-lg bg-red-500 text-white text-sm font-medium"
              >
                {deleteStep < 2 ? 'Ano, smazat' : 'SMAZAT VŠE'}
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* App info */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700"
      >
        <div className="flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-primary-500" />
          <h3 className="font-bold text-gray-800 dark:text-gray-100">O aplikaci</h3>
        </div>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex justify-between">
            <span>Verze</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>Data uložena</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">Lokálně v prohlížeči</span>
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
          Pregnant AI je aplikace pro sledování těhotenství. Nenahrazuje odbornou lékařskou péči. Při jakýchkoliv zdravotních potížích kontaktujte svého lékaře.
        </p>
      </motion.div>
    </div>
  )
}

function DataStat({ label, count }: { label: string; count: number }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-2 text-center">
      <p className="text-lg font-bold text-primary-600 dark:text-primary-400">{count}</p>
      <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  )
}
