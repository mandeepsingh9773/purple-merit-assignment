import { cn } from '@/lib/utils'

const TONES = {
  neutral: 'bg-muted text-muted-foreground',
  urgent: 'bg-[#fff1dc] text-[#8a5200]',
  live: 'bg-[#e3f5e8] text-[#1c6b35]',
  brand: 'bg-[#eeeaff] text-brand',
}

export default function Chip({ tone = 'neutral', icon: Icon, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex h-[22px] shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[11px] leading-[14px] font-medium whitespace-nowrap',
        TONES[tone],
        className
      )}
    >
      {Icon && <Icon aria-hidden className="size-3" />}
      {children}
    </span>
  )
}
