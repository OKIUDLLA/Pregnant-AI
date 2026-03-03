import { useState } from 'react'
import { useRecordsStore } from '@/stores/useRecordsStore'
import { useMotherStore } from '@/stores/useMotherStore'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { useWeightRecommendation } from '@/hooks/useWeightRecommendation'
import { generateId, formatDateShort } from '@/lib/pregnancyUtils'
import { COMMON_SYMPTOMS } from '@/data/symptoms'
import {
  Scale,
  Smile,
  Activity,
  Stethoscope,
  Baby,
  Timer,
  Plus,
  X,
} from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { motion, AnimatePresence } from 'framer-motion'

type Tab = 'weight' | 'mood' | 'symptoms' | 'kicks' | 'contractions' | 'doctor'

const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'weight', label: 'Váha', icon: Scale },
  { id: 'mood', label: 'Nálada', icon: Smile },
  { id: 'symptoms', label: 'Příznaky', icon: Activity },
  { id: 'kicks', label: 'Kopánky', icon: Baby },
  { id: 'contractions', label: 'Kontrakce', icon: Timer },
  { id: 'doctor', label: 'Lékař', icon: Stethoscope },
]

const MOODS = [
  { value: 1 as const, emoji: '😢', label: 'Špatně' },
  { value: 2 as const, emoji: '😔', label: 'Nic moc' },
  { value: 3 as const, emoji: '😐', label: 'Normálně' },
  { value: 4 as const, emoji: '😊', label: 'Dobře' },
  { value: 5 as const, emoji: '😄', label: 'Skvěle' },
]

