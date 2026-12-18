import { cn } from '@/lib/utils'

const TONES = ['bg-[#e9e4ff]', 'bg-[#ffe8d9]', 'bg-[#dff3e6]', 'bg-[#fde2e4]', 'bg-[#dfeefb]']

export default function InitialAvatar({ name, className }) {
  const tone = TONES[name.charCodeAt(0) % TONES.length]
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] font-medium',
        tone,
        className
      )}
    >
      {name[0]}
    </span>
  )
}
