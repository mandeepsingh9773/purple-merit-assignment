import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import { useAuth } from '@/context/AuthContext'
import { BookingsProvider } from '@/context/BookingsContext'
import CallNotification from '@/components/app/CallNotification'
import Sidebar from '@/components/app/Sidebar'

export default function AppLayout() {
  const { user } = useAuth()
  return (
    <BookingsProvider key={user.id} userId={user.id}>
      <div className="min-h-dvh lg:flex">
        <Sidebar />
        <CallNotification />
        <main className="min-w-0 flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-9 lg:pt-8 lg:pb-24">
          <div className="mx-auto max-w-[1100px] 2xl:mx-0">
            <Outlet />
          </div>
        </main>
      </div>
      <Toaster position="bottom-center" visibleToasts={1} mobileOffset={{ bottom: 88 }} />
    </BookingsProvider>
  )
}
