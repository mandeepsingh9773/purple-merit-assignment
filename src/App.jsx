import {
  Navigate,
  Outlet,
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import AppLayout from '@/components/app/AppLayout'
import ModalLayout from '@/components/ModalLayout'
import LandingPage from '@/pages/LandingPage'
import DashboardPage from '@/pages/DashboardPage'
import EmailPage from '@/pages/auth/EmailPage'
import PhonePage from '@/pages/auth/PhonePage'
import PasswordPage from '@/pages/auth/PasswordPage'
import CreatePasswordPage from '@/pages/auth/CreatePasswordPage'
import OtpPage from '@/pages/auth/OtpPage'
import ResetPasswordPage from '@/pages/auth/ResetPasswordPage'
import CheckInboxPage from '@/pages/auth/CheckInboxPage'
import AvailabilityPage from '@/pages/bookings/AvailabilityPage'
import CallsPage from '@/pages/bookings/CallsPage'
import ProfilePage from '@/pages/onboarding/ProfilePage'
import WebsitePage from '@/pages/onboarding/WebsitePage'

// Where a signed-in person belongs. Returning accounts are already 'done', so they
// skip profile completion and the website builder.
const STAGE_PATHS = {
  profile: '/onboarding/profile',
  website: '/onboarding/website',
  done: '/dashboard',
}

function GuestOnly() {
  const { user } = useAuth()
  return user ? <Navigate to={STAGE_PATHS[user.onboarding]} replace /> : <Outlet />
}

function RequireStage({ stage }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/auth" replace />
  if (user.onboarding !== stage) {
    return <Navigate to={STAGE_PATHS[user.onboarding]} replace />
  }
  return <Outlet />
}

// Steps after the first need the email or phone entered there.
function RequirePending({ field }) {
  const { pending } = useAuth()
  return pending[field] ? <Outlet /> : <Navigate to="/auth" replace />
}

// A data router, because useBlocker (the unsaved-changes prompt) needs one.
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<LandingPage />} />

      <Route element={<GuestOnly />}>
        <Route element={<ModalLayout backdrop="light" closeTo="/" />}>
          <Route path="/auth" element={<EmailPage />} />
          <Route path="/auth/phone" element={<PhonePage />} />
        </Route>
        <Route element={<ModalLayout closeTo="/" />}>
          <Route element={<RequirePending field="email" />}>
            <Route path="/auth/password" element={<PasswordPage />} />
            <Route path="/auth/create-password" element={<CreatePasswordPage />} />
            <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
            <Route path="/auth/check-inbox" element={<CheckInboxPage />} />
          </Route>
          <Route element={<RequirePending field="phone" />}>
            <Route path="/auth/verify" element={<OtpPage />} />
          </Route>
        </Route>
      </Route>

      <Route element={<RequireStage stage="profile" />}>
        <Route element={<ModalLayout />}>
          <Route path="/onboarding/profile" element={<ProfilePage />} />
        </Route>
      </Route>
      <Route element={<RequireStage stage="website" />}>
        <Route path="/onboarding/website" element={<WebsitePage />} />
      </Route>
      <Route element={<RequireStage stage="done" />}>
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/bookings" element={<CallsPage />} />
          <Route path="/bookings/availability" element={<AvailabilityPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </>
  )
)

export default function App() {
  return <RouterProvider router={router} />
}
