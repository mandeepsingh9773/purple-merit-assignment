import { createContext, useContext, useMemo, useState } from 'react'
import * as api from '@/services/mockAuth'
import { normalizePhone } from '@/lib/validation'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(api.getSessionUser)
  // The email or phone being signed in with, before the person is authenticated.
  const [pending, setPending] = useState({ email: '', phone: '' })

  const value = useMemo(() => {
    const signIn = (nextUser) => {
      setPending({ email: '', phone: '' })
      setUser(nextUser)
    }

    return {
      user,
      pending,

      async submitEmail(rawEmail) {
        const email = rawEmail.trim().toLowerCase()
        const exists = await api.emailExists(email)
        setPending({ email, phone: '' })
        return exists
      },
      async submitPhone(rawPhone) {
        const phone = normalizePhone(rawPhone)
        await api.sendOtp(phone)
        setPending({ email: '', phone })
      },
      async logIn(password) {
        signIn(await api.logIn(pending.email, password))
      },
      async register(password) {
        signIn(await api.register(pending.email, password))
      },
      async verifyOtp(code) {
        signIn(await api.verifyOtp(pending.phone, code))
      },
      async logInWithProvider(provider) {
        signIn(await api.logInWithProvider(provider))
      },
      resendOtp: () => api.sendOtp(pending.phone),
      sendResetLink: () => api.sendResetLink(pending.email),
      isUsernameTaken: (username) => api.isUsernameTaken(username, user?.id),

      async completeProfile(profile) {
        setUser(await api.updateUser(user.id, { ...profile, onboarding: 'website' }))
      },
      async completeWebsite(site) {
        setUser(await api.updateUser(user.id, { site, onboarding: 'done' }))
      },
      logOut() {
        api.endSession()
        setUser(null)
      },
    }
  }, [user, pending])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
