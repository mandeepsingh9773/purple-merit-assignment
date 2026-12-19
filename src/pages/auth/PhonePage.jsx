import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useNavigateWhileMounted } from '@/hooks/useNavigateWhileMounted'
import { useSubmit } from '@/hooks/useSubmit'
import { formatPhone, isValidPhone } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FormError from '@/components/FormError'
import { AuthCard } from '@/components/auth/AuthCard'
import WelcomeHeader from '@/components/auth/WelcomeHeader'
import envelope from '@/assets/icons/envelope.svg'

export default function PhonePage() {
  const { pending, submitPhone } = useAuth()
  const navigate = useNavigateWhileMounted()
  const [phone, setPhone] = useState(formatPhone(pending.phone))
  const { submit, busy, error, setError, fieldRef } = useSubmit(async () => {
    if (!isValidPhone(phone)) throw new Error('Enter a valid mobile number.')
    await submitPhone(phone)
    navigate('/auth/verify')
  })

  return (
    <AuthCard>
      <form noValidate onSubmit={submit} className="flex flex-col gap-6 px-6 pt-8 pb-6 sm:px-12 sm:pt-12 sm:pb-8">
        <WelcomeHeader
          label="Mobile number"
          inputId="phone"
          switchTo="/auth"
          switchIcon={envelope}
          switchLabel="Use Email"
        />
        <div ref={fieldRef} className="flex flex-col gap-2">
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value.replace(/[^\d+\s()-]/g, ''))
              setError('')
            }}
            aria-invalid={Boolean(error)}
            aria-describedby="phone-error"
          />
          <FormError id="phone-error">{error}</FormError>
        </div>
        <Button
          type="submit"
          size="xl"
          className="font-semibold"
          disabled={!phone.trim()}
          loading={busy}
        >
          Send Code
        </Button>
      </form>
    </AuthCard>
  )
}
