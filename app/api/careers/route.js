/**
 * Career application endpoint.
 *
 * Applications are emailed to CAREERS_TO_EMAIL (or ENQUIRY_TO_EMAIL when that is not set) through
 * Resend, and also POSTed as JSON (formType: 'career-application') to CAREERS_WEBHOOK_URL or
 * ENQUIRY_WEBHOOK_URL when one is set. See .env.example. With nothing configured the endpoint
 * returns 503 and the form shows an honest error state.
 */
import { CAREER_LIMITS as L, careerAreas, validateApplication } from '@/lib/careers'
import { clean as s, deliver, json, rateLimited, readJson } from '@/lib/submissions'

export async function POST(request) {
  const [body, invalid] = await readJson(request)
  if (invalid) return invalid

  // Honeypot: silently accept bots without forwarding
  if (s(body.website, 200)) return json({ ok: true })

  if (rateLimited(request, 'careers'))
    return json(
      { error: 'Too many applications in a short time. Please wait a few minutes and try again.' },
      429,
    )

  const data = {
    fullName: s(body.fullName, L.name),
    email: s(body.email, L.email),
    phone: s(body.phone, L.phone),
    area: careerAreas.includes(body.area) ? body.area : '',
    message: s(body.message, L.message),
  }

  const fields = validateApplication(data)
  if (Object.keys(fields).length)
    return json({ error: 'Please correct the highlighted fields.', fields }, 422)

  return deliver({
    email: {
      to: process.env.CAREERS_TO_EMAIL || process.env.ENQUIRY_TO_EMAIL,
      replyTo: data.email,
      subject: `Career application: ${data.area} — ${data.fullName}`,
      heading: 'New career application from the website',
      rows: [
        ['Name', data.fullName],
        ['Email', data.email],
        ['Phone', data.phone],
        ['Area of interest', data.area],
        ['About', data.message],
      ],
    },
    webhook: process.env.CAREERS_WEBHOOK_URL || process.env.ENQUIRY_WEBHOOK_URL,
    payload: { formType: 'career-application', ...data },
    messages: {
      unavailable: 'Online applications are temporarily unavailable.',
      failed: 'Your application could not be delivered right now.',
    },
  })
}
