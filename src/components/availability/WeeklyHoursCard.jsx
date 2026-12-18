import { Shield } from 'lucide-react'
import { DAYS } from '@/lib/schedule'
import DayRow from '@/components/availability/DayRow'

export default function WeeklyHoursCard({ days, onChange }) {
  const replaceDay = (index, day) =>
    onChange(days.map((current, position) => (position === index ? day : current)))

  const copyDay = (from, targets) =>
    onChange(
      days.map((day, index) =>
        targets.includes(index) ? { enabled: true, blocks: days[from].blocks } : day
      )
    )

  return (
    <section className="rounded-2xl border bg-card p-4 sm:p-6">
      <h2 className="text-[17px] leading-[21px] font-semibold">Weekly hours</h2>
      <p className="mt-1 text-sm leading-[18px] text-muted-foreground">
        Choose the hours you’re open each week. Fans and brands can only request calls inside these
        times.
      </p>
      <ul className="mt-[18px] divide-y">
        {DAYS.map((name, index) => (
          <DayRow
            key={name}
            index={index}
            days={days}
            onChange={(day) => replaceDay(index, day)}
            onCopy={(targets) => copyDay(index, targets)}
          />
        ))}
      </ul>
      <p className="mt-[18px] flex gap-2.5 rounded-xl bg-muted px-3.5 py-3 text-[13px] leading-[18px]">
        <Shield aria-hidden className="mt-0.5 size-3.5 shrink-0" />
        Every request needs your approval. Pending requests hold the slot for 48 hours, then expire
        with a full refund.
      </p>
    </section>
  )
}
