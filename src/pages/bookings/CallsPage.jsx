import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, ChevronRight, Sparkle } from 'lucide-react'
import { useBookings } from '@/context/BookingsContext'
import { firstName, formatPrice } from '@/lib/schedule'
import { notDesigned, notify } from '@/lib/notify'
import { Button } from '@/components/ui/button'
import AnimatedList from '@/components/app/AnimatedList'
import CallDetailsSheet from '@/components/calls/CallDetailsSheet'
import DeclineDialog from '@/components/calls/DeclineDialog'
import NextCallCard from '@/components/calls/NextCallCard'
import RequestCard from '@/components/calls/RequestCard'
import SectionHead from '@/components/calls/SectionHead'
import StatCards from '@/components/calls/StatCards'
import UpcomingRow from '@/components/calls/UpcomingRow'
import IntroPage from '@/pages/bookings/IntroPage'

function Empty({ children }) {
  return (
    <p className="rounded-2xl border border-dashed py-10 text-center text-sm text-muted-foreground">
      {children}
    </p>
  )
}

export default function CallsPage() {
  const bookings = useBookings()
  const { isSetUp, requests, upcoming, nextCall, callStatus } = bookings
  const [viewing, setViewing] = useState(null)
  const [declining, setDeclining] = useState(null)

  if (!isSetUp) return <IntroPage />

  function accept(request) {
    bookings.acceptRequest(request)
    setViewing(null)
    notify(`Request accepted · ${firstName(request.name)}’s call is confirmed`)
  }

  function startDecline(request) {
    setViewing(null)
    setDeclining(request)
  }

  function confirmDecline() {
    const undo = bookings.declineRequest(declining)
    notify(
      `Request declined · ${firstName(declining.name)} is refunded ${formatPrice(declining.price)}`,
      { undo }
    )
    setDeclining(null)
  }

  function cancelCall(call) {
    const undo = bookings.cancelCall(call)
    notify(`Call cancelled · ${firstName(call.name)} is refunded ${formatPrice(call.price)}`, {
      undo,
    })
  }

  return (
    <>
      <header className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[26px] leading-[31px] font-semibold">Calls</h1>
          <p className="mt-1.5 text-sm leading-[18px] text-muted-foreground">
            Manage 1:1 call requests from fans and brands, and see what’s coming up.
          </p>
        </div>
        <Button asChild variant="outline" className="h-[42px] w-full rounded-lg px-[18px] shadow-none sm:w-auto">
          <Link to="/bookings/availability">
            <Calendar aria-hidden /> Manage availability
          </Link>
        </Button>
      </header>

      <div className="mt-6 lg:mt-8">
        <StatCards />
      </div>

      <div className="mt-6 flex flex-col gap-6 lg:mt-8 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-6">
          <button
            type="button"
            onClick={() => notDesigned('Past calls')}
            className="flex items-center gap-1 self-end text-sm leading-[18px] font-medium hover:underline"
          >
            Past calls <ChevronRight aria-hidden className="size-3" />
          </button>

          <section className="flex flex-col gap-3">
            <SectionHead
              title="Needs your response"
              count={requests.length}
              note="Requests expire if not answered in 48h, with a full refund."
            />
            <AnimatedList
              items={requests}
              empty={<Empty>You’re all caught up. No requests to answer.</Empty>}
              className="flex flex-col gap-3 [--list-gap:12px]"
              // Accepted requests slide away; declined ones only collapse.
              leaveClassName={(request) =>
                upcoming.some((call) => call.id === request.id) && 'animate-slide-away'
              }
              renderItem={(request) => (
                <RequestCard
                  request={request}
                  onView={() => setViewing(request)}
                  onAccept={() => accept(request)}
                  onDecline={() => startDecline(request)}
                />
              )}
            />
          </section>

          <section className="flex flex-col gap-3">
            <SectionHead title="Upcoming" count={upcoming.length} />
            <AnimatedList
              as="ul"
              itemAs="li"
              items={upcoming}
              empty={<Empty>No upcoming calls.</Empty>}
              className="divide-y overflow-hidden rounded-2xl border bg-card"
              enterClassName="animate-highlight"
              renderItem={(call) => (
                <UpcomingRow
                  call={call}
                  status={callStatus(call)}
                  onView={() => setViewing(call)}
                  onCancel={() => cancelCall(call)}
                />
              )}
            />
          </section>
        </div>

        <aside className="order-first flex shrink-0 flex-col gap-4 md:flex-row md:items-start md:*:flex-1 xl:order-none xl:w-[340px] xl:flex-col xl:items-stretch xl:*:flex-none">
          {nextCall && <NextCallCard call={nextCall} status={callStatus(nextCall)} />}
          <div className="flex items-center gap-3 rounded-2xl border bg-card px-4 py-3 text-[13px] leading-[17px]">
            <Sparkle aria-hidden className="size-4 shrink-0 text-brand" />
            <p className="flex-1">Your AI agent spoke with 2 brands — Zomato wants a call</p>
            <button
              type="button"
              onClick={() => notDesigned('Brands & Work')}
              className="flex w-[65px] items-center gap-1 text-left font-medium hover:underline"
            >
              View in Brands <ChevronRight aria-hidden className="size-3 shrink-0" />
            </button>
          </div>
        </aside>
      </div>

      {viewing && (
        <CallDetailsSheet
          call={viewing}
          isRequest={requests.some((request) => request.id === viewing.id)}
          onClose={() => setViewing(null)}
          onAccept={() => accept(viewing)}
          onDecline={() => startDecline(viewing)}
        />
      )}
      {declining && (
        <DeclineDialog
          request={declining}
          onClose={() => setDeclining(null)}
          onConfirm={confirmDecline}
        />
      )}
    </>
  )
}
