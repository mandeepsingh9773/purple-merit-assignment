import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'
import arrowLeft from '@/assets/icons/arrow-left.svg'

export function AuthCard({ className, ...props }) {
  return (
    <section
      className={cn(
        'w-full max-w-[560px] overflow-hidden rounded-3xl border bg-card shadow-card',
        className
      )}
      {...props}
    />
  )
}

// Card used by every step after the first: back arrow, then optional email chip and heading.
export function AuthStepCard({ backTo, email, title, description, children }) {
  return (
    <AuthCard className="flex flex-col gap-6 p-6 sm:p-12">
      <Link to={backTo} aria-label="Go back" className="w-fit rounded-sm">
        <img src={arrowLeft} alt="" />
      </Link>
      {email && (
        <div className="flex h-14 items-center justify-between gap-4 rounded-lg bg-muted px-4">
          <span className="truncate">{email}</span>
          <Link to="/auth" className="font-semibold text-ink hover:underline">
            Edit
          </Link>
        </div>
      )}
      <div className="flex flex-col gap-1">
        <h1 className="text-lg leading-7 font-medium">{title}</h1>
        <p className="break-words text-muted-foreground">{description}</p>
      </div>
      {children}
    </AuthCard>
  )
}
