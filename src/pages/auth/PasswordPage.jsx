import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useSubmit } from '@/hooks/useSubmit'
import { Button } from '@/components/ui/button'
import FormError from '@/components/FormError'
import { AuthStepCard } from '@/components/auth/AuthCard'
import PasswordInput from '@/components/auth/PasswordInput'

export default function PasswordPage() {
  const { pending, logIn } = useAuth()
  const [password, setPassword] = useState('')
  // On success the route guard moves the person on to the right place.
  const { submit, busy, error, setError, fieldRef } = useSubmit(() => logIn(password))

  return (
    <AuthStepCard
      backTo="/auth"
      email={pending.email}
      title="Enter your password"
      description="Welcome back! Enter your password to continue."
    >
      <form noValidate onSubmit={submit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div ref={fieldRef}>
            <PasswordInput
              aria-label="Password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                setError('')
              }}
              aria-invalid={Boolean(error)}
              aria-describedby="password-error"
            />
          </div>
          <FormError id="password-error">{error}</FormError>
          <Link
            to="/auth/reset-password"
            className="self-end font-semibold text-ink hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <Button
          type="submit"
          size="xl"
          className="font-semibold"
          disabled={!password}
          loading={busy}
        >
          Log In
        </Button>
      </form>
    </AuthStepCard>
  )
}
