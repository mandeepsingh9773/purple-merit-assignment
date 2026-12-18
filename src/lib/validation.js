export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)

export const isStrongPassword = (value) =>
  value.length >= 8 &&
  /[a-z]/i.test(value) &&
  /\d/.test(value) &&
  /[^a-z\d\s]/i.test(value)

// "+91 98765 43210" -> "+919876543210". Numbers without a country code are treated as Indian.
export function normalizePhone(value) {
  const digits = value.replace(/\D/g, '')
  if (value.trim().startsWith('+')) return `+${digits}`
  return digits.length === 10 ? `+91${digits}` : `+${digits}`
}

export const isValidPhone = (value) => {
  const phone = normalizePhone(value)
  return phone.startsWith('+91')
    ? /^\+91\d{10}$/.test(phone)
    : /^\+\d{10,15}$/.test(phone)
}

export const formatPhone = (phone) =>
  phone.replace(/^(\+91)(\d{5})(\d{5})$/, '$1 $2 $3')

export const cleanUsername = (value) =>
  value.toLowerCase().replace(/[^a-z0-9._]/g, '').slice(0, 24)
