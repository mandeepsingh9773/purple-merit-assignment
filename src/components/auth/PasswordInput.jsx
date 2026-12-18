import { useState } from 'react'
import { EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import eye from '@/assets/icons/eye.svg'

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="relative">
      <Input type={visible ? 'text' : 'password'} className="pr-12" {...props} />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        className="absolute top-1/2 right-4 -translate-y-1/2 rounded-sm"
      >
        {visible ? <EyeOff className="size-5" strokeWidth={1.5} /> : <img src={eye} alt="" />}
      </button>
    </div>
  )
}
