import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useNavigateWhileMounted } from '@/hooks/useNavigateWhileMounted'
import { useSubmit } from '@/hooks/useSubmit'
import { isValidEmail } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FormError from '@/components/FormError'
import { AuthCard } from '@/components/auth/AuthCard'
import WelcomeHeader from '@/components/auth/WelcomeHeader'
import deviceMobile from '@/assets/icons/device-mobile.svg'
import google from '@/assets/icons/google.svg'
import apple from '@/assets/icons/apple.svg'

const PROVIDERS = [
  { id: 'google', label: 'Sign in with Google', icon: google },
  { id: 'apple', label: 'Sign in with Apple', icon: apple },
]

export default function EmailPage() {
  const { pending, submitEmail, logInWithProvider } = useAuth()
  const navigate = useNavigateWhileMounted()
  const [email, setEmail] = useState(pending.email)
  const { submit, busy, error, setError, fieldRef } = useSubmit(async () => {
    if (!isValidEmail(email.trim())) throw new Error('Enter a valid email address.')
    const exists = await submitEmail(email)
    navigate(exists ? '/auth/password' : '/auth/create-password')
  })
  const [provider, setProvider] = useState('')

  async function continueWith(id) {
    setProvider(id)
    try {
      await logInWithProvider(id)
    } finally {
      setProvider('')
    }
  }

  return (
    <AuthCard>
      <form noValidate onSubmit={submit} className="flex flex-col gap-6 px-6 pt-8 pb-6 sm:px-12 sm:pt-12 sm:pb-8">
        <WelcomeHeader
          label="Email"
          inputId="email"
          switchTo="/auth/phone"
          switchIcon={deviceMobile}
          switchLabel="Use Mobile Number"
        />
        <div ref={fieldRef} className="flex flex-col gap-2">
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              setError('')
            }}
            aria-invalid={Boolean(error)}
            aria-describedby="email-error"
          />
          <FormError id="email-error">{error}</FormError>
        </div>
        <Button
          type="submit"
          size="xl"
          className="font-semibold"
          disabled={!email.trim()}
          loading={busy}
        >
          Continue with Email
        </Button>
      </form>
      <div className="flex flex-col gap-3 border-t border-border-subtle px-6 pt-6 pb-8 sm:px-12 sm:pt-8 sm:pb-12">
        {PROVIDERS.map(({ id, label, icon }) => (
          <Button
            key={id}
            variant="secondary"
            loading={provider === id}
            disabled={Boolean(provider) && provider !== id}
            onClick={() => continueWith(id)}
            className="h-[42px] gap-2.5 rounded-xl text-base font-semibold"
          >
            {provider !== id && <img src={icon} alt="" />}
            {label}
          </Button>
        ))}
      </div>
    </AuthCard>
  )
}
