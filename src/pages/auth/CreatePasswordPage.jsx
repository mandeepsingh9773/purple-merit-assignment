import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useSubmit } from '@/hooks/useSubmit'
import { isStrongPassword } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import FormError from '@/components/FormError'
import { AuthStepCard } from '@/components/auth/AuthCard'
import PasswordInput from '@/components/auth/PasswordInput'

const HINT = 'Use 8+ characters with a mix of letters, numbers & symbols.'

export default function CreatePasswordPage() {
  const { pending, register } = useAuth()
  const [password, setPassword] = useState('')
  const { submit, busy, error, setError, fieldRef } = useSubmit(async () => {
    if (!isStrongPassword(password)) throw new Error(HINT)
    await register(password)
  })

  return (
    <AuthStepCard
      backTo="/auth"
      email={pending.email}
      title="Create a password"
      description="You're creating a new Creators.app account."
    >
      <form noValidate onSubmit={submit} className="flex flex-col gap-6">
        <div ref={fieldRef} className="flex flex-col gap-3">
          <PasswordInput
            aria-label="New password"
            autoComplete="new-password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              setError('')
            }}
            aria-invalid={Boolean(error)}
            aria-describedby="password-hint"
          />
          {error ? (
            <FormError id="password-hint">{error}</FormError>
          ) : (
            <p id="password-hint" className="font-inter text-xs leading-[15px] text-tertiary">
              {HINT}
            </p>
          )}
        </div>
        <Button
          type="submit"
          size="xl"
          className="font-semibold"
          disabled={!password || Boolean(error)}
          loading={busy}
        >
          Create Account
        </Button>
      </form>
    </AuthStepCard>
  )
}
