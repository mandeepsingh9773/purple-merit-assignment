import { useId, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  BookOpen,
  Calendar,
  ChartColumn,
  ChevronDown,
  ChevronsUpDown,
  Handshake,
  House,
  Images,
  LogOut,
  Menu,
  MessageCircleMore,
  Wallet,
  Zap,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useBookings } from '@/context/BookingsContext'
import { notDesigned } from '@/lib/notify'
import { cn } from '@/lib/utils'
import { DEMO_TIMES } from '@/services/mockBookings'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import InitialAvatar from '@/components/app/InitialAvatar'

const SECTIONS = [
  {
    title: 'Overview',
    items: [
      { label: 'Home', icon: House, to: '/dashboard' },
      { label: 'Bookings', icon: Calendar, to: '/bookings' },
      { label: 'Messages', icon: MessageCircleMore },
      { label: 'Analytics', icon: ChartColumn },
    ],
  },
  {
    title: 'Main',
    items: [
      { label: 'Brands & Work', icon: Handshake, badge: 3 },
      { label: 'DM Automation', icon: Zap },
      { label: 'Scheduling Posts', icon: Images },
    ],
  },
  {
    title: 'More',
    items: [
      { label: 'Wallet & Earnings', icon: Wallet },
      { label: 'Learn & Earn', icon: BookOpen },
    ],
  },
]

const itemClass =
  'flex h-[42px] w-full items-center gap-2.5 rounded-lg border border-transparent px-2.5 text-left font-medium text-muted-foreground hover:bg-muted'

function NavItem({ label, icon: Icon, to, badge, onNavigate }) {
  const content = (
    <>
      <Icon aria-hidden className="size-4 shrink-0" />
      {label}
      {badge && (
        <span className="ml-auto flex size-[18px] items-center justify-center rounded-full bg-brand text-xs text-white">
          {badge}
        </span>
      )}
    </>
  )
  if (!to) {
    return (
      <button
        type="button"
        onClick={() => {
          onNavigate?.()
          notDesigned(label)
        }}
        className={itemClass}
      >
        {content}
      </button>
    )
  }
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(itemClass, isActive && 'border-border bg-muted text-foreground')
      }
    >
      {content}
    </NavLink>
  )
}

// Not in the design: moves the mock clock so each state of the 4:00 PM call can be seen.
function DemoClock() {
  const { demoTime, setDemoTime } = useBookings()
  const name = useId() // the sidebar and the drawer can both be mounted
  return (
    <fieldset className="rounded-lg border border-dashed p-2.5 text-xs">
      <legend className="px-1 text-tertiary">Demo: next call</legend>
      <div className="flex flex-col gap-1">
        {DEMO_TIMES.map((time) => (
          <label key={time.id} className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name={name}
              checked={demoTime === time.id}
              onChange={() => setDemoTime(time.id)}
              className="accent-brand"
            />
            {time.label}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function UserAvatar({ user }) {
  return user.avatar ? (
    <img src={user.avatar} alt="" className="size-8 rounded-full object-cover" />
  ) : (
    <InitialAvatar name={user.firstName} className="size-8" />
  )
}

function Brand() {
  return (
    <div className="flex items-center gap-2 font-semibold">
      <span className="size-6 rounded-md bg-brand" />
      Creators.app
    </div>
  )
}

function SidebarContent({ onNavigate }) {
  const { user, logOut } = useAuth()
  return (
    <div className="flex min-h-full flex-col gap-5 px-5 py-6">
      <Brand />

      <div>
        <p className="px-0 py-1 text-xs text-tertiary">YOUR WEBSITE</p>
        <button
          type="button"
          onClick={() => {
            onNavigate?.()
            notDesigned('Your website')
          }}
          className="mt-2 flex h-14 w-full items-center gap-2.5 rounded-xl border px-3 text-left text-sm hover:bg-muted"
        >
          <UserAvatar user={user} />
          <span className="min-w-0 flex-1 truncate">creators.app/{user.username}</span>
          <ChevronDown aria-hidden className="size-4 text-muted-foreground" />
        </button>
      </div>

      <nav aria-label="Main" className="flex flex-col gap-5">
        {SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="px-2.5 py-1 text-xs text-tertiary uppercase">{section.title}</p>
            <div className="mt-0.5 flex flex-col gap-0.5">
              {section.items.map((item) => (
                <NavItem key={item.label} {...item} onNavigate={onNavigate} />
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <DemoClock />
        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-[63px] w-full items-center gap-3 rounded-xl border px-2.5 text-left outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50">
            <UserAvatar user={user} />
            <span className="min-w-0 flex-1">
              <span className="block truncate leading-6 font-medium">
                {user.firstName} {user.lastName}
              </span>
              <span className="block truncate text-xs text-muted-foreground">
                {user.email ?? user.phone ?? `@${user.username}`}
              </span>
            </span>
            <ChevronsUpDown aria-hidden className="size-4 shrink-0 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent side="top" className="w-[224px]">
            <DropdownMenuItem onSelect={logOut}>
              <LogOut /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}

// Desktop: fixed column. Below `lg`: top bar with the same content in a drawer.
export default function Sidebar() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <aside className="sticky top-0 hidden h-dvh w-[266px] shrink-0 overflow-y-auto border-r bg-card lg:block">
        <SidebarContent />
      </aside>
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b bg-card px-4 sm:px-6 lg:hidden">
        <Brand />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            aria-label="Open menu"
            className="-mr-2 flex size-10 items-center justify-center rounded-lg hover:bg-muted"
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="left"
            aria-describedby={undefined}
            className="w-[286px] max-w-[85vw] gap-0 overflow-y-auto"
          >
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>
    </>
  )
}
