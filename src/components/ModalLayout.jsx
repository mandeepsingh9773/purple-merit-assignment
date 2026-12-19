import { useRef } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import LandingPage from '@/pages/LandingPage'

// With `closeTo`, clicking outside the card leaves the modal for that path.
export default function ModalLayout({ backdrop = 'blurred', closeTo }) {
  const navigate = useNavigate()
  // The press must start outside too, so dragging to select text in a field doesn't close it.
  const pressedOutside = useRef(false)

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
      <main
        onPointerDown={(event) => {
          pressedOutside.current = event.target === event.currentTarget
        }}
        onClick={(event) => {
          if (closeTo && pressedOutside.current && event.target === event.currentTarget) {
            navigate(closeTo)
          }
        }}
        className="relative flex min-h-dvh items-center justify-center px-4 py-6 sm:p-6"
      >
        <Outlet />
      </main>
    </div>
  )
}
