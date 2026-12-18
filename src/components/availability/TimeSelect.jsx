import { formatTime } from '@/lib/schedule'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export default function TimeSelect({ label, value, options, isDisabled, note, onChange }) {
  return (
    <Select value={String(value)} onValueChange={(next) => onChange(Number(next))}>
      <SelectTrigger
        aria-label={label}
        className="h-[34px]! min-w-0 flex-1 rounded-lg bg-card px-2 max-[380px]:justify-center max-[380px]:px-1 max-[380px]:[&>svg]:hidden sm:w-[104px] sm:flex-none sm:px-2.5 text-[13px] shadow-none"
      >
        <SelectValue>{formatTime(value)}</SelectValue>
      </SelectTrigger>
      <SelectContent position="popper" className="max-h-[260px] w-[190px] rounded-xl">
        {options.map((time) => {
          const disabled = isDisabled?.(time)
          return (
            <SelectItem
              key={time}
              value={String(time)}
              disabled={disabled}
              className="h-[31px] text-[13px]"
            >
              {formatTime(time)}
              {disabled && <span className="text-[10px]">In use</span>}
            </SelectItem>
          )
        })}
        {note && (
          <p className="mt-1 border-t px-2 py-1.5 text-[11px] leading-[14px] text-tertiary">
            {note}
          </p>
        )}
      </SelectContent>
    </Select>
  )
}
