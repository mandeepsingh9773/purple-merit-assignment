import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Video, X } from 'lucide-react'
import { useBookings } from '@/context/BookingsContext'
import { notDesigned } from '@/lib/notify'
import { firstName } from '@/lib/schedule'
import { describeCall } from '@/components/calls/callText'
import { Button } from '@/components/ui/button'
import LiveDot from '@/components/app/LiveDot'
import InitialAvatar from '@/components/app/InitialAvatar'

const REMIND_MS = 5 * 60 * 1000

// Shown on every page except Calls, which has its own join buttons.
// Below `lg` it takes up space in the page, so it never hides the controls under it.
export default function CallNotification() {
  const { nextCall, callStatus } = useBookings()
  const { pathname } = useLocation()
  const { phase, startsIn } = callStatus(nextCall)
  const alertId = `${nextCall?.id}-${phase}`
  const [dismissed, setDismissed] = useState('')
  const [remindAt, setRemindAt] = useState(null)

  useEffect(() => {
    if (!remindAt) return
    const timer = setTimeout(() => {
      setDismissed('')
      setRemindAt(null)
    }, REMIND_MS)
    return () => clearTimeout(timer)
  }, [remindAt])

  if (!nextCall || phase === 'upcoming' || dismissed === alertId || pathname === '/bookings') {
    return null
  }

  const name = firstName(nextCall.name)
  const isLive = phase === 'live'
  const dismiss = () => setDismissed(alertId)

  return (
    <section
      key={alertId}
      role="status"
      className="animate-in duration-300 ease-out fade-in-0 slide-in-from-top-4 lg:slide-in-from-top-0 lg:slide-in-from-right-8 sticky top-[68px] z-20 mx-4 mt-3 sm:mr-6 sm:ml-auto sm:w-[360px] lg:fixed lg:top-6 lg:right-6 lg:z-40 lg:m-0 rounded-2xl border bg-card p-4 shadow-[0_12px_32px_0_#00000026]"
    >
      <div className="flex gap-3">
        <InitialAvatar name={nextCall.name} className="size-10 text-base" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[11px] leading-[14px] font-semibold tracking-wide text-brand">
            {isLive && <LiveDot className="text-destructive" />}
            {isLive ? 'LIVE NOW' : `STARTS IN ${startsIn} MIN`}
          </p>
          <h2 className="mt-[3px] text-[15px] leading-5 font-semibold">
            {isLive
              ? `${name} is waiting — your call has started`
              : `Your call with ${name} is coming up`}
          </h2>
          <p className="mt-[3px] text-xs text-muted-foreground">
            {nextCall.name} · {describeCall(nextCall)}
          </p>
        </div>
        <button type="button" aria-label="Close" onClick={dismiss} className="self-start">
          <X className="size-4 text-muted-foreground" />
        </button>
      </div>
      <div className="mt-3 flex gap-2">
        <Button
          variant="outline"
          className="h-10 flex-1 px-2 sm:h-[35px] rounded-lg text-[13px] shadow-none"
          onClick={() => {
            if (!isLive) setRemindAt(Date.now())
            dismiss()
          }}
        >
          {isLive ? 'Dismiss' : 'Remind me in 5 min'}
        </Button>
        <Button
          variant="brand"
          className="h-10 flex-1 px-2 sm:h-[35px] rounded-lg text-[13px]"
          onClick={() => notDesigned('The call room')}
        >
          <Video aria-hidden />
          {isLive ? 'Join now' : 'Open lobby'}
        </Button>
      </div>
    </section>
  )
}
