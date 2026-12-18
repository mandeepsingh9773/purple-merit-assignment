import { useState } from 'react'
import { Wallet } from 'lucide-react'
import { cn } from '@/lib/utils'
import { firstName, formatDate, formatPrice, formatTime } from '@/lib/schedule'
import { describeCall } from '@/components/calls/callText'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Textarea } from '@/components/ui/textarea'

const REASONS = [
  'I’m not available then',
  'Not something I offer',
  'Fully booked this week',
  'Other',
]
const MAX_MESSAGE = 300

export default function DeclineDialog({ request, onClose, onConfirm }) {
  const [reason, setReason] = useState(REASONS[0])
  const [message, setMessage] = useState('')
  const [sendLink, setSendLink] = useState(true)
  const name = firstName(request.name)

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex flex-col gap-[18px] rounded-[20px] p-5 sm:p-7 sm:max-w-[560px]">
        <div>
          <DialogTitle className="text-xl leading-[25px]">Decline {name}’s request?</DialogTitle>
          <DialogDescription className="mt-1 text-[13px] leading-[17px]">
            {formatDate(request.date)} · {formatTime(request.start)} · {describeCall(request)} ·{' '}
            {formatPrice(request.price)}
          </DialogDescription>
        </div>

        <fieldset>
          <legend className="text-[13px] leading-[17px] font-medium">Reason</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {REASONS.map((option) => (
              <label
                key={option}
                className={cn(
                  'relative flex h-[33px] cursor-pointer items-center rounded-full border px-3 text-[13px] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
                  reason === option && 'border-ink bg-ink text-white'
                )}
              >
                <input
                  type="radio"
                  name="reason"
                  checked={reason === option}
                  onChange={() => setReason(option)}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="decline-message" className="text-[13px] leading-[17px] font-medium">
            Message for {name} <span className="font-normal text-tertiary">(optional)</span>
          </label>
          <p className="mt-1.5 text-[13px] leading-[17px] text-muted-foreground">
            {name} will see this. A short note on why helps them rebook.
          </p>
          <div className="relative mt-1.5">
            <Textarea
              id="decline-message"
              maxLength={MAX_MESSAGE}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={`e.g. “So sorry ${name}, I’m travelling that week. Please pick another time that works for you.”`}
              className="h-[112px] resize-none rounded-lg px-4 pt-3 pb-6 text-base leading-[21px] sm:h-[91px] sm:text-sm sm:leading-[21px] shadow-none"
            />
            <span className="absolute right-4 bottom-2 text-[11px] leading-[14px] text-tertiary">
              {message.length} / {MAX_MESSAGE}
            </span>
          </div>
        </div>

        <label className="flex cursor-pointer gap-2.5">
          <Checkbox
            checked={sendLink}
            onCheckedChange={(checked) => setSendLink(checked === true)}
            className="size-[18px]"
          />
          <span>
            <span className="block text-sm leading-[18px] font-medium">
              Send my booking link so {name} can pick another time
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              They’ll see your open times for the next 30 days.
            </span>
          </span>
        </label>

        <p className="flex min-h-[37px] items-center gap-2 rounded-lg bg-muted px-3 py-2 text-[13px]">
          <Wallet aria-hidden className="size-3.5 shrink-0" />
          {name} gets the {formatPrice(request.price)} back automatically.
        </p>

        <div className="flex justify-end gap-2.5">
          <Button
            variant="outline"
            onClick={onClose}
            className="h-[42px] flex-1 rounded-lg px-[18px] sm:flex-none shadow-none"
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="h-[42px] flex-1 rounded-lg px-[18px] sm:flex-none"
          >
            Decline request
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
