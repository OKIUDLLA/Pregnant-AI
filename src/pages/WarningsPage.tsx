import { useState } from 'react'
import { usePregnancyWeek } from '@/hooks/usePregnancyWeek'
import { useMotherStore } from '@/stores/useMotherStore'
import { warnings, dangerSigns } from '@/data/warnings'
import { getTrimesterName } from '@/lib/pregnancyUtils'
import { AlertTriangle, Phone, Shield, ChevronDown, ChevronUp } from 'lucide-react'
import { motion } from 'framer-motion'

export function WarningsPage() {
  const { trimester, currentWeek } = usePregnancyWeek()
  const profile = useMotherStore((s) => s.profile)
  const [showDangerSigns, setShowDangerSigns] = useState(true)

  const currentWarnings = warnings.filter(
    (w) => w.trimester === trimester || w.trimester === 0
  )

  return (
    <div className="space-y-4 pb-4">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Na co si dát pozor</h2>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {getTrimesterName(trimester)} · {currentWeek}. týden
      </p>

      {/* Emergency banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-red-50 border-2 border-red-200 rounded-xl p-4"
      >
        <button
          onClick={() => setShowDangerSigns(!showDangerSigns)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-red-500" />
            <h3 className="font-bold text-red-800">Kdy volat lékaře</h3>
          </div>
          {showDangerSigns ? (
            <ChevronUp className="w-4 h-4 text-red-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-red-400" />
          )}
        </button>

        {showDangerSigns && (
          <div className="mt-3 space-y-2">
            {dangerSigns.map((sign, i) => (
              <div key={i} className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700">{sign}</p>
              </div>
            ))}
            <div className="mt-3 p-3 bg-red-100 rounded-lg">
              <p className="text-sm font-bold text-red-800">
                Tísňová linka: 155 (záchranná služba) nebo 112
              </p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Personal warnings based on health conditions */}
      {profile && profile.healthConditions.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-amber-800">Vaše osobní upozornění</h3>
          </div>
          <p className="text-sm text-amber-700 mb-2">
            Na základě vašeho zdravotního profilu ({profile.healthConditions.join(', ')}):
          </p>
          <div className="space-y-2">
            {profile.healthConditions.includes('Diabetes') && (
              <WarningItem text="Sledujte hladinu cukru v krvi. Dodržujte dietu doporučenou diabetologem." severity="high" />
            )}
            {profile.healthConditions.includes('Gestační diabetes') && (
              <WarningItem text="Pravidelně měřte glykémii. Jezte menší porce častěji, vyhněte se sladkým nápojům." severity="high" />
            )}
            {profile.healthConditions.includes('Hypertenze') && (
              <WarningItem text="Měřte si pravidelně tlak. Při hodnotách nad 140/90 kontaktujte lékaře." severity="high" />
            )}
            {profile.healthConditions.includes('Anémie') && (
              <WarningItem text="Zvyšte příjem železa (maso, luštěniny, špenát). Železo lépe vstřebáte s vitamínem C." severity="medium" />
            )}
            {profile.healthConditions.includes('Onemocnění štítné žlázy') && (
              <WarningItem text="Pravidelně kontrolujte hormony štítné žlázy. Nevynechávejte léky." severity="medium" />
            )}
          </div>
        </div>
      )}

      {/* Trimester warnings */}
      <div className="space-y-3">
        {currentWarnings.map((warning, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-primary-100 dark:border-gray-700"
          >
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                warning.severity === 'danger' ? 'bg-red-100' :
                warning.severity === 'caution' ? 'bg-amber-100' :
                'bg-blue-100'
              }`}>
                <AlertTriangle className={`w-4 h-4 ${
                  warning.severity === 'danger' ? 'text-red-500' :
                  warning.severity === 'caution' ? 'text-amber-500' :
                  'text-blue-500'
                }`} />
              </div>
              <div>
                <h4 className="font-medium text-gray-800">{warning.title}</h4>
                <p className="text-sm text-gray-600 mt-1">{warning.description}</p>
                {warning.action && (
                  <p className="text-sm text-primary-600 mt-1 font-medium">{warning.action}</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function WarningItem({ text, severity }: { text: string; severity: 'high' | 'medium' | 'low' }) {
  return (
    <div className="flex items-start gap-2">
      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
        severity === 'high' ? 'bg-red-400' :
        severity === 'medium' ? 'bg-amber-400' :
        'bg-blue-400'
      }`} />
      <p className="text-sm text-amber-800">{text}</p>
    </div>
  )
}
