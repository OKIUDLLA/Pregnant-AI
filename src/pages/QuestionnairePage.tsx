import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMotherStore } from '@/stores/useMotherStore'
import type { MotherProfile } from '@/types/mother'
import { HEALTH_CONDITIONS, BLOOD_TYPES } from '@/types/mother'
import { calculateDueDate } from '@/lib/pregnancyUtils'
import { ChevronLeft, ChevronRight, Heart, Baby } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const STEPS = [
  'Termín porodu',
  'Osobní údaje',
  'Zdraví',
  'Těhotenství',
  'Životní styl',
]

const initialProfile: MotherProfile = {
  name: '',
  dueDate: '',
  dateOfBirth: '',
  heightCm: 165,
  prePregnancyWeightKg: 65,
  isFirstPregnancy: true,
  multiplePregnancy: false,
  bloodType: 'Nevím',
  healthConditions: [],
  allergies: [],
  medications: [],
  dietPreference: 'omnivore',
  exerciseLevel: 'light',
  gynecologist: '',
  hospital: '',
}

export function QuestionnairePage() {
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState<MotherProfile>(initialProfile)
  const [dueDateMode, setDueDateMode] = useState<'known' | 'calculate'>('known')
  const [lastPeriod, setLastPeriod] = useState('')
  const navigate = useNavigate()
  const setStoreProfile = useMotherStore((s) => s.setProfile)

  const update = (updates: Partial<MotherProfile>) =>
    setProfile((p) => ({ ...p, ...updates }))

  const toggleCondition = (condition: string) => {
    setProfile((p) => ({
      ...p,
      healthConditions: p.healthConditions.includes(condition)
        ? p.healthConditions.filter((c) => c !== condition)
        : [...p.healthConditions, condition],
    }))
  }

  const canProceed = () => {
    switch (step) {
      case 0: return profile.dueDate !== ''
      case 1: return profile.name !== ''
      default: return true
    }
  }

  const handleFinish = () => {
    setStoreProfile(profile)
    navigate('/')
  }

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1)
    else handleFinish()
  }

  return (
    <div className="min-h-[80dvh] flex flex-col">
      {/* Header */}
      <div className="text-center pt-6 pb-4">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center">
          <Baby className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-primary-800">Pregnant-AI</h1>
        <p className="text-gray-500 mt-1">Váš osobní průvodce těhotenstvím</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-2 mb-6">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === step ? 'w-8 bg-primary-500' : i < step ? 'w-2 bg-primary-300' : 'w-2 bg-gray-200'
            }`}
          />
        ))}
      </div>

      <p className="text-center text-sm text-gray-500 mb-4">
        Krok {step + 1} z {STEPS.length}: <span className="font-medium text-primary-600">{STEPS[step]}</span>
      </p>

      {/* Step content */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-primary-100"
          >
            {step === 0 && (
              <StepDueDate
                profile={profile}
                dueDateMode={dueDateMode}
                lastPeriod={lastPeriod}
                onDueDateModeChange={setDueDateMode}
                onLastPeriodChange={(lp) => {
                  setLastPeriod(lp)
                  if (lp) update({ dueDate: calculateDueDate(lp) })
                }}
                onUpdate={update}
              />
            )}
            {step === 1 && <StepPersonalInfo profile={profile} onUpdate={update} />}
            {step === 2 && (
              <StepHealth
                profile={profile}
                onUpdate={update}
                onToggleCondition={toggleCondition}
              />
            )}
            {step === 3 && <StepPregnancy profile={profile} onUpdate={update} />}
            {step === 4 && <StepLifestyle profile={profile} onUpdate={update} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 mt-6 pb-6">
        {step > 0 && (
          <button
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Zpět
          </button>
        )}
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className="flex-1 flex items-center justify-center gap-1 px-4 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium hover:from-primary-600 hover:to-primary-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {step === STEPS.length - 1 ? (
            <>
              <Heart className="w-4 h-4" /> Začít
            </>
          ) : (
            <>
              Pokračovat <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}

/* Step components */

function StepDueDate({
  profile,
  dueDateMode,
  lastPeriod,
  onDueDateModeChange,
  onLastPeriodChange,
  onUpdate,
}: {
  profile: MotherProfile
  dueDateMode: 'known' | 'calculate'
  lastPeriod: string
  onDueDateModeChange: (mode: 'known' | 'calculate') => void
  onLastPeriodChange: (lp: string) => void
  onUpdate: (u: Partial<MotherProfile>) => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">Kdy se má miminko narodit?</h2>
      <div className="flex gap-2">
        <button
          onClick={() => onDueDateModeChange('known')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            dueDateMode === 'known'
              ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
              : 'bg-gray-50 text-gray-600 border-2 border-transparent'
          }`}
        >
          Znám termín
        </button>
        <button
          onClick={() => onDueDateModeChange('calculate')}
          className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
            dueDateMode === 'calculate'
              ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
              : 'bg-gray-50 text-gray-600 border-2 border-transparent'
          }`}
        >
          Spočítat z menstruace
        </button>
      </div>

      {dueDateMode === 'known' ? (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Předpokládaný termín porodu
          </label>
          <input
            type="date"
            value={profile.dueDate}
            onChange={(e) => onUpdate({ dueDate: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          />
        </div>
      ) : (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            První den poslední menstruace
          </label>
          <input
            type="date"
            value={lastPeriod}
            onChange={(e) => onLastPeriodChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          />
          {profile.dueDate && (
            <p className="mt-2 text-sm text-primary-600">
              Odhadovaný termín porodu: <strong>{profile.dueDate}</strong>
            </p>
          )}
        </div>
      )}
      <p className="text-xs text-gray-400">
        Termín porodu se počítá jako 280 dní (40 týdnů) od prvního dne poslední menstruace.
      </p>
    </div>
  )
}

function StepPersonalInfo({
  profile,
  onUpdate,
}: {
  profile: MotherProfile
  onUpdate: (u: Partial<MotherProfile>) => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">Řekněte nám o sobě</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Jméno</label>
        <input
          type="text"
          value={profile.name}
          onChange={(e) => onUpdate({ name: e.target.value })}
          placeholder="Jak vám máme říkat?"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Datum narození</label>
        <input
          type="date"
          value={profile.dateOfBirth}
          onChange={(e) => onUpdate({ dateOfBirth: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Výška (cm)</label>
          <input
            type="number"
            value={profile.heightCm}
            onChange={(e) => onUpdate({ heightCm: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Váha před těh. (kg)</label>
          <input
            type="number"
            value={profile.prePregnancyWeightKg}
            onChange={(e) => onUpdate({ prePregnancyWeightKg: Number(e.target.value) })}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
          />
        </div>
      </div>
    </div>
  )
}

function StepHealth({
  profile,
  onUpdate,
  onToggleCondition,
}: {
  profile: MotherProfile
  onUpdate: (u: Partial<MotherProfile>) => void
  onToggleCondition: (c: string) => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">Zdravotní stav</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Krevní skupina</label>
        <select
          value={profile.bloodType}
          onChange={(e) => onUpdate({ bloodType: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
        >
          {BLOOD_TYPES.map((bt) => (
            <option key={bt} value={bt}>{bt}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Zdravotní komplikace (pokud máte)
        </label>
        <div className="flex flex-wrap gap-2">
          {HEALTH_CONDITIONS.map((condition) => (
            <button
              key={condition}
              onClick={() => onToggleCondition(condition)}
              className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                profile.healthConditions.includes(condition)
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {condition}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alergie (oddělte čárkou)
        </label>
        <input
          type="text"
          value={profile.allergies.join(', ')}
          onChange={(e) =>
            onUpdate({
              allergies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
            })
          }
          placeholder="např. laktóza, ořechy"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
        />
      </div>
    </div>
  )
}

function StepPregnancy({
  profile,
  onUpdate,
}: {
  profile: MotherProfile
  onUpdate: (u: Partial<MotherProfile>) => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">O vašem těhotenství</h2>
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Je to vaše první těhotenství?
        </label>
        <div className="flex gap-3">
          {[true, false].map((val) => (
            <button
              key={String(val)}
              onClick={() => onUpdate({ isFirstPregnancy: val })}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                profile.isFirstPregnancy === val
                  ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                  : 'bg-gray-50 text-gray-600 border-2 border-transparent'
              }`}
            >
              {val ? 'Ano, první' : 'Ne, už jsem rodila'}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Čekáte dvojčata nebo vícerčata?
        </label>
        <div className="flex gap-3">
          {[false, true].map((val) => (
            <button
              key={String(val)}
              onClick={() => onUpdate({ multiplePregnancy: val })}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-colors ${
                profile.multiplePregnancy === val
                  ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                  : 'bg-gray-50 text-gray-600 border-2 border-transparent'
              }`}
            >
              {val ? 'Ano' : 'Ne, jedno miminko'}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Gynekolog</label>
        <input
          type="text"
          value={profile.gynecologist}
          onChange={(e) => onUpdate({ gynecologist: e.target.value })}
          placeholder="Jméno gynekologa (nepovinné)"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Porodnice</label>
        <input
          type="text"
          value={profile.hospital}
          onChange={(e) => onUpdate({ hospital: e.target.value })}
          placeholder="Kde plánujete rodit? (nepovinné)"
          className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-400 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
        />
      </div>
    </div>
  )
}

function StepLifestyle({
  profile,
  onUpdate,
}: {
  profile: MotherProfile
  onUpdate: (u: Partial<MotherProfile>) => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-gray-800">Životní styl</h2>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Stravovací preference</label>
        <div className="space-y-2">
          {([
            ['omnivore', 'Jím všechno'],
            ['vegetarian', 'Vegetariánka'],
            ['vegan', 'Veganka'],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              onClick={() => onUpdate({ dietPreference: value })}
              className={`w-full py-3 px-4 rounded-xl text-sm font-medium text-left transition-colors ${
                profile.dietPreference === value
                  ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                  : 'bg-gray-50 text-gray-600 border-2 border-transparent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Úroveň pohybu</label>
        <div className="space-y-2">
          {([
            ['none', 'Minimální pohyb'],
            ['light', 'Lehký pohyb (procházky)'],
            ['moderate', 'Střední aktivita (cvičení 2-3x týdně)'],
            ['active', 'Aktivní sportovkyně'],
          ] as const).map(([value, label]) => (
            <button
              key={value}
              onClick={() => onUpdate({ exerciseLevel: value })}
              className={`w-full py-3 px-4 rounded-xl text-sm font-medium text-left transition-colors ${
                profile.exerciseLevel === value
                  ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                  : 'bg-gray-50 text-gray-600 border-2 border-transparent'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
