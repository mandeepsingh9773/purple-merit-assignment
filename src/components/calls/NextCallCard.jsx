import { firstName, formatDate, formatDuration, formatTime } from '@/lib/schedule'
import { notDesigned } from '@/lib/notify'
import { describeCall, isToday } from '@/components/calls/callText'
import { Button } from '@/components/ui/button'
import Chip from '@/components/app/Chip'
import InitialAvatar from '@/components/app/InitialAvatar'

function getCopy(call, { phase, startsIn }) {
  if (phase === 'live') {
    return {
      when: `started ${formatDuration(-startsIn)} ago`,
      action: 'Join now',
      hint: `${firstName(call.name)} is waiting`,
    }
  }
  if (phase === 'joinable') {
    return {
      when: `in ${formatDuration(startsIn)}`,
      action: 'Open lobby',
      hint: 'Lobby is open. Check your camera and mic first.',
    }
  }
  return {
    when: startsIn === null ? formatDate(call.date) : `in ${formatDuration(startsIn)}`,
    action: 'Open lobby',
    hint: 'Opens 10 min before your call starts',
  }
}

export default function NextCallCard({ call, status }) {
  const copy = getCopy(call, status)
  return (
    <section className="rounded-2xl border bg-card p-5">
      <div className="flex items-center justify-between">
        <Chip tone={status.phase === 'live' ? 'live' : 'brand'}>Next call</Chip>
        <p className="text-xs text-muted-foreground">{copy.when}</p>
      </div>
      <div className="mt-3.5 flex items-center gap-3">
        <InitialAvatar name={call.name} className="size-10 text-base" />
        <div>
          <h2 className="text-[15px] leading-5 font-semibold">{call.name}</h2>
          <p className="mt-[3px] text-xs text-muted-foreground">
            {isToday(call) ? 'Today' : formatDate(call.date)} · {formatTime(call.start)} ·{' '}
            {describeCall(call)}
          </p>
        </div>
      </div>
      <Button
        variant="brand"
        disabled={status.phase === 'upcoming'}
        onClick={() => notDesigned('The call room')}
        className="mt-3.5 h-10 sm:h-[33px] w-full rounded-lg text-[13px] disabled:bg-disabled disabled:text-disabled-foreground"
      >
        {copy.action}
      </Button>
      <p className="mt-3.5 text-[11px] leading-[14px] text-tertiary">{copy.hint}</p>
    </section>
  )
}
