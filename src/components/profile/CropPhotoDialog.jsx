import { useEffect, useRef, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { cropToDataUrl, loadImage } from '@/lib/image'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Slider } from '@/components/ui/slider'
import imageSmall from '@/assets/icons/image-sm.svg'
import imageLarge from '@/assets/icons/image-lg.svg'

const PREVIEW = 376
const RING = 280
const MAX_ZOOM = 3
const percent = (units) => `${(units / PREVIEW) * 100}%`
const ARROW_STEPS = {
  ArrowLeft: [-10, 0],
  ArrowRight: [10, 0],
  ArrowUp: [0, -10],
  ArrowDown: [0, 10],
}

function DialogActions({ onCancel, label, onConfirm }) {
  return (
    <div className="flex w-full gap-3">
      <Button variant="ghost" onClick={onCancel} className="h-12 flex-1 text-muted-foreground">
        Cancel
      </Button>
      <Button size="xl" onClick={onConfirm} className="flex-1">
        {label}
      </Button>
    </div>
  )
}

// Crop math uses a 376-unit preview: `offset` moves the image centre from the preview centre.
// It is drawn in percentages, so the preview can shrink on small screens.
function Cropper({ image, onCancel, onSave }) {
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const drag = useRef(null)

  const scaleFor = (nextZoom) =>
    (PREVIEW / Math.min(image.naturalWidth, image.naturalHeight)) * nextZoom
  const scale = scaleFor(zoom)

  // Keeps the preview fully covered by the image.
  function clamp({ x, y }, nextScale) {
    const maxX = (image.naturalWidth * nextScale - PREVIEW) / 2
    const maxY = (image.naturalHeight * nextScale - PREVIEW) / 2
    return {
      x: Math.max(-maxX, Math.min(maxX, x)),
      y: Math.max(-maxY, Math.min(maxY, y)),
    }
  }

  function handleZoom([nextZoom]) {
    const ratio = nextZoom / zoom
    setZoom(nextZoom)
    setOffset(clamp({ x: offset.x * ratio, y: offset.y * ratio }, scaleFor(nextZoom)))
  }

  function handlePointerDown(event) {
    event.currentTarget.setPointerCapture(event.pointerId)
    const unit = event.currentTarget.getBoundingClientRect().width / PREVIEW
    drag.current = { unit, x: event.clientX, y: event.clientY, offset }
  }

  function handlePointerMove(event) {
    if (!drag.current) return
    const { unit, x, y, offset: from } = drag.current
    setOffset(
      clamp(
        { x: from.x + (event.clientX - x) / unit, y: from.y + (event.clientY - y) / unit },
        scale
      )
    )
  }

  function endDrag() {
    drag.current = null
  }

  function handleKeyDown(event) {
    const step = ARROW_STEPS[event.key]
    if (!step) return
    event.preventDefault()
    setOffset(clamp({ x: offset.x + step[0], y: offset.y + step[1] }, scale))
  }

  function handleSave() {
    const size = RING / scale
    onSave(
      cropToDataUrl(image, {
        x: image.naturalWidth / 2 - offset.x / scale - size / 2,
        y: image.naturalHeight / 2 - offset.y / scale - size / 2,
        size,
      })
    )
  }

  return (
    <>
      <div
        role="group"
        tabIndex={0}
        aria-label="Photo position. Drag or use the arrow keys to move."
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={handleKeyDown}
        className="relative aspect-square w-full shrink-0 cursor-grab touch-none overflow-hidden rounded-xl active:cursor-grabbing"
      >
        <img
          src={image.src}
          alt="Your upload"
          draggable={false}
          className="absolute max-w-none -translate-1/2 select-none"
          style={{
            width: percent(image.naturalWidth * scale),
            height: percent(image.naturalHeight * scale),
            left: percent(PREVIEW / 2 + offset.x),
            top: percent(PREVIEW / 2 + offset.y),
          }}
        />
        <div className="pointer-events-none absolute rounded-full border-2 border-white shadow-[0_0_0_400px_rgb(0_0_0/0.3)]"
          style={{ inset: percent((PREVIEW - RING) / 2) }}
        />
      </div>
      <div className="flex w-full items-center gap-3.5">
        <img src={imageSmall} alt="" />
        <Slider
          aria-label="Zoom"
          min={1}
          max={MAX_ZOOM}
          step={0.01}
          value={[zoom]}
          onValueChange={handleZoom}
        />
        <img src={imageLarge} alt="" />
      </div>
      <DialogActions onCancel={onCancel} label="Save Photo" onConfirm={handleSave} />
    </>
  )
}

export default function CropPhotoDialog({ file, onCancel, onSave, onRetry }) {
  const [image, setImage] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    const url = URL.createObjectURL(file)
    setImage(null)
    setFailed(false)
    loadImage(url).then(
      (loaded) => active && setImage(loaded),
      () => active && setFailed(true)
    )
    return () => {
      active = false
      URL.revokeObjectURL(url)
    }
  }, [file])

  return (
    <Dialog open onOpenChange={(open) => !open && onCancel()}>
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-white/20"
        className="flex flex-col items-center gap-5 rounded-[20px] border-0 p-5 font-inter shadow-[0_12px_40px_0_#00000040] sm:max-w-[440px] sm:p-8"
      >
        <DialogTitle className="text-[22px] leading-[27px] font-bold">
          {failed ? 'Upload failed' : 'Crop your photo'}
        </DialogTitle>
        <DialogDescription className="text-center text-[13px] leading-4">
          {failed
            ? "We couldn't read this image. Please try again."
            : 'For best results, use a PNG or JPG image at least 300 × 300px.'}
        </DialogDescription>
        {image && <Cropper image={image} onCancel={onCancel} onSave={onSave} />}
        {failed && (
          <>
            <div className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-xl bg-muted text-[13px] text-muted-foreground">
              <span className="flex size-14 items-center justify-center rounded-full bg-card">
                <ImageOff aria-hidden className="size-6" />
              </span>
              No preview available
            </div>
            <DialogActions onCancel={onCancel} label="Try Again" onConfirm={onRetry} />
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
