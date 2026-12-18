import { useState } from 'react'
import { DAYS, formatBlocks } from '@/lib/schedule'
import { sameBlocks } from '@/components/availability/blocks'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

const WEEKDAYS = [0, 1, 2, 3, 4]

const listDays = (indexes) =>
  new Intl.ListFormat('en-GB').format(indexes.map((index) => DAYS[index].slice(0, 3)))

function CopyForm({ days, from, onCopy, onCancel }) {
  const { blocks } = days[from]
  const others = days.map((_, index) => index).filter((index) => index !== from)
  const matching = others.filter(
    (index) => days[index].enabled && sameBlocks(days[index].blocks, blocks)
  )
  const changeable = others.filter((index) => !matching.includes(index))

  // Start with the weekdays ticked. Once those match, offer the other days that are on.
  const [selected, setSelected] = useState(() => {
    const weekdays = changeable.filter((index) => WEEKDAYS.includes(index))
    return weekdays.length ? weekdays : changeable.filter((index) => days[index].enabled)
  })

  const toggle = (index) =>
    setSelected((current) =>
      current.includes(index) ? current.filter((item) => item !== index) : [...current, index]
    )

  return (
    <>
      <h3 className="text-sm leading-[18px] font-semibold">Copy {DAYS[from]}’s hours to</h3>
      <p className="mt-2.5 text-xs text-muted-foreground">{formatBlocks(blocks)}</p>
      {matching.length > 0 && (
        <p className="mt-2.5 rounded-lg bg-muted px-2.5 py-2 text-xs">
          {listDays(matching)} already {matching.length === 1 ? 'has' : 'have'} these hours.
        </p>
      )}
      <div className="mt-2.5 flex flex-col gap-2.5">
        {others.map((index) => {
          const matches = matching.includes(index)
          return (
            <label
              key={index}
              className="flex h-[26px] items-center gap-2.5 text-[13px] has-disabled:text-tertiary"
            >
              <Checkbox
                className="size-[18px]"
                disabled={matches}
                checked={matches || selected.includes(index)}
                onCheckedChange={() => toggle(index)}
              />
              {DAYS[index]}
              <span className="ml-auto text-[11px] text-tertiary">
                {matches ? 'Same hours' : !days[index].enabled && 'Turns it on'}
              </span>
            </label>
          )
        })}
      </div>
      <p className="mt-2.5 text-[11px] leading-[14px] text-tertiary">
        Replaces the hours on the days you pick.
      </p>
      <div className="mt-2.5 flex justify-end gap-2">
        <Button
          variant="outline"
          onClick={onCancel}
          className="h-[35px] rounded-lg px-3.5 text-[13px] shadow-none"
        >
          Cancel
        </Button>
        <Button
          variant="brand"
          disabled={selected.length === 0}
          onClick={() => onCopy(selected)}
          className="h-[35px] rounded-lg px-3.5 text-[13px] disabled:bg-disabled disabled:text-disabled-foreground"
        >
          {selected.length === 1 ? `Copy to ${DAYS[selected[0]]}` : `Copy to ${selected.length} days`}
        </Button>
      </div>
    </>
  )
}

export default function CopyHoursPopover({ days, from, onCopy }) {
  const [open, setOpen] = useState(false)
  const day = days[from]
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={!day.enabled || day.blocks.length === 0}
        aria-label={`Copy ${DAYS[from]}’s hours`}
        className="-m-2 p-2 text-xs font-medium hover:underline disabled:text-disabled-foreground disabled:no-underline"
      >
        Copy
      </PopoverTrigger>
      <PopoverContent align="end" className="w-[280px] rounded-2xl p-4">
        <CopyForm
          days={days}
          from={from}
          onCancel={() => setOpen(false)}
          onCopy={(targets) => {
            onCopy(targets)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
