import { useAuth } from '@/context/AuthContext'

function Bar({ className }) {
  return <div className={`h-2.5 max-w-full rounded bg-muted ${className}`} />
}

// The design only has a placeholder here, used to show call reminders on "any page".
export default function DashboardPage() {
  const { user } = useAuth()
  return (
    <>
      <h1 className="text-[26px] leading-[31px] font-semibold">Good afternoon, {user.firstName}</h1>
      <p className="mt-6 text-sm leading-[18px] text-muted-foreground">
        Here’s what’s happening with your page today.
      </p>
      <div aria-hidden className="mt-6 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-[110px] rounded-2xl border p-5">
            <Bar className="w-[90px]" />
            <Bar className="mt-2.5 h-[22px] w-[60px]" />
          </div>
        ))}
      </div>
      <div aria-hidden className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {[0, 1].map((panel) => (
          <div key={panel} className="flex h-[220px] flex-col gap-3 rounded-2xl border p-5 md:h-[380px]">
            {Array.from({ length: 6 }, (_, index) => (
              <Bar key={index} className={index % 2 ? 'w-[220px]' : 'w-[320px]'} />
            ))}
          </div>
        ))}
      </div>
    </>
  )
}
