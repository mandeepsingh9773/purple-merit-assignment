import { useState } from 'react'
import { Calendar, ChevronLeft, ChevronRight, TriangleAlert } from 'lucide-react'
import { useBookings } from '@/context/BookingsContext'
import { cn } from '@/lib/utils'
import {
  DAYS,
  daysBetween,
  formatDate,
  formatDayRange,
  formatTime,
  isInRange,
  monthShort,
  toDate,
  toIso,
} from '@/lib/schedule'
import { LATER_CALLS, TODAY } from '@/services/mockBookings'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

function monthDays(month) {
  const first = toDate(`${month}-01`)
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate()
  return {
    leading: (first.getDay() + 6) % 7, // the week starts on Monday
    days: Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`),
  }
}

function shiftMonth(month, amount) {
  const first = toDate(`${month}-01`)
  return toIso(new Date(first.getFullYear(), first.getMonth() + amount, 1)).slice(0, 7)
}

function RangeCalendar({ range, timeOff, onPick }) {
  const [month, setMonth] = useState(TODAY.slice(0, 7))
  const { leading, days } = monthDays(month)
  const offThisMonth = timeOff.filter(
    ({ start, end }) => start.slice(0, 7) <= month && end.slice(0, 7) >= month
  )

  return (
    <div className="rounded-2xl border p-3 sm:p-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          disabled={month === TODAY.slice(0, 7)}
          onClick={() => setMonth(shiftMonth(month, -1))}
          className="disabled:opacity-30"
        >
          <ChevronLeft className="size-4" />
        </button>
        <p aria-live="polite" className="text-sm leading-[18px] font-semibold">
          {toDate(`${month}-01`).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
        </p>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => setMonth(shiftMonth(month, 1))}
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="mt-1.5 grid grid-cols-7 gap-y-1.5 text-center text-[13px]">
        {DAYS.map((day) => (
          <span key={day} className="py-[5px] text-[11px] leading-[14px] text-tertiary">
            {day.slice(0, 2)}
          </span>
        ))}
        {days.map((iso, index) => {
          const isOff = timeOff.some((entry) => isInRange(iso, entry))
          const isPicked = range && isInRange(iso, range)
          const isEdge = range && (iso === range.start || iso === range.end)
          return (
            <button
              key={iso}
              type="button"
              disabled={isOff || iso < TODAY}
              aria-pressed={Boolean(isPicked)}
              aria-label={formatDate(iso)}
              onClick={() => onPick(iso)}
              style={index === 0 ? { gridColumnStart: leading + 1 } : undefined}
              className={cn(
                'h-9 hover:bg-muted disabled:text-disabled-foreground disabled:hover:bg-transparent',
                isOff && 'bg-muted line-through disabled:hover:bg-muted',
                isPicked && 'bg-brand/10 hover:bg-brand/20',
                isEdge && 'bg-brand text-white hover:bg-brand/90',
                isEdge && iso === range.start && 'rounded-l-lg',
                isEdge && iso === range.end && 'rounded-r-lg'
              )}
            >
              {Number(iso.slice(8))}
            </button>
          )
        })}
      </div>
      {offThisMonth.length > 0 && (
        <p className="mt-1.5 text-[11px] leading-[14px] text-tertiary">
          {offThisMonth
            .map((entry) => `${monthShort(entry.start)} ${formatDayRange(entry)}`)
            .join(', ')}{' '}
          already off
          {offThisMonth.length === 1 && offThisMonth[0].note && ` (${offThisMonth[0].note})`}
        </p>
      )}
    </div>
  )
}

function summarize(range) {
  if (!range) return 'Pick a day, or a first and last day'
  const count = daysBetween(range.start, range.end) + 1
  const dates =
    count === 1 ? formatDate(range.start) : `${formatDate(range.start)} – ${formatDate(range.end)}`
  return `${dates} · ${count} ${count === 1 ? 'day' : 'days'} off`
}

export default function TimeOffDialog({ onClose, onAdd }) {
  const { timeOff, upcoming } = useBookings()
  const [range, setRange] = useState(null)
  const [note, setNote] = useState('')
  const affected = range
    ? [...upcoming, ...LATER_CALLS].filter((call) => isInRange(call.date, range))
    : []

  // First click picks a day and the second extends it, unless that would cross days already off.
  function pick(iso) {
    const canExtend =
      range &&
      range.start === range.end &&
      iso > range.start &&
      !timeOff.some((entry) => entry.start <= iso && entry.end >= range.start)
    setRange(canExtend ? { start: range.start, end: iso } : { start: iso, end: iso })
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex flex-col gap-[18px] rounded-[20px] p-5 sm:p-7 sm:max-w-[560px]">
        <div>
          <DialogTitle className="text-xl leading-[26px]">Add time off</DialogTitle>
          <DialogDescription className="mt-1 text-[13px] leading-[17px]">
            Block days off. Nobody can request a call on these dates.
          </DialogDescription>
        </div>
        <RangeCalendar range={range} timeOff={timeOff} onPick={pick} />
        <p
          role="status"
          className="flex min-h-[37px] shrink-0 items-center gap-2 rounded-lg bg-muted px-3 text-[13px] font-medium"
        >
          <Calendar aria-hidden className="size-3.5" />
          {summarize(range)}
        </p>
        <div>
          <label htmlFor="time-off-note" className="text-xs text-muted-foreground">
            Note for yourself (optional)
          </label>
          <Input
            id="time-off-note"
            maxLength={40}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Goa shoot"
            className="mt-1.5 h-10 px-3 text-base sm:text-sm"
          />
        </div>
        {affected.length > 0 && (
          <div className="rounded-xl bg-[#fff1dc] px-4 py-3.5 text-[13px] leading-[17px]">
            <p className="flex items-center gap-2 font-semibold text-[#8a5200]">
              <TriangleAlert aria-hidden className="size-3.5" />
              {affected.length === 1
                ? '1 confirmed call falls on these days'
                : `${affected.length} confirmed calls fall on these days`}
            </p>
            <ul className="mt-2.5 flex flex-col gap-2.5">
              {affected.map((call) => (
                <li key={call.id}>
                  <span className="font-medium">{call.name}</span>{' '}
                  <span className="text-xs text-muted-foreground">
                    {formatDate(call.date)} · {formatTime(call.start)} ·{' '}
                    {call.kind === 'video' ? 'Video' : 'Voice'}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2.5 text-xs leading-[19px]">
              These calls stay booked. If you can’t make them, cancel each one from Calls so they get
              a refund.
            </p>
          </div>
        )}
        <div className="flex justify-end gap-2.5">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-[42px] flex-1 rounded-lg px-[18px] sm:flex-none shadow-none"
          >
            Cancel
          </Button>
          <Button
            variant="brand"
            disabled={!range}
            onClick={() => onAdd({ ...range, note: note.trim() })}
            className="h-[42px] flex-1 rounded-lg px-[18px] sm:flex-none disabled:bg-disabled disabled:text-disabled-foreground"
          >
            Add time off
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
