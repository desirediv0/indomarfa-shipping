/** Shared enquiry validation — used by the contact form (client) and /api/enquiry (server). */
export const LIMITS = {
  name: 100,
  company: 120,
  email: 254,
  phone: 20,
  vessel: 100,
  port: 100,
  message: 3000,
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^\+?[0-9()\s.-]{7,20}$/

export function validateEnquiry(v) {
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
    e.email = 'Please enter a valid email address, e.g. name@company.com.'
  if (!phone) e.phone = 'Please enter your phone number.'
  else if (!PHONE.test(phone) || digits.length < 7 || digits.length > 15)
    e.phone = 'Please enter a valid phone number with country code, e.g. +91 98765 43210.'
  if (!v.service) e.service = 'Please select the service you need.'
  if (!message) e.message = 'Please tell us about your requirement.'
  else if (message.length < 10)
    e.message = 'Please add a little more detail (at least 10 characters).'
  else if (message.length > LIMITS.message)
    e.message = `Message is too long (max ${LIMITS.message} characters).`
  return e
}
