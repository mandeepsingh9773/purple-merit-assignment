import { useRef, useState } from 'react'
import { getPhotoError } from '@/lib/image'
import { cn } from '@/lib/utils'
import FormError from '@/components/FormError'
import CropPhotoDialog from '@/components/profile/CropPhotoDialog'
import userIcon from '@/assets/icons/user.svg'

export default function AvatarPicker({ avatar, error, onChange, onError }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const openPicker = () => inputRef.current.click()

  function handleFile(event) {
    const picked = event.target.files[0]
    event.target.value = '' // lets the same file be picked again
    if (!picked) return
    const problem = getPhotoError(picked)
    onError(problem)
    setFile(problem ? null : picked)
  }

  return (
    <div className="flex flex-col items-center gap-1.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        aria-label="Profile photo"
        onChange={handleFile}
        className="hidden"
      />
      <button
        type="button"
        onClick={openPicker}
        aria-label={avatar ? 'Replace profile photo' : 'Add profile photo'}
        aria-describedby="avatar-error"
        className="relative size-[90px] rounded-full"
      >
        {avatar ? (
          <img src={avatar} alt="" className="size-full rounded-full object-cover" />
        ) : (
          <>
            <span
              className={cn(
                'flex size-full items-center justify-center rounded-full bg-[#d9d9d9]',
                error && 'ring-2 ring-destructive'
              )}
            >
              <img src={userIcon} alt="" />
            </span>
            <span className="absolute right-0 bottom-0 flex size-[22px] items-center justify-center rounded-full bg-foreground text-sm leading-none font-bold text-white">
              +
            </span>
          </>
        )}
      </button>
      {avatar && (
        <button
          type="button"
          onClick={openPicker}
          className="text-[13px] leading-4 font-medium text-muted-foreground underline"
        >
          Replace Photo
        </button>
      )}
      <FormError id="avatar-error" className="mt-1">
        {error}
      </FormError>
      {file && (
        <CropPhotoDialog
          file={file}
          onCancel={() => setFile(null)}
          onRetry={() => {
            setFile(null)
            openPicker()
          }}
          onSave={(photo) => {
            setFile(null)
            onChange(photo)
          }}
        />
      )}
    </div>
  )
}
