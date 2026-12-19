import { useState } from 'react'
import { CreditCard, Image, Link2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useSubmit } from '@/hooks/useSubmit'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import SitePreview from '@/components/website/SitePreview'
import { COLORS, FONTS } from '@/components/website/themes'

const BENEFITS = [
  { icon: Image, label: 'Post exclusive content for your subscribers' },
  { icon: CreditCard, label: 'Sell memberships & one-off unlocks' },
  { icon: Link2, label: 'Replace every other bio link with this one' },
]

const DEFAULT_SITE = { color: COLORS[0].id, font: FONTS[0].id }

function ColorPicker({ value, onChange }) {
  return (
    <fieldset className="mt-6">
      <legend className="text-[13px] leading-4 font-medium">Color</legend>
      <div className="mt-6 flex gap-4">
        {COLORS.map((option) => (
          <label
            key={option.id}
            className="relative flex w-12 cursor-pointer flex-col items-center gap-1.5 text-[11px] leading-[13px] text-muted-foreground"
          >
            <input
              type="radio"
              name="color"
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="peer sr-only"
            />
            <span className="flex size-12 items-center justify-center rounded-full border-2 border-transparent peer-checked:border-ink peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50">
              <span className="size-9 rounded-full" style={{ backgroundColor: option.value }} />
            </span>
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function FontPicker({ value, onChange }) {
  return (
    <fieldset className="mt-6">
      <legend className="text-[13px] leading-4 font-medium">Font</legend>
      <div className="mt-6 flex flex-col gap-2.5">
        {FONTS.map((option) => (
          <label
            key={option.id}
            style={{ fontFamily: option.value }}
            className={cn(
              'relative flex h-11 cursor-pointer items-center gap-3 rounded-lg border bg-muted px-3.5 has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
              value === option.id ? 'border-ink' : 'border-transparent'
            )}
          >
            <input
              type="radio"
              name="font"
              checked={value === option.id}
              onChange={() => onChange(option.id)}
              className="sr-only"
            />
            <span aria-hidden className="text-lg font-semibold">
              Aa
            </span>
            <span className="text-[13px]">{option.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

export default function WebsitePage() {
  const { user, completeWebsite } = useAuth()
  const [site, setSite] = useState(DEFAULT_SITE)
  const { submit: save, busy: saving } = useSubmit(() => completeWebsite(site))
  const { submit: skip, busy: skipping } = useSubmit(() => completeWebsite(DEFAULT_SITE))

  const color = COLORS.find((option) => option.id === site.color)
  const font = FONTS.find((option) => option.id === site.font)

  return (
    <main className="mx-auto w-full max-w-[1440px] px-4 pt-8 pb-10 sm:px-8 lg:px-12 lg:pt-10 lg:pb-16 font-inter">
      <h1 className="text-center text-2xl leading-8 font-bold sm:text-[30px] sm:leading-9">Here's your website</h1>
      <p className="mt-1 text-center text-[15px] leading-[18px] text-muted-foreground">
        Preview and customize the look — you can always change this later.
      </p>

      <div className="mt-7 flex flex-col gap-5 lg:mt-[42px] lg:flex-row lg:gap-[23px]">
        <SitePreview user={user} color={color.value} font={font.value} />

        <div className="flex min-w-0 flex-col gap-3 lg:max-w-[512px] lg:flex-[512] lg:pt-1">
          <section className="flex-1 rounded-2xl border bg-card p-5 sm:p-7">
            <h2 className="text-xl leading-6 font-bold">Make it yours</h2>
            <p className="mt-6 text-[13px] leading-4 text-muted-foreground">
              Pick a look for your site. You can change this anytime.
            </p>
            <ColorPicker value={site.color} onChange={(id) => setSite({ ...site, color: id })} />
            <FontPicker value={site.font} onChange={(id) => setSite({ ...site, font: id })} />
          </section>

          <ul className="flex flex-col gap-6 rounded-2xl border bg-card p-5 text-[15px] sm:p-7 leading-[19px]">
            {BENEFITS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3">
                <Icon aria-hidden strokeWidth={1.5} className="size-[19px] shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-[17px] lg:mt-[42px]">
        <Button
          variant="brand"
          onClick={save}
          disabled={skipping}
          loading={saving}
          className="h-14 w-full sm:h-16 sm:w-[278px] rounded-lg text-base"
        >
          Continue to Dashboard
        </Button>
        <Button
          variant="secondary"
          onClick={skip}
          disabled={saving}
          loading={skipping}
          className="h-14 w-full sm:h-16 sm:w-[217px] rounded-lg text-base"
        >
          Skip for now
        </Button>
      </div>
    </main>
  )
}
