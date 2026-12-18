import { useState } from 'react'
import { Check, Plus, X } from 'lucide-react'
import { DAYS, formatTimeRange } from '@/lib/schedule'
import {
  addBlock,
  endOptions,
  isTaken,
  startOptions,
  suggestBlock,
  withValidEnd,
} from '@/components/availability/blocks'
import { Checkbox } from '@/components/ui/checkbox'
import CopyHoursPopover from '@/components/availability/CopyHoursPopover'
import TimeSelect from '@/components/availability/TimeSelect'

const iconButton =
  'flex size-7 shrink-0 items-center justify-center rounded-md hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none'

function BlockEditor({ blocks, value, onChange, onConfirm, onCancel }) {
  return (
    <div className="flex h-[42px] w-full items-center gap-1.5 rounded-xl sm:w-auto border bg-card px-1.5">
      <TimeSelect
        label="Start time"
        value={value.start}
        options={startOptions()}
        isDisabled={(time) => isTaken(blocks, time)}
        note="Times already in your hours are greyed out."
        onChange={(start) => onChange(withValidEnd(blocks, { start, end: value.end }))}
      />
      –
      <TimeSelect
        label="End time"
        value={value.end}
        options={endOptions(blocks, value.start)}
        onChange={(end) => onChange({ ...value, end })}
      />
      <button type="button" aria-label="Add these hours" onClick={onConfirm} className={iconButton}>
        <Check className="size-3.5" />
      </button>
      <button type="button" aria-label="Cancel" onClick={onCancel} className={iconButton}>
        <X className="size-3.5" />
      </button>
    </div>
  )
}

export default function DayRow({ index, days, onChange, onCopy }) {
  const day = days[index]
  const name = DAYS[index]
  const [editing, setEditing] = useState(null)

  function toggle(enabled) {
    setEditing(null)
    const blocks = enabled && day.blocks.length === 0 ? [{ start: 600, end: 1080 }] : day.blocks
    onChange({ enabled, blocks })
  }

  function removeBlock(block) {
    const blocks = day.blocks.filter((item) => item !== block)
    onChange({ enabled: blocks.length > 0, blocks })
  }

  return (
    <li className="flex min-h-[57px] flex-wrap items-center gap-x-4 gap-y-3 py-3 sm:flex-nowrap">
      <label className="flex flex-1 cursor-pointer items-center gap-4 text-sm font-medium sm:w-[136px] sm:flex-none">
        <Checkbox
          checked={day.enabled}
          onCheckedChange={(checked) => toggle(checked === true)}
          className="size-5 data-[state=checked]:border-brand data-[state=checked]:bg-brand"
        />
        {name}
      </label>

      {day.enabled ? (
        <div className="order-last flex w-full min-w-0 flex-wrap items-center gap-2 sm:order-none sm:w-auto sm:flex-1">
          {day.blocks.map((block) => (
            <span
              key={block.start}
              className="group relative flex h-[33px] items-center rounded-lg border bg-muted px-3 text-[13px]"
            >
              {formatTimeRange(block.start, block.end)}
              <button
                type="button"
                aria-label={`Remove ${formatTimeRange(block.start, block.end)} on ${name}`}
                onClick={() => removeBlock(block)}
                className="absolute -top-2 -right-2 flex size-[18px] items-center justify-center rounded-full bg-ink text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:size-5 pointer-coarse:opacity-100"
              >
                <X className="size-2.5" />
              </button>
            </span>
          ))}
          {editing ? (
            <BlockEditor
              blocks={day.blocks}
              value={editing}
              onChange={setEditing}
              onCancel={() => setEditing(null)}
              onConfirm={() => {
                onChange({ ...day, blocks: addBlock(day.blocks, editing) })
                setEditing(null)
              }}
            />
          ) : (
            <button
              type="button"
              aria-label={`Add hours on ${name}`}
              onClick={() => setEditing(suggestBlock(day.blocks))}
              className="flex size-[33px] items-center justify-center rounded-lg border hover:bg-muted"
            >
              <Plus className="size-3.5" />
            </button>
          )}
        </div>
      ) : (
        <span className="text-[13px] text-tertiary sm:flex-1">Unavailable</span>
      )}

      <CopyHoursPopover
        days={days}
        from={index}
        onCopy={(targets) => {
          setEditing(null)
          onCopy(targets)
        }}
      />
    </li>
  )
}
