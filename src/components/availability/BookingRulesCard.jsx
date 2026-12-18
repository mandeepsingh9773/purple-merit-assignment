import { RECOMMENDED_RULES } from '@/services/mockBookings'
import OptionSelect from '@/components/availability/OptionSelect'

const RULES = [
  {
    id: 'gap',
    label: 'Break between calls',
    options: ['No break', '5 min', '10 min', '15 min', '30 min'],
  },
  {
    id: 'notice',
    label: 'Notice before a booking',
    options: ['2 hours', '12 hours', '24 hours', '48 hours'],
  },
  {
    id: 'window',
    label: 'Book up to',
    options: ['7 days ahead', '14 days ahead', '30 days ahead', '60 days ahead'],
  },
]

export default function BookingRulesCard({ rules, onChange }) {
  return (
    <section className="rounded-2xl border bg-card p-5">
      <h2 className="text-base leading-5 font-semibold">Booking rules</h2>
      <p className="mt-3.5 text-xs text-muted-foreground">
        Recommended settings — most creators keep these.
      </p>
      <div className="mt-3.5 flex flex-col gap-3.5">
        {RULES.map((rule) => (
          <div key={rule.id} className="flex items-center justify-between text-[13px]">
            {rule.label}
            <OptionSelect
              label={rule.label}
              value={rules[rule.id]}
              options={rule.options}
              onChange={(value) => onChange({ ...rules, [rule.id]: value })}
              className="h-[31px]! gap-1.5 rounded-lg px-2.5 text-[13px] shadow-none"
            />
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onChange(RECOMMENDED_RULES)}
        className="mt-3.5 text-xs font-medium hover:underline"
      >
        Reset to recommended
      </button>
    </section>
  )
}
