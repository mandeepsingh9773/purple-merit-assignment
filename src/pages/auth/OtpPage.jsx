import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useSubmit } from '@/hooks/useSubmit'
import { formatPhone } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import FormError from '@/components/FormError'
import { AuthStepCard } from '@/components/auth/AuthCard'

const CODE_LENGTH = 6
const RESEND_SECONDS = 30

export default function OtpPage() {
  const { pending, verifyOtp, resendOtp } = useAuth()
  const [code, setCode] = useState('')
  const [seconds, setSeconds] = useState(RESEND_SECONDS)
  const inputRef = useRef(null)
  const { submit, busy, error, setError, fieldRef } = useSubmit(async () => {
    try {
      await verifyOtp(code)
    } catch (err) {
      inputRef.current?.focus() // ready to retype
      throw err
    }
  })

  useEffect(() => {
    if (seconds === 0) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  function handleResend() {
    setCode('')
    setError('')
    setSeconds(RESEND_SECONDS)
    inputRef.current?.focus()
    resendOtp()
  }

  return (
    <AuthStepCard
      backTo="/auth/phone"
      title="Enter verification code"
      description={`We sent a 6-digit code to ${formatPhone(pending.phone)}.`}
    >
      <form noValidate onSubmit={submit} className="flex flex-col gap-6">
        <div ref={fieldRef} className="flex flex-col gap-3">
          <InputOTP
            ref={inputRef}
            autoFocus
            maxLength={CODE_LENGTH}
            value={code}
            onChange={(value) => {
              setCode(value)
              setError('')
            }}
            aria-label="Verification code"
            aria-invalid={Boolean(error)}
            aria-describedby="code-error"
            containerClassName="w-full"
          >
            <InputOTPGroup className="w-full justify-between gap-2 font-inter text-[#17171c]">
              {Array.from({ length: CODE_LENGTH }, (_, index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  aria-invalid={Boolean(error)}
                  className="h-12 w-auto min-w-0 flex-1 aria-invalid:text-destructive sm:size-14 sm:flex-none"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <FormError id="code-error">{error}</FormError>
        </div>
        <p className="flex justify-center gap-1 text-xs leading-4 text-muted-foreground">
          Didn't get a code?
          {seconds > 0 ? (
            <span className="text-foreground tabular-nums">
              Resend in 00:{String(seconds).padStart(2, '0')}
            </span>
          ) : (
            <button type="button" onClick={handleResend} className="text-foreground underline">
              Resend code
            </button>
          )}
        </p>
        <Button
          type="submit"
          size="xl"
          className="font-semibold"
          disabled={code.length < CODE_LENGTH}
          loading={busy}
        >
          Verify
        </Button>
      </form>
    </AuthStepCard>
  )
}
