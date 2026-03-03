import { useState } from 'react'
import { hospitalBagItems } from '@/data/hospitalBag'
import { birthPlanOptions } from '@/data/birthPlanOptions'
import { babyNames } from '@/data/babyNames'
import { Package, FileText, Heart, ChevronDown, ChevronUp, Check } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Section = 'bag' | 'birth' | 'names'

export function ExtrasPage() {
  const [activeSection, setActiveSection] = useState<Section>('bag')

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-bold text-gray-800">Bonusy</h2>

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
                : 'bg-white text-gray-600 border border-gray-100'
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
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const toggle = (item: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(item)) next.delete(item)
      else next.add(item)
      return next
    })
  }

  const totalItems = hospitalBagItems.reduce((sum, cat) => sum + cat.items.length, 0)
  const checkedCount = checked.size

  return (
    <div className="space-y-4">
      <div className="bg-primary-50 rounded-xl p-3 flex items-center justify-between">
        <span className="text-sm font-medium text-primary-700">Zabaleno</span>
        <span className="text-sm font-bold text-primary-600">{checkedCount} / {totalItems}</span>
      </div>

      {hospitalBagItems.map((category) => (
        <CategoryChecklist
          key={category.category}
          title={category.category}
          items={category.items}
          checked={checked}
          onToggle={toggle}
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

  return (
    <div className="bg-white rounded-xl shadow-sm border border-primary-100 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-2">
          <h4 className="font-bold text-gray-800">{title}</h4>
          <span className="text-xs text-gray-400">{checkedInCategory}/{items.length}</span>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-1">
          {items.map((item) => (
            <button
              key={item}
              onClick={() => onToggle(item)}
              className="w-full flex items-center gap-3 py-2 text-left"
            >
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                checked.has(item) ? 'bg-primary-500 border-primary-500' : 'border-gray-300'
              }`}>
                {checked.has(item) && <Check className="w-3 h-3 text-white" />}
              </div>
              <span className={`text-sm ${checked.has(item) ? 'text-gray-400 line-through' : 'text-gray-700'}`}>
                {item}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function BirthPlan() {
  const [selections, setSelections] = useState<Record<string, string>>({})

  const select = (category: string, option: string) => {
    setSelections((prev) => ({ ...prev, [category]: option }))
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        Vytvořte si svůj porodní plán. Můžete ho pak ukázat v porodnici.
      </p>
      {birthPlanOptions.map((section) => (
        <div key={section.category} className="bg-white rounded-xl p-4 shadow-sm border border-primary-100">
          <h4 className="font-bold text-gray-800 mb-3">{section.category}</h4>
          <div className="space-y-2">
            {section.options.map((option) => (
              <button
                key={option}
                onClick={() => select(section.category, option)}
                className={`w-full text-left py-2 px-3 rounded-lg text-sm transition-colors ${
                  selections[section.category] === option
                    ? 'bg-primary-100 text-primary-700 border-2 border-primary-300'
                    : 'bg-gray-50 text-gray-600 border-2 border-transparent hover:bg-gray-100'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}

      {Object.keys(selections).length > 0 && (
        <div className="bg-primary-50 rounded-xl p-4 border border-primary-100">
          <h4 className="font-bold text-primary-800 mb-2">Váš porodní plán</h4>
          <div className="space-y-1">
            {Object.entries(selections).map(([category, option]) => (
              <p key={category} className="text-sm text-primary-700">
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
  const [favorites, setFavorites] = useState<Set<string>>(new Set())

  const filtered = babyNames
    .filter((n) => gender === 'all' || n.gender === gender)
    .filter((n) =>
      n.name.toLowerCase().includes(search.toLowerCase()) ||
      n.meaning.toLowerCase().includes(search.toLowerCase())
    )

  const toggleFavorite = (name: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Hledat jméno..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:border-primary-400 outline-none"
      />

      <div className="flex gap-2">
        {(['all', 'boy', 'girl'] as const).map((g) => (
          <button
            key={g}
            onClick={() => setGender(g)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium ${
              gender === g ? 'bg-primary-500 text-white' : 'bg-white text-gray-600 border border-gray-100'
            }`}
          >
            {g === 'all' ? 'Všechna' : g === 'boy' ? 'Chlapecká' : 'Dívčí'}
          </button>
        ))}
      </div>

      {favorites.size > 0 && (
        <div className="bg-primary-50 rounded-xl p-3 border border-primary-100">
          <p className="text-xs font-medium text-primary-600 mb-1">Oblíbená ({favorites.size})</p>
          <div className="flex flex-wrap gap-1">
            {Array.from(favorites).map((name) => (
              <span key={name} className="px-2 py-0.5 bg-white rounded-full text-sm text-primary-600 font-medium">
                {name}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filtered.slice(0, 50).map((name) => (
          <div
            key={name.name}
            className="bg-white rounded-xl p-3 shadow-sm border border-primary-100 flex items-center justify-between"
          >
            <div>
              <p className="font-medium text-gray-800">{name.name}</p>
              <p className="text-xs text-gray-500">{name.meaning}</p>
              {name.nameDay && (
                <p className="text-xs text-primary-400">Svátek: {name.nameDay}</p>
              )}
            </div>
            <button
              onClick={() => toggleFavorite(name.name)}
              className="p-2"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  favorites.has(name.name) ? 'fill-red-500 text-red-500' : 'text-gray-300'
                }`}
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
