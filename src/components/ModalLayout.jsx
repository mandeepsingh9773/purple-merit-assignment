import { useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import LandingPage from '@/pages/LandingPage'

// How far along each step is, to slide forwards or backwards between them.
const STEP_DEPTH = {
  '/auth': 0,
  '/auth/phone': 0,
  '/auth/password': 1,
  '/auth/create-password': 1,
  '/auth/verify': 1,
  '/auth/reset-password': 2,
  '/auth/check-inbox': 3,
}

const ANIMATIONS = {
  open: 'zoom-in-95',
  forward: 'slide-in-from-right-6',
  back: 'slide-in-from-left-6',
  same: '',
}

function getAnimation(from, to) {
  const steps = STEP_DEPTH[to] - STEP_DEPTH[from]
  if (steps > 0) return 'forward'
  return steps < 0 ? 'back' : 'same'
}

// With `closeTo`, clicking outside the card leaves the modal for that path.
export default function ModalLayout({ backdrop = 'blurred', closeTo }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [step, setStep] = useState({ pathname, animation: 'open' })
  if (step.pathname !== pathname) {
    setStep({ pathname, animation: getAnimation(step.pathname, pathname) })
  }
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
            'absolute inset-0 transition-[background-color,backdrop-filter] duration-200',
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
        className="relative flex min-h-dvh items-center justify-center overflow-x-clip px-4 py-6 sm:p-6"
      >
        {/* Only the card takes clicks, so the space beside it still counts as outside. */}
        <div
          key={pathname}
          className={cn(
            'pointer-events-none flex w-full animate-in justify-center duration-200 ease-out fade-in-0 *:pointer-events-auto',
            ANIMATIONS[step.animation]
          )}
        >
          <Outlet />
        </div>
      </main>
    </div>
  )
}
