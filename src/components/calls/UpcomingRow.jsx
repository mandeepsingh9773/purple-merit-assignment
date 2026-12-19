import { Clock, Ellipsis, Phone, Video } from 'lucide-react'
import { dayOfMonth, formatDuration, weekday } from '@/lib/schedule'
import { notDesigned } from '@/lib/notify'
import { callSummary, isToday } from '@/components/calls/callText'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Chip from '@/components/app/Chip'
import LiveDot from '@/components/app/LiveDot'
import InitialAvatar from '@/components/app/InitialAvatar'

function CallStatus({ status, onView }) {
  const { phase, startsIn } = status
  // On phones this sits on its own line, under the name and the menu button.
  const wrapper = 'order-last flex w-full items-center justify-between gap-4 sm:order-none sm:w-auto'
  if (startsIn === null) {
    return (
      <div className={wrapper}>
        <Button
          variant="outline"
          onClick={onView}
          className="h-10 w-full rounded-lg px-3.5 text-[13px] shadow-none sm:h-[35px] sm:w-auto"
        >
          Details
        </Button>
      </div>
    )
  }
  return (
    <div className={wrapper}>
      {phase === 'live' ? (
        <Chip tone="live" className="h-7 text-xs">
          <LiveDot className="size-1.5" /> Live
        </Chip>
      ) : (
        <Chip
          icon={Clock}
          tone={phase === 'joinable' ? 'urgent' : 'neutral'}
          className="h-7 text-xs"
        >
          Starts in {formatDuration(startsIn)}
        </Chip>
      )}
      {phase !== 'upcoming' && (
        <Button
          variant="brand"
          onClick={() => notDesigned('The call room')}
          className="h-10 rounded-lg sm:h-[33px] px-3.5 text-[13px]"
        >
          <Video aria-hidden className="size-3.5" /> {phase === 'live' ? 'Join now' : 'Join'}
        </Button>
      )}
    </div>
  )
}

export default function UpcomingRow({ call, status, onView, onCancel }) {
  const KindIcon = call.kind === 'video' ? Video : Phone
  return (
    <div className="flex min-h-[87px] flex-wrap items-center gap-3 p-4 sm:flex-nowrap sm:gap-4 sm:px-5">
      <div className="flex size-[54px] shrink-0 flex-col items-center justify-center rounded-xl bg-muted">
        <span className="text-[10px] leading-[13px] font-medium text-muted-foreground uppercase">
          {isToday(call) ? 'Today' : weekday(call.date)}
        </span>
        <span className="text-lg leading-[23px] font-semibold">{dayOfMonth(call.date)}</span>
      </div>
      <div className="flex min-w-0 flex-1 gap-2">
        <InitialAvatar name={call.name} />
        <div className="min-w-0">
          <h3 className="text-sm leading-[18px] font-semibold">{call.name}</h3>
          <p className="mt-1 flex items-start gap-2 sm:items-center text-[13px] leading-[17px] text-muted-foreground">
            <KindIcon aria-hidden className="mt-0.5 size-[13px] shrink-0 sm:mt-0" />
            <span className="sm:truncate">{callSummary(call)}</span>
          </p>
        </div>
      </div>
      <CallStatus status={status} onView={onView} />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            aria-label={`More options for ${call.name}`}
            className="size-10 rounded-lg sm:size-[34px] shadow-none"
          >
            <Ellipsis aria-hidden />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[200px] rounded-xl p-1.5">
          <DropdownMenuItem variant="destructive" onSelect={onCancel} className="h-[35px] px-3">
            Cancel call
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
