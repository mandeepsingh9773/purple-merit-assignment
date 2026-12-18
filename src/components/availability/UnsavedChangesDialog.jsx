import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'

const COPY = {
  leave: {
    title: 'Save your changes?',
    body: 'You changed your availability. If you leave now without saving, those changes are lost.',
    save: 'Save and leave',
    stay: 'Keep editing',
  },
  tab: {
    title: 'Save changes to availability?',
    body: 'You changed your availability. Save your changes before you go to Pricing.',
    save: 'Save availability',
    stay: 'Stay on Availability',
  },
}

export default function UnsavedChangesDialog({ kind, saving, onDiscard, onSave, onStay }) {
  const copy = COPY[kind]
  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onStay()}>
      <DialogContent
        showCloseButton={false}
        className="flex flex-col gap-3.5 rounded-[20px] p-6 sm:max-w-[440px]"
      >
        <DialogTitle className="text-lg leading-[23px]">{copy.title}</DialogTitle>
        <DialogDescription className="text-sm leading-[21px]">{copy.body}</DialogDescription>
        <div className="flex gap-2.5">
          <Button
            variant="outline"
            disabled={saving}
            onClick={onDiscard}
            className="h-[42px] flex-1 rounded-lg shadow-none"
          >
            Discard
          </Button>
          <Button
            variant="brand"
            disabled={saving}
            onClick={onSave}
            className="h-[42px] flex-1 rounded-lg"
          >
            {saving ? 'Saving…' : copy.save}
          </Button>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={onStay}
          className="text-[13px] leading-[17px] font-medium text-muted-foreground hover:underline"
        >
          {copy.stay}
        </button>
      </DialogContent>
    </Dialog>
  )
}
