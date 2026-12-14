/** Shared career-application validation — used by the careers form (client) and /api/careers (server). */
export const CAREER_LIMITS = {
  name: 100,
  email: 254,
  phone: 20,
  message: 2000,
}

export const careerAreas = [
  'Port & Husbandry Operations',
  'Documentation & Compliance',
  'Ship Broking & Chartering',
  'Accounts & Disbursements',
  'Business Development',
  'Other',
]

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[0-9()\s.-]{7,20}$/

export function validateApplication(v) {
  const e = {}
  const name = (v.fullName || '').trim()
  const email = (v.email || '').trim()
  const phone = (v.phone || '').trim()
  const message = (v.message || '').trim()
  const digits = phone.replace(/\D/g, '')

  if (!name) e.fullName = 'Please enter your full name.'
  else if (name.length < 2) e.fullName = 'Name looks too short.'
  if (!email) e.email = 'Please enter your email address.'
  else if (!EMAIL.test(email))
    e.email = 'Please enter a valid email address, e.g. name@example.com.'
  if (!phone) e.phone = 'Please enter your phone number.'
  else if (!PHONE.test(phone) || digits.length < 7 || digits.length > 15)
    e.phone = 'Please enter a valid phone number with country code, e.g. +91 98765 43210.'
  if (!v.area) e.area = 'Please select the area you are interested in.'
  if (!message) e.message = 'Please tell us a little about yourself.'
  else if (message.length < 10)
    e.message = 'Please add a little more detail (at least 10 characters).'
  else if (message.length > CAREER_LIMITS.message)
    e.message = `Message is too long (max ${CAREER_LIMITS.message} characters).`
  return e
}
