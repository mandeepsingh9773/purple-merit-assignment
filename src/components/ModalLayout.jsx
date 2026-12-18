import { Outlet } from 'react-router-dom'
import { cn } from '@/lib/utils'
import LandingPage from '@/pages/LandingPage'

export default function ModalLayout({ backdrop = 'blurred' }) {
  return (
    <div className="relative min-h-screen">
      <div aria-hidden inert className="fixed inset-0 overflow-hidden">
        <div className="-translate-y-[26px]">
          <LandingPage />
        </div>
        <div
          className={cn(
            'absolute inset-0',
            backdrop === 'light'
              ? 'bg-white/80 backdrop-blur-[2px]'
              : 'bg-white/50 backdrop-blur-[9.3px]'
          )}
        />
      </div>
      <main className="relative flex min-h-dvh items-center justify-center px-4 py-6 sm:p-6">
        <Outlet />
      </main>
    </div>
  )
}
