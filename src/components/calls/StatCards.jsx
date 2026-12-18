import { Radio, TrendingUp } from 'lucide-react'

const STATS = ['Total live streams', 'Total video calls', 'Total audio calls', 'Total bookings']

export default function StatCards() {
  return (
    <ul className="grid grid-cols-2 gap-3 border-b sm:gap-6 pb-6 xl:grid-cols-4">
      {STATS.map((label) => (
        <li key={label} className="flex min-h-[116px] flex-col justify-between gap-3 rounded-xl border p-3 sm:min-h-[134px] sm:p-4">
          <div className="flex gap-2">
            <Radio aria-hidden className="mt-0.5 size-4 text-muted-foreground" />
            <div>
              <p className="text-[13px] leading-[18px] text-muted-foreground sm:text-sm sm:leading-[21px]">{label}</p>
              <p className="mt-1 text-xl leading-5 font-semibold">1,000</p>
            </div>
          </div>
          <p className="flex items-center gap-1.5 text-xs text-[#1c6b35] sm:text-sm">
            <TrendingUp aria-hidden className="size-4" />
            +12 from last week
          </p>
        </li>
      ))}
    </ul>
  )
}
