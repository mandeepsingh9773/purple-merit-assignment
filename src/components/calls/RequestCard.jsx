import { Calendar, Check, ChevronRight, Clock, Phone, Video } from 'lucide-react'
import { formatPrice } from '@/lib/schedule'
import { callWhen, describeCall } from '@/components/calls/callText'
import { Button } from '@/components/ui/button'
import Chip from '@/components/app/Chip'
import InitialAvatar from '@/components/app/InitialAvatar'

export default function RequestCard({ request, onView, onAccept, onDecline }) {
  return (
    <article className="rounded-2xl border bg-card p-4 transition duration-200 hover:-translate-y-0.5 hover:shadow-card sm:p-5">
      <div className="flex flex-wrap gap-2">
        <InitialAvatar name={request.name} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-[15px] leading-5 font-semibold">{request.name}</h3>
            <Chip icon={request.kind === 'video' ? Video : Phone}>{describeCall(request)}</Chip>
          </div>
          <p className="mt-1 text-[13px] leading-[17px] text-muted-foreground">
            {request.handle} · {request.history}
          </p>
        </div>
        <div className="flex w-full items-center justify-between gap-1.5 sm:w-auto sm:flex-col sm:items-end sm:justify-start">
          <p className="leading-5 font-semibold">{formatPrice(request.price)}</p>
          <Chip icon={Clock} tone={request.respondIn < 24 ? 'urgent' : 'neutral'}>
            Respond in {request.respondIn}h
          </Chip>
        </div>
      </div>

      <div className="mt-3.5 flex flex-col items-start gap-2">
        <p className="flex items-center gap-1.5 text-[13px] leading-[17px] font-medium">
          <Calendar aria-hidden className="size-3.5" />
          {callWhen(request)}
        </p>
        {request.hasConflict && (
          <Chip icon={Clock} tone="urgent" className="h-auto rounded-md py-1 whitespace-normal">
            1 other request for this time · the first you accept gets the slot
          </Chip>
        )}
        <p className="line-clamp-2 text-[13px] sm:line-clamp-1 leading-[19px] text-muted-foreground">
          “{request.message}”
        </p>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onView}
          className="mr-auto flex w-full items-center gap-1 py-1 text-[13px] font-medium hover:underline sm:w-auto"
        >
          View details <ChevronRight aria-hidden className="size-3" />
        </button>
        <Button
          variant="outline"
          onClick={onDecline}
          className="h-10 flex-1 rounded-lg sm:h-[35px] sm:flex-none px-3.5 text-[13px] shadow-none"
        >
          Decline
        </Button>
        <Button
          variant="brand"
          onClick={onAccept}
          className="h-10 flex-1 rounded-lg sm:h-[35px] sm:flex-none px-3.5 text-[13px]"
        >
          <Check aria-hidden className="size-3.5" /> Accept
        </Button>
      </div>
    </article>
  )
}
