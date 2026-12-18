import { useLayoutEffect, useRef, useState } from 'react'
import { BadgeCheck, Image, Pin, Send, Sparkle, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const HIGHLIGHTS = ['Yoga', 'Recipes', 'Studio', 'Q&A', 'Travel', 'Tips']

const PLANS = [
  { name: 'Community', price: '₹199', detail: 'Community posts & Lives' },
  { name: 'Inner Circle', price: '₹599', detail: 'Everything + 1:1 access' },
]

const POLL = [
  { label: 'HIIT', percent: 62 },
  { label: 'Yoga Flow', percent: 38 },
]

function Tile({ className, children }) {
  return (
    <div className={cn('relative flex items-center justify-center bg-[#cfcec9]', className)}>
      <Image className="size-6 text-[#5f5f69]" />
      {children}
    </div>
  )
}

function AccentButton({ className, children }) {
  return (
    <div
      className={cn(
        'flex h-12 items-center justify-center rounded-lg bg-[var(--site-accent)] text-base font-semibold text-white',
        className
      )}
    >
      {children}
    </div>
  )
}

function ProfileColumn({ user, name }) {
  const avatarClass = 'size-[108px] rounded-full border-4 border-[var(--site-accent)] bg-[#d9d9d9]'
  return (
    <div className="flex w-[384px] shrink-0 group-data-narrow/site:w-full flex-col gap-6">
      <div className="overflow-hidden rounded-2xl bg-muted">
        <div className="h-[400px] bg-linear-to-b from-[#7d88a8] via-[#e0a58f] to-[#231f2b]" />
        <div className="-mt-[54px] flex flex-col items-center px-[22px] pb-[22px] text-center">
          {user.avatar ? (
            <img src={user.avatar} alt="" className={cn(avatarClass, 'object-cover')} />
          ) : (
            <div className={avatarClass} />
          )}
          <p className="mt-2 flex items-center gap-1.5 text-[22px] font-semibold">
            {name}
            <BadgeCheck className="size-5 fill-[var(--site-accent)] text-white" />
          </p>
          <p className="mt-3 text-sm leading-[19px] text-muted-foreground">
            Yoga teacher & wellness coach · slow living advocate. Sharing what’s helping me build a
            life that feels good, one mindful step at a time{' '}
            <span className="text-[var(--site-accent)]">see more</span>
          </p>
          <div className="mt-5 flex w-full gap-2.5">
            <AccentButton className="flex-1">Subscribe</AccentButton>
            <div className="flex h-12 flex-1 items-center justify-center rounded-lg border bg-card text-base font-semibold">
              Connect
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl bg-muted p-3">
        <p className="text-lg font-semibold">Highlights</p>
        <div className="mt-4 flex gap-2">
          {HIGHLIGHTS.map((label) => (
            <div key={label} className="shrink-0 text-center text-[11px]">
              <div className="mb-1.5 size-[60px] rounded-full border bg-card" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function FeedColumn() {
  const meta = 'flex items-center gap-1.5 text-sm text-muted-foreground'
  const grid = 'grid h-[340px] grid-rows-2 gap-[3px] overflow-hidden rounded-xl'
  return (
    <div className="flex w-[550px] shrink-0 group-data-narrow/site:w-full flex-col gap-5 text-base">
      <div className="flex gap-2.5 text-sm font-medium">
        <span className="rounded-full bg-ink px-4 py-2.5 text-white">All</span>
        <span className="rounded-full bg-muted px-4 py-2.5">Members Only</span>
        <span className="rounded-full bg-muted px-4 py-2.5">Public</span>
      </div>
      <p className="font-medium">Recent</p>
      <article className="flex flex-col gap-3 border-b pb-5">
        <p className={meta}>
          <Pin className="size-3.5" /> Pinned · 1h ago
        </p>
        <div className={cn(grid, 'grid-cols-[58%_1fr_1fr]')}>
          <Tile className="row-span-2" />
          <Tile />
          <Tile />
          <Tile />
          <Tile>
            <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-2xl font-semibold text-white">
              +3
            </span>
          </Tile>
        </div>
        <p>Sunday market haul + what’s in my studio bag this week</p>
      </article>
      <article className="flex flex-col gap-2 border-b pb-5">
        <p className={meta}>2h ago</p>
        <p>
          Three things I wish someone told me before my first year of teaching yoga: your body will
          not look like your students’ bodies, rest is a practice not a reward, and the...
        </p>
        <p className="text-sm font-medium">see more</p>
      </article>
      <article className="flex flex-col gap-3 border-b pb-5">
        <p className={meta}>5h ago</p>
        <div className={cn(grid, 'grid-cols-[58%_1fr]')}>
          <Tile className="row-span-2" />
          <Tile />
          <Tile />
        </div>
        <p>Studio shoot</p>
      </article>
      <article className="flex flex-col gap-2.5">
        <p className={meta}>2d ago</p>
        {POLL.map(({ label, percent }) => (
          <div
            key={label}
            className="relative flex h-10 items-center justify-between overflow-hidden rounded-lg bg-muted px-3.5 text-sm"
          >
            <div
              className="absolute inset-y-0 left-0 bg-[var(--site-accent)] opacity-15"
              style={{ width: `${percent}%` }}
            />
            <span className="relative">{label}</span>
            <span className="relative">{percent}%</span>
          </div>
        ))}
        <p>Which workout style should I cover next week?</p>
      </article>
    </div>
  )
}

function PlansColumn() {
  return (
    <div className="flex w-[300px] shrink-0 group-data-narrow/site:w-full flex-col gap-3">
      <div className="flex h-[280px] flex-col items-start rounded-2xl bg-[linear-gradient(150deg,var(--site-accent),#1d1830_75%)] p-5 text-white">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
          UPCOMING EVENT
        </span>
        <p className="mt-auto text-xl leading-[26px] font-semibold">
          Live Q&A: Building a Slow Morning Routine
        </p>
        <p className="mt-1.5 text-sm text-white/80">Sun, Aug 24 · 7:00 PM</p>
        <span className="mt-3 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink">
          Set Reminder
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <p className="text-lg font-semibold">Subscriptions</p>
        <p className="text-sm text-muted-foreground">View all ›</p>
      </div>
      {PLANS.map((plan) => (
        <div key={plan.name} className="rounded-2xl bg-muted p-5">
          <p className="font-medium">{plan.name}</p>
          <p className="mt-1 text-2xl font-semibold">
            {plan.price}
            <span className="text-sm font-normal text-muted-foreground"> /mo</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{plan.detail}</p>
          <AccentButton className="mt-4">Subscribe</AccentButton>
        </div>
      ))}
      <span className="flex items-center gap-2 self-end rounded-full border bg-card px-4 py-3 text-sm font-medium shadow-card">
        <Sparkle className="size-4" /> Create your own website
      </span>
    </div>
  )
}

const DESKTOP_WIDTH = 1440
const MOBILE_WIDTH = 440

// A static picture of the creator's site, scaled to fit the frame. Narrow frames show its
// one-column mobile layout, because the desktop one would be too small to read.
export default function SitePreview({ user, color, font }) {
  const name = `${user.firstName} ${user.lastName}`
  const frameRef = useRef(null)
  const [frameWidth, setFrameWidth] = useState(791)
  const isNarrow = frameWidth < 560
  const siteWidth = isNarrow ? MOBILE_WIDTH : DESKTOP_WIDTH

  useLayoutEffect(() => {
    const frame = frameRef.current
    const measure = () => setFrameWidth(frame.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="flex h-[560px] w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-card shadow-card sm:h-[763px] lg:max-w-[800px] lg:flex-[800]">
      <div className="flex h-11 shrink-0 items-center gap-2 bg-muted px-4">
        <span className="size-2 rounded-full bg-[#d5d3d9]" />
        <span className="size-2 rounded-full bg-[#d5d3d9]" />
        <span className="size-2 rounded-full bg-[#d5d3d9]" />
        <span className="min-w-0 truncate rounded-md bg-card px-3 py-[5px] font-inter text-xs leading-[15px] text-muted-foreground">
          creators.app/{user.username}
        </span>
      </div>
      <div
        ref={frameRef}
        role="region"
        tabIndex={0}
        aria-label="Website preview"
        className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto [scrollbar-width:thin]"
      >
        <div
          inert
          data-narrow={isNarrow || undefined}
          style={{
            '--site-accent': color,
            fontFamily: font,
            width: siteWidth,
            zoom: frameWidth / siteWidth,
          }}
          className="group/site bg-card pb-8"
        >
          <header className="flex h-[72px] items-center justify-between px-10 text-base group-data-narrow/site:px-5">
            <div className="flex gap-8 font-medium">
              <span className="border-b-2 border-foreground py-1">Home</span>
              <span className="py-1 text-muted-foreground">Exclusive</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="text-muted-foreground">Log In</span>
              <AccentButton className="px-5">Join</AccentButton>
              <Send className="size-5" />
            </div>
          </header>

          <div className="flex items-start gap-[23px] px-20 pt-[50px] group-data-narrow/site:flex-col group-data-narrow/site:px-5 group-data-narrow/site:pt-5">
            <ProfileColumn user={user} name={name} />
            <FeedColumn />
            <PlansColumn />
          </div>

          <footer className="mx-20 mt-12 group-data-narrow/site:mx-5 text-sm text-muted-foreground">
            <div className="flex justify-between border-b pb-6">
              <span className="flex items-center gap-2">
                <Zap className="size-4" /> Powered by Creator-O
              </span>
              <span>2.4K Subscribers</span>
            </div>
            <p className="pt-6">
              © 2026 {name} · creators.app/{user.username}
            </p>
          </footer>
        </div>
      </div>
    </div>
  )
}
