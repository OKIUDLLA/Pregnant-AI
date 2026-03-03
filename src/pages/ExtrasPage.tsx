import { useState } from 'react'
import { hospitalBagItems } from '@/data/hospitalBag'
import { birthPlanOptions } from '@/data/birthPlanOptions'
import { babyNames } from '@/data/babyNames'
import { useExtrasStore } from '@/stores/useExtrasStore'
import { useToast } from '@/hooks/useToast'
import { Package, FileText, Heart, ChevronDown, ChevronUp, Check, Share2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Section = 'bag' | 'birth' | 'names'

export function ExtrasPage() {
  const [activeSection, setActiveSection] = useState<Section>('bag')

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Bonusy</h2>

      <div className="flex gap-2">
        {([
          { id: 'bag' as const, label: 'Do porodnice', icon: Package },
          { id: 'birth' as const, label: 'Porodní plán', icon: FileText },
          { id: 'names' as const, label: 'Jména', icon: Heart },
        ]).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveSection(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeSection === id
                ? 'bg-primary-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700'
            }`}
          >
            <Icon className="w-5 h-5" />
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          {activeSection === 'bag' && <HospitalBag />}
          {activeSection === 'birth' && <BirthPlan />}
          {activeSection === 'names' && <BabyNames />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function HospitalBag() {
  const checked = useExtrasStore((s) => s.hospitalBagChecked)
  const toggleBagItem = useExtrasStore((s) => s.toggleBagItem)
  const { showToast } = useToast()

  const checkedSet = new Set(checked)
  const totalItems = hospitalBagItems.reduce((sum, cat) => sum + cat.items.length, 0)
  const checkedCount = checked.length
  const progress = totalItems > 0 ? Math.round((checkedCount / totalItems) * 100) : 0

  return (
    <div className="space-y-4">
      <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-primary-700 dark:text-primary-300">Zabaleno</span>
          <span className="text-sm font-bold text-primary-600 dark:text-primary-400">{checkedCount} / {totalItems}</span>
        </div>
        <div className="w-full h-2 bg-primary-100 dark:bg-primary-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-400 to-primary-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        {progress === 100 && (
          <p className="text-xs text-primary-500 mt-1 font-medium">Vše zabaleno! Jste připravená!</p>
        )}
      </div>

      {hospitalBagItems.map((category) => (
        <CategoryChecklist
          key={category.category}
          title={category.category}
          items={category.items}
          checked={checkedSet}
          onToggle={(item) => {
            toggleBagItem(item)
            if (!checkedSet.has(item)) {
              showToast(`${item} zabaleno`)
            }
          }}
        />
      ))}
    </div>
  )
}

function CategoryChecklist({
  title,
  items,
  checked,
  onToggle,
}: {
  title: string
  items: string[]
  checked: Set<string>
  onToggle: (item: string) => void
}) {
  const [open, setOpen] = useState(true)
  const checkedInCategory = items.filter((i) => checked.has(i)).length
  const allChecked = checkedInCategory === items.length

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-primary-100 dark:border-gray-700 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-gray-800 dark:text-gray-100">{title}</h4>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            allChecked
              ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
              : 'text-gray-400 dark:text-gray-500'
          }`}>
            {checkedInCategory}/{items.length}
          </span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-1">
              {items.map((item) => (
                <button
                  key={item}
                  onClick={() => onToggle(item)}
                  className="w-full flex items-center gap-3 py-2 text-left"
                >
                  <motion.div
                    className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                      checked.has(item) ? 'bg-primary-500 border-primary-500' : 'border-gray-300 dark:border-gray-600'
                    }`}
                    whileTap={{ scale: 0.85 }}
                  >
                    {checked.has(item) && <Check className="w-3 h-3 text-white" />}
                  </motion.div>
                  <span className={`text-sm ${
                    checked.has(item)
                      ? 'text-gray-400 dark:text-gray-500 line-through'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {item}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function BirthPlan() {
  const selections = useExtrasStore((s) => s.birthPlanSelections)
  const setBirthPlanSelection = useExtrasStore((s) => s.setBirthPlanSelection)
  const { showToast } = useToast()

  const handleShare = () => {
    const planText = Object.entries(selections)
      .map(([category, option]) => `${category}: ${option}`)
      .join('\n')

    if (navigator.share) {
      navigator.share({
        title: 'Můj porodní plán',
        text: planText,
      })
    } else {
      navigator.clipboard.writeText(planText)
      showToast('Porodní plán zkopírován do schránky')
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        Vytvořte si svůj porodní plán. Můžete ho pak ukázat v porodnici.
      </p>
      {birthPlanOptions.map((section) => (
        <div key={section.category} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700">
          <h4 className="font-bold text-gray-800 dark:text-gray-100 mb-3">{section.category}</h4>
          <div className="space-y-2">
            {section.options.map((option) => (
              <button
                key={option}
                onClick={() => setBirthPlanSelection(section.category, option)}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors ${
                  selections[section.category] === option
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border-2 border-primary-300 dark:border-primary-700'
                    : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-2 border-transparent hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      {Object.keys(selections).length > 0 && (
        <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 border border-primary-100 dark:border-primary-800">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-primary-800 dark:text-primary-300">Váš porodní plán</h4>
            <button
              onClick={handleShare}
              className="p-2 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-800 text-primary-600 dark:text-primary-400"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-1">
            {Object.entries(selections).map(([category, option]) => (
              <p key={category} className="text-sm text-primary-700 dark:text-primary-300">
                <strong>{category}:</strong> {option}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function BabyNames() {
  const [gender, setGender] = useState<'boy' | 'girl' | 'all'>('all')
  const [search, setSearch] = useState('')
  const favorites = useExtrasStore((s) => s.favoriteNames)
  const toggleFavoriteName = useExtrasStore((s) => s.toggleFavoriteName)

  const favoritesSet = new Set(favorites)

  const filtered = babyNames
    .filter((n) => gender === 'all' || n.gender === gender)
    .filter((n) =>
      n.name.toLowerCase().includes(search.toLowerCase()) ||
      n.meaning.toLowerCase().includes(search.toLowerCase())
    )

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Hledat jméno..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm text-gray-800 dark:text-gray-200 focus:border-primary-400 outline-none"
      />

      <div className="flex gap-2">
        {(['all', 'boy', 'girl'] as const).map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              gender === g
                ? 'bg-primary-500 text-white'
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-100 dark:border-gray-700'
            }`}
          >
            {g === 'all' ? 'Všechna' : g === 'boy' ? 'Chlapecká' : 'Dívčí'}
          </button>
        ))}
      </div>

      {favorites.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3 border border-primary-100 dark:border-primary-800"
        >
          <p className="text-xs font-medium text-primary-600 dark:text-primary-400 mb-2">Oblíbená ({favorites.length})</p>
          <div className="flex flex-wrap gap-1">
            {favorites.map((name) => (
              <motion.span
                key={name}
                layout
                className="px-2 py-0.5 bg-white dark:bg-gray-800 rounded-full text-sm text-primary-600 dark:text-primary-400 font-medium shadow-sm"
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filtered.slice(0, 50).map((name) => (
          <motion.div
            key={name.name}
            layout
            className="bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-primary-100 dark:border-gray-700 flex items-center justify-between"
          >
            <div>
              <p className="font-medium text-gray-800 dark:text-gray-100">{name.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{name.meaning}</p>
              {name.nameDay && (
                <p className="text-xs text-primary-400">Svátek: {name.nameDay}</p>
              )}
            </div>
            <button
              onClick={() => toggleFavoriteName(name.name)}
              className="p-2"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  favoritesSet.has(name.name) ? 'fill-red-500 text-red-500' : 'text-gray-300 dark:text-gray-600'
                }`}
              />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
