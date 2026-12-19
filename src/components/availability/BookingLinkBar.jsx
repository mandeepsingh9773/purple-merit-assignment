import { useEffect, useState } from 'react'
import { ArrowUpRight, Check, Globe } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { notDesigned, notify } from '@/lib/notify'
import { Button } from '@/components/ui/button'

export default function BookingLinkBar() {
  const { user } = useAuth()
  const link = `creator.link/${user.username}`

  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      notify('Booking link copied')
    } catch {
      notify('Couldn’t copy the link. Select it and copy it yourself.')
    }
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-20 sm:right-8 sm:bottom-6 sm:left-auto flex items-center gap-2.5 rounded-2xl border bg-card p-2.5 pl-4 shadow-[0_8px_24px_0_#0000001f]">
      <Globe aria-hidden className="size-4 shrink-0 max-[380px]:hidden" />
      <div className="min-w-0 flex-1 sm:max-w-[180px]">
        <p className="truncate text-[11px] leading-[14px] text-tertiary">Your booking page</p>
        <p className="truncate text-[13px] leading-[17px] font-medium">{link}</p>
      </div>
      <Button
        variant="outline"
        onClick={copy}
        className="h-[35px] w-[86px] rounded-lg px-0 text-[13px] shadow-none has-[>svg]:px-0"
      >
        {copied ? (
          <>
            <Check aria-hidden className="size-3.5 animate-in zoom-in-50" /> Copied
          </>
        ) : (
          'Copy'
        )}
      </Button>
      <Button
        onClick={() => notDesigned('The public booking page')}
        className="h-[35px] rounded-lg px-3.5 text-[13px]"
      >
        <ArrowUpRight aria-hidden className="size-3.5" /> Open
      </Button>
    </div>
  )
}