export function RecordsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('weight')

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 dark:text-gray-100">Záznamy</h2>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === id
                ? 'bg-primary-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-100 dark:border-gray-700'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {activeTab === 'weight' && <WeightTab />}
          {activeTab === 'mood' && <MoodTab />}
          {activeTab === 'symptoms' && <SymptomsTab />}
          {activeTab === 'kicks' && <KicksTab />}
          {activeTab === 'contractions' && <ContractionsTab />}
          {activeTab === 'doctor' && <DoctorTab />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function WeightTab() {
  const [weight, setWeight] = useState('')
  const [showForm, setShowForm] = useState(false)
  const weights = useRecordsStore((s) => s.weights)
  const addWeight = useRecordsStore((s) => s.addWeight)
  const profile = useMotherStore((s) => s.profile)
  const { currentWeek } = usePregnancyWeek()
  const { min: recMin, max: recMax } = useWeightRecommendation()

  const handleAdd = () => {
    if (!weight) return
    addWeight({
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      weightKg: parseFloat(weight),
      week: currentWeek,
    })
    setWeight('')
    setShowForm(false)
  }

  const chartData = weights.map((w) => ({
    week: `${w.week}.t`,
    váha: w.weightKg,
  }))

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 dark:text-gray-100">Váhový tracker</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="p-2 rounded-lg bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>

        {showForm && (
          <div className="flex gap-2 mb-4">
            <input
              type="number"
              step="0.1"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="Vaše váha v kg"
              className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-primary-400 outline-none"
            />
            <button
              onClick={handleAdd}
              disabled={!weight}
              className="px-4 py-2 rounded-lg bg-primary-500 text-white text-sm font-medium disabled:opacity-40"
            >
              Uložit
            </button>
          </div>
        )}

        {profile && (
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            <p>Doporučený přírůstek: <span className="font-medium text-primary-600">{recMin} – {recMax} kg</span></p>
            <p className="text-xs">Výchozí váha: {profile.prePregnancyWeightKg} kg</p>
          </div>
        )}

        {chartData.length > 1 && (
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="week" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={['auto', 'auto']} />
                <Tooltip />
                <Line type="monotone" dataKey="váha" stroke="#ec4899" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* History */}
      {weights.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
          <h4 className="font-medium text-gray-700 mb-2">Historie</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {[...weights].reverse().map((w) => (
              <div key={w.id} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                <div>
                  <span className="text-sm font-medium">{w.weightKg} kg</span>
                  <span className="text-xs text-gray-400 ml-2">{w.week}. týden</span>
                </div>
                <span className="text-xs text-gray-400">{formatDateShort(w.date)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function MoodTab() {
  const [notes, setNotes] = useState('')
  const moods = useRecordsStore((s) => s.moods)
  const addMood = useRecordsStore((s) => s.addMood)
  const { currentWeek } = usePregnancyWeek()

  const handleAdd = (mood: 1 | 2 | 3 | 4 | 5) => {
    addMood({
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      mood,
      notes,
      week: currentWeek,
    })
    setNotes('')
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">Jak se dnes cítíte?</h3>
        <div className="flex justify-around mb-4">
          {MOODS.map(({ value, emoji, label }) => (
            <button
              key={value}
              onClick={() => handleAdd(value)}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <span className="text-3xl">{emoji}</span>
              <span className="text-xs text-gray-500">{label}</span>
            </button>
          ))}
        </div>
        <input
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Poznámka (nepovinné)..."
          className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:border-primary-400 outline-none"
        />
      </div>

      {moods.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
          <h4 className="font-medium text-gray-700 mb-2">Historie nálad</h4>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {[...moods].reverse().map((m) => (
              <div key={m.id} className="flex items-center gap-3 py-1.5 border-b border-gray-50 last:border-0">
                <span className="text-xl">{MOODS.find((mood) => mood.value === m.mood)?.emoji}</span>
                <div className="flex-1">
                  <p className="text-sm text-gray-700">{MOODS.find((mood) => mood.value === m.mood)?.label}</p>
                  {m.notes && <p className="text-xs text-gray-400">{m.notes}</p>}
                </div>
                <span className="text-xs text-gray-400">{formatDateShort(m.date)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function SymptomsTab() {
  const [selected, setSelected] = useState<string[]>([])
  const symptoms = useRecordsStore((s) => s.symptoms)
  const addSymptom = useRecordsStore((s) => s.addSymptom)
  const { currentWeek } = usePregnancyWeek()

  const toggle = (symptom: string) =>
    setSelected((s) =>
      s.includes(symptom) ? s.filter((x) => x !== symptom) : [...s, symptom]
    )

  const handleSave = () => {
    if (selected.length === 0) return
    addSymptom({
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      symptoms: selected,
      week: currentWeek,
    })
    setSelected([])
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-3">Jaké máte příznaky?</h3>
        <div className="flex flex-wrap gap-2 mb-4">
          {COMMON_SYMPTOMS.map((symptom) => (
            <button
              key={symptom}
              onClick={() => toggle(symptom)}
              className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                selected.includes(symptom)
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {symptom}
            </button>
          ))}
        </div>
        {selected.length > 0 && (
          <button
            onClick={handleSave}
            className="w-full py-2 rounded-lg bg-primary-500 text-white text-sm font-medium"
          >
            Uložit příznaky ({selected.length})
          </button>
        )}
      </div>

      {symptoms.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
          <h4 className="font-medium text-gray-700 mb-2">Historie příznaků</h4>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {[...symptoms].reverse().map((s) => (
              <div key={s.id} className="py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-gray-500">{s.week}. týden · {formatDateShort(s.date)}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {s.symptoms.map((sym) => (
                    <span key={sym} className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded text-xs">
                      {sym}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function KicksTab() {
  const [counting, setCounting] = useState(false)
  const [kicks, setKicks] = useState(0)
  const [startTime, setStartTime] = useState<Date | null>(null)
  const kickRecords = useRecordsStore((s) => s.kicks)
  const addKick = useRecordsStore((s) => s.addKick)
  const { currentWeek } = usePregnancyWeek()

  const startCounting = () => {
    setCounting(true)
    setKicks(0)
    setStartTime(new Date())
  }

  const addKickCount = () => setKicks((k) => k + 1)

  const stopCounting = () => {
    if (!startTime) return
    const durationMin = Math.round((Date.now() - startTime.getTime()) / 60000)
    addKick({
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      startTime: startTime.toISOString(),
      kicks,
      durationMinutes: Math.max(1, durationMin),
      week: currentWeek,
    })
    setCounting(false)
    setKicks(0)
    setStartTime(null)
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Počítadlo kopánků</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Od 28. týdne je dobré sledovat pohyby miminka. Zdravé miminko by mělo udělat
          alespoň 10 pohybů za 2 hodiny.
        </p>

        {!counting ? (
          <button
            onClick={startCounting}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium text-lg"
          >
            Začít počítat
          </button>
        ) : (
          <div className="text-center space-y-4">
            <div className="py-6">
              <p className="text-6xl font-bold text-primary-600">{kicks}</p>
              <p className="text-gray-500 mt-1">kopánků</p>
            </div>
            <button
              onClick={addKickCount}
              className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-primary-400 to-primary-600 text-white text-xl font-bold shadow-lg shadow-primary-200 active:scale-95 transition-transform"
            >
              Kop!
            </button>
            <button
              onClick={stopCounting}
              className="w-full py-3 rounded-xl border border-gray-200 text-gray-600 font-medium"
            >
              Ukončit měření
            </button>
          </div>
        )}
      </div>

      {kickRecords.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
          <h4 className="font-medium text-gray-700 mb-2">Historie</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {[...kickRecords].reverse().map((k) => (
              <div key={k.id} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                <div>
                  <span className="text-sm font-medium">{k.kicks} kopánků</span>
                  <span className="text-xs text-gray-400 ml-2">za {k.durationMinutes} min</span>
                </div>
                <span className="text-xs text-gray-400">{formatDateShort(k.date)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ContractionsTab() {
  const [timing, setTiming] = useState(false)
  const [currentStart, setCurrentStart] = useState<Date | null>(null)
  const [contractionsList, setContractionsList] = useState<
    { startTime: string; endTime: string; durationSeconds: number; intensity: 1 | 2 | 3 }[]
  >([])
  const addContraction = useRecordsStore((s) => s.addContraction)

  const startContraction = () => {
    setTiming(true)
    setCurrentStart(new Date())
  }

  const endContraction = (intensity: 1 | 2 | 3) => {
    if (!currentStart) return
    const endTime = new Date()
    const durationSeconds = Math.round((endTime.getTime() - currentStart.getTime()) / 1000)
    setContractionsList((prev) => [
      ...prev,
      {
        startTime: currentStart.toISOString(),
        endTime: endTime.toISOString(),
        durationSeconds,
        intensity,
      },
    ])
    setTiming(false)
    setCurrentStart(null)
  }

  const saveSession = () => {
    if (contractionsList.length === 0) return
    addContraction({
      id: generateId(),
      date: new Date().toISOString().split('T')[0],
      contractions: contractionsList,
    })
    setContractionsList([])
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
        <h3 className="font-bold text-gray-800 dark:text-gray-100 mb-2">Časovač kontrakcí</h3>
        <div className="bg-amber-50 border border-amber-100 rounded-lg p-3 mb-4">
          <p className="text-sm text-amber-700">
            <strong>Pravidlo 5-1-1:</strong> Jeďte do porodnice, když kontrakce přicházejí
            každých <strong>5 minut</strong>, trvají alespoň <strong>1 minutu</strong> a
            toto trvá alespoň <strong>1 hodinu</strong>.
          </p>
        </div>

        {!timing ? (
          <button
            onClick={startContraction}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white font-medium text-lg"
          >
            Začátek kontrakce
          </button>
        ) : (
          <div className="text-center space-y-3">
            <div className="py-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-red-100 flex items-center justify-center animate-pulse">
                <Timer className="w-8 h-8 text-red-500" />
              </div>
              <p className="text-gray-600 mt-2">Kontrakce probíhá...</p>
            </div>
            <p className="text-sm text-gray-500">Jak silná byla?</p>
            <div className="flex gap-2">
              <button onClick={() => endContraction(1)} className="flex-1 py-3 rounded-xl bg-yellow-100 text-yellow-700 font-medium">Mírná</button>
              <button onClick={() => endContraction(2)} className="flex-1 py-3 rounded-xl bg-orange-100 text-orange-700 font-medium">Střední</button>
              <button onClick={() => endContraction(3)} className="flex-1 py-3 rounded-xl bg-red-100 text-red-700 font-medium">Silná</button>
            </div>
          </div>
        )}

        {contractionsList.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Tato session ({contractionsList.length} kontrakcí)</h4>
            <div className="space-y-1">
              {contractionsList.map((c, i) => (
                <div key={i} className="flex items-center justify-between text-sm py-1 border-b border-gray-50">
                  <span>{c.durationSeconds}s</span>
                  <span className={`px-2 py-0.5 rounded text-xs ${
                    c.intensity === 1 ? 'bg-yellow-100 text-yellow-700' :
                    c.intensity === 2 ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {c.intensity === 1 ? 'mírná' : c.intensity === 2 ? 'střední' : 'silná'}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={saveSession}
              className="w-full mt-3 py-2 rounded-lg bg-primary-500 text-white text-sm font-medium"
            >
              Uložit session
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

function DoctorTab() {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'kontrola' as const,
    doctor: '',
    notes: '',
    bloodPressure: '',
    babyHeartRate: '',
  })
  const visits = useRecordsStore((s) => s.doctorVisits)
  const addVisit = useRecordsStore((s) => s.addDoctorVisit)
  const { currentWeek } = usePregnancyWeek()

  const handleSave = () => {
    addVisit({
      id: generateId(),
      ...form,
      week: currentWeek,
    })
    setShowForm(false)
    setForm({
      date: new Date().toISOString().split('T')[0],
      type: 'kontrola',
      doctor: '',
      notes: '',
      bloodPressure: '',
      babyHeartRate: '',
    })
  }

  const visitTypeLabels = {
    kontrola: 'Kontrola',
    ultrazvuk: 'Ultrazvuk',
    odber_krve: 'Odběr krve',
    jine: 'Jiné',
  }

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 dark:text-gray-100">Návštěvy lékaře</h3>
          <button
            onClick={() => setShowForm(!showForm)}
            className="p-2 rounded-lg bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors"
          >
            {showForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          </button>
        </div>

        {showForm && (
          <div className="space-y-3 mb-4">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            />
            <div className="flex gap-2">
              {(Object.entries(visitTypeLabels) as [typeof form.type, string][]).map(([val, label]) => (
                <button
                  key={val}
                  onClick={() => setForm({ ...form, type: val })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                    form.type === val ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={form.doctor}
              onChange={(e) => setForm({ ...form, doctor: e.target.value })}
              placeholder="Jméno lékaře"
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={form.bloodPressure}
                onChange={(e) => setForm({ ...form, bloodPressure: e.target.value })}
                placeholder="Tlak (120/80)"
                className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
              />
              <input
                type="text"
                value={form.babyHeartRate}
                onChange={(e) => setForm({ ...form, babyHeartRate: e.target.value })}
                placeholder="Tep miminka"
                className="px-3 py-2 rounded-lg border border-gray-200 text-sm"
              />
            </div>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Poznámky..."
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm resize-none"
            />
            <button
              onClick={handleSave}
              className="w-full py-2 rounded-lg bg-primary-500 text-white text-sm font-medium"
            >
              Uložit návštěvu
            </button>
          </div>
        )}
      </div>

      {visits.length > 0 && (
        <div className="space-y-3">
          {[...visits].reverse().map((v) => (
            <div key={v.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  v.type === 'ultrazvuk' ? 'bg-purple-100 text-purple-600' :
                  v.type === 'odber_krve' ? 'bg-red-100 text-red-600' :
                  'bg-teal-100 text-teal-600'
                }`}>
                  {visitTypeLabels[v.type]}
                </span>
                <span className="text-xs text-gray-400">{formatDateShort(v.date)} · {v.week}. t.</span>
              </div>
              {v.doctor && <p className="text-sm text-gray-600">Dr. {v.doctor}</p>}
              {v.bloodPressure && <p className="text-xs text-gray-500">Tlak: {v.bloodPressure}</p>}
              {v.babyHeartRate && <p className="text-xs text-gray-500">Tep miminka: {v.babyHeartRate}</p>}
              {v.notes && <p className="text-sm text-gray-600 mt-1">{v.notes}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
