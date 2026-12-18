import { Phone, Video } from 'lucide-react'
import { formatPrice } from '@/lib/schedule'

const PRICES = [
  { icon: Video, label: 'Video call · 30 min', price: 1500 },
  { icon: Phone, label: 'Voice call · 15 min', price: 800 },
]

// The design has a Pricing tab but no screen for it, so this only lists the prices used elsewhere.
export default function PricingPanel() {
  return (
    <section className="max-w-[716px] rounded-2xl border bg-card p-4 sm:p-6">
      <h2 className="text-[17px] leading-[21px] font-semibold">Call prices</h2>
      <p className="mt-1 text-sm text-muted-foreground">What fans pay for each type of call.</p>
      <ul className="mt-4 divide-y text-sm">
        {PRICES.map(({ icon: Icon, label, price }) => (
          <li key={label} className="flex items-center gap-2.5 py-4">
            <Icon aria-hidden className="size-4 text-muted-foreground" />
            {label}
            <span className="ml-auto font-semibold">{formatPrice(price)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
