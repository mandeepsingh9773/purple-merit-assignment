import { Calendar, Clock, Phone, Video, Wallet, X } from 'lucide-react'
import { firstName, formatPrice } from '@/lib/schedule'
import { callWhen } from '@/components/calls/callText'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from '@/components/ui/sheet'
import Chip from '@/components/app/Chip'
import InitialAvatar from '@/components/app/InitialAvatar'

function DetailRow({ icon: Icon, label, value, note }) {
  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
        <Icon aria-hidden className="size-[15px]" />
      </span>
      <div>
        <dt className="text-xs text-tertiary">{label}</dt>
        <dd className="mt-0.5 text-sm leading-[18px] font-medium">{value}</dd>
        {note && (
          <dd className="mt-0.5 text-[13px] leading-[17px] text-muted-foreground">{note}</dd>
        )}
      </div>
    </div>
  )
}

// Used for pending requests and, without the footer, for confirmed calls.
export default function CallDetailsSheet({ call, isRequest, onClose, onAccept, onDecline }) {
  const name = firstName(call.name)
  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        showCloseButton={false}
        className="w-full gap-0 overflow-y-auto p-5 sm:w-[500px] sm:max-w-[500px] sm:p-7"
      >
        <div className="flex gap-3.5 border-b pb-5">
          <InitialAvatar name={call.name} className="size-[52px] text-xl" />
          <div className="flex-1">
            <SheetTitle className="text-xl leading-[25px]">{call.name}</SheetTitle>
            <SheetDescription className="mt-1 text-[13px] leading-[17px]">
              {call.handle} · Fan since {call.fanSince}
            </SheetDescription>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              <Chip>{call.history}</Chip>
              {isRequest && (
                <Chip icon={Clock} tone={call.respondIn < 24 ? 'urgent' : 'neutral'}>
                  Respond in {call.respondIn}h
                </Chip>
              )}
            </div>
          </div>
          <SheetClose aria-label="Close" className="self-start rounded-sm">
            <X className="size-[18px] text-muted-foreground" />
          </SheetClose>
        </div>

        <dl className="flex flex-col gap-3.5 pt-5">
          <DetailRow
            icon={call.kind === 'video' ? Video : Phone}
            label="Call"
            value={`${call.kind === 'video' ? 'Video' : 'Voice'} call · ${call.minutes} min`}
          />
          <DetailRow
            icon={Calendar}
            label="When"
            value={`${callWhen(call)} IST`}
            note={
              isRequest &&
              call.hasConflict &&
              '1 other request for this time — the first you accept gets the slot.'
            }
          />
          <DetailRow
            icon={Wallet}
            label="Payment"
            value={`${formatPrice(call.price)} paid`}
            note={
              isRequest &&
              `Held safely until you accept. Refunded to ${name} if you decline or don’t respond.`
            }
          />
        </dl>

        {call.message && (
          <div className="mt-5 rounded-xl bg-muted px-4 py-3.5">
            <p className="text-xs text-tertiary">Message from {name}</p>
            <p className="mt-1.5 text-sm leading-[21px]">“{call.message}”</p>
          </div>
        )}

        {isRequest && (
          <div className="mt-auto flex justify-end gap-2.5 pt-6">
            <Button
              variant="outline"
              onClick={onDecline}
              className="h-[42px] flex-1 rounded-lg px-[18px] sm:flex-none shadow-none"
            >
              Decline
            </Button>
            <Button variant="brand" onClick={onAccept} className="h-[42px] flex-1 rounded-lg px-[18px] sm:flex-none">
              Accept
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
