import { useState } from 'react'
import { X } from 'lucide-react'
import { useBookings } from '@/context/BookingsContext'
import { notify } from '@/lib/notify'
import { formatDayRange, monthShort } from '@/lib/schedule'
import { Button } from '@/components/ui/button'
import TimeOffDialog from '@/components/availability/TimeOffDialog'

// Time off is saved straight away, separately from the weekly hours draft.
export default function TimeOffCard() {
  const { timeOff, addTimeOff, removeTimeOff } = useBookings()
  const [adding, setAdding] = useState(false)

  return (
    <section className="rounded-2xl border bg-card p-5">
      <h2 className="text-base leading-5 font-semibold">Time off & date overrides</h2>
      <p className="mt-3 text-xs text-muted-foreground">
        Block days off or change hours for a specific date. Your weekly hours stay the same.
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {timeOff.map((entry) => (
          <li key={entry.id} className="flex items-center gap-3 rounded-xl bg-muted px-3 py-2.5">
            <div className="w-11 shrink-0 text-center">
              <p className="text-[10px] leading-[13px] text-tertiary uppercase">
                {monthShort(entry.start)}
              </p>
              <p className="text-[13px] leading-5 font-semibold">{formatDayRange(entry)}</p>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] leading-[17px] font-medium">
                {entry.note || 'Time off'}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">Unavailable all day</p>
            </div>
            <button
              type="button"
              aria-label={`Remove ${entry.note || 'time off'}`}
              onClick={() => removeTimeOff(entry.id)}
            >
              <X className="size-3.5 text-muted-foreground" />
            </button>
          </li>
        ))}
      </ul>
      <Button
        variant="outline"
        onClick={() => setAdding(true)}
        className="mt-3 h-[35px] w-full rounded-lg text-[13px] shadow-none"
      >
        Add time off or override
      </Button>
      {adding && (
        <TimeOffDialog
          onClose={() => setAdding(false)}
          onAdd={(entry) => {
            addTimeOff(entry)
            setAdding(false)
            notify('Time off added · Your booking page is updated')
          }}
        />
      )}
    </section>
  )
}
