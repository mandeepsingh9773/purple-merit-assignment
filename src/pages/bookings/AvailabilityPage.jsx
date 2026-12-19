import { useEffect, useState } from 'react'
import { Link, useBlocker } from 'react-router-dom'
import { ArrowLeft, Calendar, CircleDollarSign, Globe } from 'lucide-react'
import { useBookings } from '@/context/BookingsContext'
import { notify } from '@/lib/notify'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import BarterCard from '@/components/availability/BarterCard'
import BookingLinkBar from '@/components/availability/BookingLinkBar'
import BookingRulesCard from '@/components/availability/BookingRulesCard'
import OptionSelect from '@/components/availability/OptionSelect'
import PricingPanel from '@/components/availability/PricingPanel'
import TimeOffCard from '@/components/availability/TimeOffCard'
import UnsavedChangesDialog from '@/components/availability/UnsavedChangesDialog'
import WeeklyHoursCard from '@/components/availability/WeeklyHoursCard'

const TIMEZONES = [
  'Asia/Kolkata (IST)',
  'Asia/Dubai (GST)',
  'Asia/Singapore (SGT)',
  'Europe/London (GMT)',
  'America/New_York (ET)',
]

const TABS = [
  { id: 'availability', label: 'Availability', icon: Calendar },
  { id: 'pricing', label: 'Pricing', icon: CircleDollarSign },
]

export default function AvailabilityPage() {
  const { availability, isSetUp, saveAvailability } = useBookings()
  const [draft, setDraft] = useState(availability)
  const [tab, setTab] = useState('availability')
  const [pendingTab, setPendingTab] = useState(null)
  const [saving, setSaving] = useState(false)

  const isDirty = JSON.stringify(draft) !== JSON.stringify(availability)
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      isDirty && currentLocation.pathname !== nextLocation.pathname
  )
  const isLeaving = blocker.state === 'blocked'

  // Closing or reloading the browser tab can only show the browser's own warning.
  useEffect(() => {
    if (!isDirty) return
    const warn = (event) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [isDirty])

  const change = (changes) => setDraft((current) => ({ ...current, ...changes }))

  async function save() {
    setSaving(true)
    await saveAvailability(draft)
    setSaving(false)
    notify('Changes saved · Your booking page is up to date')
  }

  function finishLeaving() {
    if (isLeaving) blocker.proceed()
    if (pendingTab) {
      setTab(pendingTab)
      setPendingTab(null)
    }
  }

  return (
    <>
      <Link
        to="/bookings"
        className="inline-flex items-center gap-1.5 text-[13px] leading-[17px] text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden className="size-3.5" /> Calls
      </Link>

      <header className="mt-4 flex flex-wrap items-center gap-3 lg:mt-6">
        <div className="w-full md:w-auto md:flex-1">
          <h1 className="text-[26px] leading-[31px] font-semibold">Manage availability</h1>
          <p className="mt-1.5 text-sm leading-[18px] text-muted-foreground">
            Set when fans and brands can book video or voice calls.
          </p>
        </div>
        <div className="relative min-w-0 flex-1 md:flex-none">
          <Globe aria-hidden className="pointer-events-none absolute top-3 left-3.5 size-3.5" />
          <OptionSelect
            label="Time zone"
            value={draft.timezone}
            options={TIMEZONES}
            onChange={(timezone) => change({ timezone })}
            className="h-10! w-full rounded-lg pl-9 text-[13px] shadow-none"
          />
        </div>
        <Button
          variant="brand"
          onClick={save}
          disabled={isSetUp && !isDirty}
          loading={saving}
          className="h-10 rounded-lg px-[18px] disabled:bg-disabled disabled:text-disabled-foreground"
        >
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
      </header>

      <div role="tablist" className="mt-6 inline-flex gap-1 rounded-xl bg-muted p-[5px]">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => (isDirty && id !== tab ? setPendingTab(id) : setTab(id))}
            className={cn(
              'flex h-9 items-center gap-2 rounded-lg px-[18px] text-sm font-medium text-muted-foreground',
              tab === id && 'bg-card text-foreground shadow-xs'
            )}
          >
            <Icon aria-hidden className="size-[15px]" /> {label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'pricing' ? (
          <PricingPanel />
        ) : (
          <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
            <div className="min-w-0 flex-1">
              <WeeklyHoursCard days={draft.days} onChange={(days) => change({ days })} />
            </div>
            <div className="flex shrink-0 flex-col gap-4 xl:w-[360px]">
              <TimeOffCard />
              <BookingRulesCard rules={draft.rules} onChange={(rules) => change({ rules })} />
              <BarterCard />
            </div>
          </div>
        )}
      </div>

      <BookingLinkBar />

      {(isLeaving || pendingTab) && (
        <UnsavedChangesDialog
          kind={isLeaving ? 'leave' : 'tab'}
          saving={saving}
          onDiscard={() => {
            setDraft(availability)
            finishLeaving()
          }}
          onSave={async () => {
            await save()
            finishLeaving()
          }}
          onStay={() => {
            if (isLeaving) blocker.reset()
            setPendingTab(null)
          }}
        />
      )}
    </>
  )
}
