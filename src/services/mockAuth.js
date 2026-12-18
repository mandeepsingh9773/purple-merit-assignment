// Stand-in for the backend. Accounts live in localStorage so the flow survives a
// refresh. Passwords are stored in plain text here: never do this in a real app.
const USERS_KEY = 'creators.users'
const SESSION_KEY = 'creators.session'

export const DEMO_OTP = '482916'

const SEED_USERS = [
  {
    id: 'demo-email',
    email: 'aanya@example.com',
    password: 'Password@1',
    firstName: 'Aanya',
    lastName: 'Kapoor',
    username: 'aanyakapoor',
    onboarding: 'done',
  },
  {
    id: 'demo-phone',
    phone: '+919000000000',
    firstName: 'Maya',
    lastName: 'Chen',
    username: 'mayachen',
    onboarding: 'done',
  },
]

const RESERVED_USERNAMES = ['maya', 'admin', 'creator']

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms))

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) ?? SEED_USERS
  } catch {
    return SEED_USERS
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function toPublic({ password: _password, ...user }) {
  return user
}

function findBy(field, value) {
  return readUsers().find((user) => user[field] === value)
}

function createUser(fields) {
  const user = { id: crypto.randomUUID(), onboarding: 'profile', ...fields }
  writeUsers([...readUsers(), user])
  return user
}

function startSession(user) {
  localStorage.setItem(SESSION_KEY, user.id)
  return toPublic(user)
}

export function getSessionUser() {
  const user = findBy('id', localStorage.getItem(SESSION_KEY))
  return user ? toPublic(user) : null
}

export function endSession() {
  localStorage.removeItem(SESSION_KEY)
}

export async function emailExists(email) {
  await wait()
  return Boolean(findBy('email', email))
}

export async function logIn(email, password) {
  await wait()
  const user = findBy('email', email)
  if (!user || user.password !== password) {
    throw new Error('Incorrect password. Please try again.')
  }
  return startSession(user)
}

export async function register(email, password) {
  await wait()
  return startSession(createUser({ email, password }))
}

export async function sendOtp() {
  await wait()
}

export async function verifyOtp(phone, code) {
  await wait()
  if (code !== DEMO_OTP) {
    throw new Error('Incorrect code. Please try again.')
  }
  return startSession(findBy('phone', phone) ?? createUser({ phone }))
}

export async function logInWithProvider(provider) {
  await wait()
  return startSession(findBy('provider', provider) ?? createUser({ provider }))
}

export async function sendResetLink() {
  await wait()
}

export async function isUsernameTaken(username, userId) {
  await wait(300)
  return (
    RESERVED_USERNAMES.includes(username) ||
    readUsers().some((user) => user.username === username && user.id !== userId)
  )
}

export async function updateUser(id, changes) {
  await wait(300)
  const users = readUsers().map((user) =>
    user.id === id ? { ...user, ...changes } : user
  )
  writeUsers(users)
  return toPublic(users.find((user) => user.id === id))
}
