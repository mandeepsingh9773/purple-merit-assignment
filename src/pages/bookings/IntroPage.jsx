import { Link } from 'react-router-dom'
import { ArrowUpRight, Calendar, Handshake } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Chip from '@/components/app/Chip'
import InitialAvatar from '@/components/app/InitialAvatar'

function HeroPreview() {
  return (
    <div aria-hidden className="relative hidden h-[300px] w-[360px] shrink-0 xl:block">
      <div className="absolute -top-[60px] left-5 size-[420px] rounded-full bg-brand/5" />
      <div className="absolute top-0 left-20 size-[300px] rounded-full bg-brand/5" />
      <div className="absolute top-[60px] left-[140px] size-[180px] rounded-full bg-brand/10" />
      <div className="absolute top-[70px] left-10 w-[265px] rounded-2xl border bg-card p-4 shadow-card">
        <div className="flex gap-2">
          <InitialAvatar name="Priya" />
          <div className="flex-1">
            <p className="text-sm leading-[18px] font-semibold">Priya Sharma</p>
            <p className="mt-0.5 text-[11px] whitespace-nowrap text-muted-foreground">Video · 30 min · Thu 4:00 PM</p>
          </div>
          <p className="text-sm font-semibold">₹1,500</p>
        </div>
        <div className="mt-3 flex gap-1 text-center text-[13px] font-medium">
          <span className="flex-1 rounded-lg border py-2">Decline</span>
          <span className="flex-1 rounded-lg bg-brand py-2 text-white">Accept</span>
        </div>
      </div>
      <Chip icon={Handshake} className="absolute top-[210px] left-[150px] h-[26px] border bg-card">
        Nike wants a collab call
      </Chip>
    </div>
  )
}

function Step({ number, title, chip, description, children }) {
  return (
    <li className="flex-1 px-5 py-6 md:min-h-[202px] md:px-7">
      <span className="flex size-[30px] items-center justify-center rounded-full bg-muted text-[13px] font-medium">
        {number}
      </span>
      <h3 className="mt-2.5 flex items-center gap-2 text-base leading-[22px] font-semibold">
        {title} {chip}
      </h3>
      <p className="mt-2.5 text-sm leading-[21px] text-muted-foreground">{description}</p>
      {children}
    </li>
  )
}

// What /bookings shows until availability has been saved once.
export default function IntroPage() {
  return (
    <>
      <h1 className="text-[30px] leading-9 font-semibold">Bookings</h1>
      <p className="mt-1 text-sm leading-[18px] text-muted-foreground">
        Get booked for 1:1 calls by fans and brands.
      </p>

      <section className="mt-5 flex items-center justify-between gap-6 overflow-hidden rounded-3xl bg-muted px-5 py-8 sm:px-14 sm:py-[52px]">
        <div className="max-w-[582px]">
          <p className="text-xs font-semibold tracking-wide text-brand">BOOKINGS · 1:1 CALLS</p>
          <h2 className="mt-[18px] text-[28px] leading-[34px] sm:text-[38px] sm:leading-[46px] font-semibold">
            Get paid for your time,
            <br className="hidden sm:block" />{' '}
            and let brands come to you
          </h2>
          <p className="mt-[18px] max-w-[520px] text-base leading-[25px] text-muted-foreground">
            Fans book paid video or voice calls with you. Brands request calls to talk about working
            together.
          </p>
          <Button asChild variant="brand" size="xl" className="mt-[18px] text-[15px]">
            <Link to="/bookings/availability">
              Set up bookings <ArrowUpRight aria-hidden />
            </Link>
          </Button>
          <p className="mt-[18px] text-[13px] leading-[17px] text-tertiary">
            Takes about 3 minutes. Nothing goes live until you save.
          </p>
        </div>
        <HeroPreview />
      </section>

      <section className="mt-5 rounded-2xl border bg-card">
        <div className="flex items-center border-b px-5 py-[18px] md:px-7 text-xs text-tertiary">
          <h2 className="font-semibold tracking-wide">GET STARTED · 2 STEPS</h2>
          <span aria-hidden className="ml-auto flex gap-1">
            <span className="h-1 w-7 rounded-full bg-border" />
            <span className="h-1 w-7 rounded-full bg-border" />
          </span>
          <span className="ml-2.5">0 of 2 done</span>
        </div>
        <ol className="flex flex-col divide-y md:flex-row md:divide-x md:divide-y-0">
          <Step
            number={1}
            title="Set your hours"
            description="Pick the days and times people can book you."
          >
            <Button
              asChild
              variant="outline"
              className="mt-4 h-[35px] rounded-lg px-3.5 text-[13px] shadow-none"
            >
              <Link to="/bookings/availability">
                <Calendar aria-hidden className="size-3.5" /> Set hours
              </Link>
            </Button>
          </Step>
          <Step
            number={2}
            title="Share your link"
            chip={<Chip>Optional</Chip>}
            description="Add your booking link to your bio, stories or emails so fans and brands can find your open times."
          />
        </ol>
      </section>
    </>
  )
}
