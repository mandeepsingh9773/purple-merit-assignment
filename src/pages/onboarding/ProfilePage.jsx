import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useSubmit } from '@/hooks/useSubmit'
import { cleanUsername } from '@/lib/validation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import FormError from '@/components/FormError'
import AvatarPicker from '@/components/profile/AvatarPicker'

function Field({ id, label, ...props }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] leading-4 font-medium text-muted-foreground">
        {label}
      </label>
      <Input id={id} {...props} />
    </div>
  )
}

function suggestUsernames(username, lastName) {
  const suffix = cleanUsername(lastName) || 'official'
  return [`${username}.${suffix}`, `${username}_hq`, `its${username}`].map(cleanUsername)
}

export default function ProfilePage() {
  const { completeProfile, isUsernameTaken } = useAuth()
  const [form, setForm] = useState({ firstName: '', lastName: '', username: '' })
  const [avatar, setAvatar] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const [suggestions, setSuggestions] = useState([])

  const firstName = form.firstName.trim()
  const lastName = form.lastName.trim()
  const isFilled = Boolean(firstName && lastName && form.username)

  const { submit, busy, error, setError, fieldRef } = useSubmit(async () => {
    if (!avatar) {
      setAvatarError('Please add a profile photo.')
      return
    }
    if (await isUsernameTaken(form.username)) {
      setSuggestions(suggestUsernames(form.username, lastName))
      throw new Error('This username is already taken.')
    }
    await completeProfile({ firstName, lastName, username: form.username, avatar })
  })

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }))

  function setUsername(value) {
    setField('username', cleanUsername(value))
    setError('')
    setSuggestions([])
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="flex w-full max-w-[440px] flex-col gap-6 rounded-2xl border bg-card px-5 py-8 sm:px-10 sm:py-12 font-inter shadow-[0_4px_16px_0_#0000000f]"
    >
      <h1 className="text-center text-2xl leading-[30px] sm:text-[28px] sm:leading-[34px] font-bold">Complete your profile</h1>
      <p className="text-center text-sm leading-[17px] text-muted-foreground">
        This is how fans will see you.
      </p>
      <AvatarPicker
        avatar={avatar}
        error={avatarError}
        onError={setAvatarError}
        onChange={(photo) => {
          setAvatar(photo)
          setAvatarError('')
        }}
      />
      <div className="flex gap-3">
        <Field
          id="first-name"
          label="First Name"
          placeholder="First name"
          autoComplete="given-name"
          value={form.firstName}
          onChange={(event) => setField('firstName', event.target.value)}
        />
        <Field
          id="last-name"
          label="Last Name"
          placeholder="Last name"
          autoComplete="family-name"
          value={form.lastName}
          onChange={(event) => setField('lastName', event.target.value)}
        />
      </div>
      <div ref={fieldRef} className="flex flex-col gap-2">
        <Field
          id="username"
          label="Username"
          placeholder="Choose a username"
          autoComplete="off"
          value={form.username}
          onChange={(event) => setUsername(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby="username-error"
        />
        <FormError id="username-error">{error}</FormError>
        {suggestions.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            Try:
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                onClick={() => setUsername(suggestion)}
                className="rounded-full bg-muted px-2 py-1 font-medium text-foreground hover:bg-border"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
      <p className="truncate text-center text-xs leading-[15px] text-tertiary">
        creators.app/{form.username || 'username'}
      </p>
      <Button
        type="submit"
        size="xl"
        variant={avatar ? 'brand' : 'default'}
        disabled={!isFilled}
        loading={busy}
        className={avatarError && isFilled ? 'bg-[#8b8a96] hover:bg-[#8b8a96]' : undefined}
      >
        Continue
      </Button>
    </form>
  )
}
