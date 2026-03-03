import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { useMotherStore } from '@/stores/useMotherStore'

export function AppShell() {
  const isOnboarded = useMotherStore((s) => s.isOnboarded)

  return (
    <div className="min-h-dvh flex flex-col bg-primary-50">
      <Header />
      <main className={cn('flex-1 max-w-lg mx-auto w-full px-4 py-4', isOnboarded && 'pb-20')}>
        <Outlet />
      </main>
      {isOnboarded && <BottomNav />}
    </div>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
