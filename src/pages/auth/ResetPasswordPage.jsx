import { useAuth } from '@/context/AuthContext'
import { useNavigateWhileMounted } from '@/hooks/useNavigateWhileMounted'
import { useSubmit } from '@/hooks/useSubmit'
import { Button } from '@/components/ui/button'
import FormError from '@/components/FormError'
import { AuthStepCard } from '@/components/auth/AuthCard'

export default function ResetPasswordPage() {
  const { pending, sendResetLink } = useAuth()
  const navigate = useNavigateWhileMounted()
  const { submit, busy, error } = useSubmit(async () => {
    await sendResetLink()
    navigate('/auth/check-inbox')
  })

  return (
    <AuthStepCard
      backTo="/auth/password"
      email={pending.email}
      title="Reset your password"
      description="We'll send a reset link to the email above."
    >
      <FormError>{error}</FormError>
      <Button size="xl" className="font-semibold" onClick={submit} disabled={busy}>
        Send Reset Link
      </Button>
    </AuthStepCard>
  )
}
