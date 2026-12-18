import { CircleAlert } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function FormError({ id, className, children }) {
  if (!children) return null
  return (
    <p
      id={id}
      role="alert"
      className={cn('flex items-center gap-1.5 text-[13px] leading-4 text-error-text', className)}
    >
      <CircleAlert aria-hidden className="size-3.5 shrink-0 text-destructive" />
      {children}
    </p>
  )
}
