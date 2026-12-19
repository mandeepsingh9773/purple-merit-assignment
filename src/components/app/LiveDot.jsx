import { cn } from '@/lib/utils'

export default function LiveDot({ className }) {
  return (
    <span aria-hidden className={cn('relative flex size-2', className)}>
      <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-60" />
      <span className="relative size-full rounded-full bg-current" />
    </span>
  )
}
