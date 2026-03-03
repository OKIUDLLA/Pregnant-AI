import { NavLink } from 'react-router-dom'
import { Home, Baby, UtensilsCrossed, ClipboardList, MessageCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const mainTabs = [
  { to: '/', icon: Home, label: 'Domů' },
  { to: '/vyvoj', icon: Baby, label: 'Vývoj' },
  { to: '/jidelnicek', icon: UtensilsCrossed, label: 'Jídlo' },
  { to: '/zaznamy', icon: ClipboardList, label: 'Záznamy' },
  { to: '/asistentka', icon: MessageCircle, label: 'Chat' },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-900 border-t border-primary-100 dark:border-gray-800 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {mainTabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-colors min-w-[60px]',
                isActive
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300'
              )
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
