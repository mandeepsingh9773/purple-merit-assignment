import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { useSubmit } from '@/hooks/useSubmit'
import { Button } from '@/components/ui/button'
import { AuthStepCard } from '@/components/auth/AuthCard'

export default function CheckInboxPage() {
  const { pending, sendResetLink } = useAuth()
  const [resent, setResent] = useState(false)
  const { submit, busy } = useSubmit(async () => {
    await sendResetLink()
    setResent(true)
  })

  return (
    <AuthStepCard
      backTo="/auth/reset-password"
      email={pending.email}
      title="Check your inbox"
      description={`We've sent a password reset link to ${pending.email}.`}
    >
      <Button asChild size="xl" className="font-semibold">
        <Link to="/auth/password">Back to Log In</Link>
      </Button>
      <p role="status" className="font-inter text-[13px] leading-4 text-tertiary">
        {resent ? (
          'Link sent again.'
        ) : (
          <>
            Didn't get it?{' '}
            <button type="button" onClick={submit} disabled={busy} className="hover:underline">
              Resend link
            </button>
          </>
        )}
      </p>
    </AuthStepCard>
  )
}
