import { Check } from 'lucide-react'
import { toast } from 'sonner'

export function notify(message, { undo } = {}) {
  toast.custom(
    (id) => (
      <div className="mx-auto flex min-h-[41px] w-max max-w-[calc(100vw-2rem)] items-center gap-3 rounded-lg bg-ink px-4 py-2 font-sans text-[13px] text-white shadow-[0_8px_24px_0_#00000040]">
        <Check aria-hidden className="size-4 shrink-0" />
        <span className="min-w-0">{message}</span>
        {undo && (
          <button
            type="button"
            onClick={() => {
              undo()
              toast.dismiss(id)
            }}
            className="ml-1 shrink-0 font-semibold underline underline-offset-2"
          >
            Undo
          </button>
        )}
      </div>
    ),
    { duration: undo ? 8000 : 4000 }
  )
}

// For links whose destination has no screen in the Figma file.
export const notDesigned = (label) => notify(`${label} isn’t part of this mockup yet`)
